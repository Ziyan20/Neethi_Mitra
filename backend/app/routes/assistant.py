
from typing import Optional
from fastapi import APIRouter, Depends, HTTPException, Request
from pydantic import BaseModel, Field

from backend.app.services.gemini_service import (
    generate_response,
    generate_rag_response,
)
from backend.app.ingestion.source_register import (
    is_source_approved,
    get_source_metadata,
)
from backend.app.retrieval.hybrid_retriever import hybrid_search

router = APIRouter(
    prefix="/api/assistant",
    tags=["Legal Assistant"]
)

# ── Minimum cosine-similarity score (inner product on normalised vectors)
# for a retrieved chunk to be included in the RAG context.
# Chunks scoring below this are discarded; if none remain the route
# returns an abstention rather than an ungrounded answer.
RAG_SCORE_THRESHOLD: float = 0.35

# ── Maximum number of chunks passed to Gemini per request.
RAG_TOP_K: int = 5

# ── Abstention messages returned when no approved, relevant chunks exist.
_ABSTENTION_EN = (
    "No relevant passages were found in the available legal documents "
    "for your question at this time. "
    "For authoritative information, please refer directly to the "
    "Consumer Protection Act, 2019 or consult a qualified legal professional."
)
_ABSTENTION_ML = (
    "നിങ്ങളുടെ ചോദ്യത്തിന് ഇപ്പോൾ ലഭ്യമായ നിയമ രേഖകളിൽ പ്രസക്തമായ ഭാഗങ്ങളൊന്നും "
    "കണ്ടെത്തിയില്ല. "
    "ആധികാരിക വിവരങ്ങൾക്ക്, ദയവായി Consumer Protection Act, 2019 നേരിട്ട് "
    "പരിശോധിക്കൂ, അല്ലെങ്കിൽ ഒരു യോഗ്യതയുള്ള നിയമ വിദഗ്ദ്ധനെ സമീപിക്കൂ."
)


# ══════════════════════════════════════════════════════════════════════
# REQUEST / RESPONSE SCHEMAS
# ══════════════════════════════════════════════════════════════════════

class ChatRequest(BaseModel):
    message: str = Field(
        min_length=3,
        max_length=5000
    )
    language: str = Field(
        default="en",
        description="Preferred language: en or ml"
    )


class SourceReference(BaseModel):
    """
    Citation metadata for a single retrieved legal passage.
    Returned to the frontend so users can verify the source.
    """
    source_id: str
    document_title: str
    act_number: Optional[str] = None
    authority: Optional[str] = None
    page_number: Optional[int] = None
    # First 300 characters of the retrieved passage, for display
    chunk_excerpt: str
    similarity_score: float
    official_url: Optional[str] = None


class ChatResponse(BaseModel):
    answer: str
    language: str
    status: str
    # ── RAG fields (empty / "unavailable" when index is absent) ──────
    sources: list[SourceReference] = Field(
        default_factory=list,
        description="Retrieved legal passages used to ground the answer."
    )
    retrieval_status: str = Field(
        default="unavailable",
        description=(
            "'retrieved'    — answer is grounded in approved source passages. "
            "'no_results'   — index exists but no chunks met the threshold. "
            "'unavailable'  — FAISS index has not been built yet."
        )
    )


# ══════════════════════════════════════════════════════════════════════
# DEPENDENCY — VectorStore from app state
# ══════════════════════════════════════════════════════════════════════

def get_vector_store(request: Request):
    """
    FastAPI dependency.  Returns the VectorStore instance stored in
    app.state at startup, or None if the index has not been built yet.
    """
    return getattr(request.app.state, "vector_store", None)


# ══════════════════════════════════════════════════════════════════════
# HELPERS
# ══════════════════════════════════════════════════════════════════════

def _filter_approved_chunks(chunks: list[dict]) -> list[dict]:
    """
    Remove chunks whose source_id is either:
      - not present in the source register, or
      - present but not currently approved for indexing.

    This is a defence-in-depth check: the ingest pipeline already
    enforces approval at write time, but we re-verify at read time
    so that any source whose approval is later revoked stops appearing
    in answers immediately upon the next request (without needing an
    index rebuild).
    """
    approved = []
    for chunk in chunks:
        sid = chunk.get("source_id") or chunk.get("document_name", "")
        if sid and is_source_approved(sid):
            approved.append(chunk)
    return approved


def _build_citations(chunks: list[dict]) -> list[SourceReference]:
    """
    Convert retrieved, approved chunks into SourceReference objects
    by enriching each chunk with full metadata from the source register.
    """
    citations: list[SourceReference] = []

    for chunk in chunks:
        sid = chunk.get("source_id") or chunk.get("document_name", "")
        meta = get_source_metadata(sid) if sid else None

        document_title = (
            meta.get("title", sid) if meta else sid
        )

        # Inject display title into the chunk dict so the prompt
        # builder can use it without a separate register lookup.
        chunk["_display_title"] = document_title

        citations.append(
            SourceReference(
                source_id=sid,
                document_title=document_title,
                act_number=meta.get("act_number") if meta else None,
                authority=meta.get("authority") if meta else None,
                page_number=chunk.get("page_number"),
                chunk_excerpt=chunk["text"][:300],
                similarity_score=round(chunk["similarity_score"], 4),
                official_url=meta.get("official_url") if meta else None,
            )
        )

    return citations


# ══════════════════════════════════════════════════════════════════════
# ROUTE
# ══════════════════════════════════════════════════════════════════════

@router.post("/chat", response_model=ChatResponse)
async def chat(
    request: ChatRequest,
    vector_store=Depends(get_vector_store),
):
    """
    POST /api/assistant/chat

    Decision tree
    ─────────────
    1. No FAISS index loaded (vector_store is None)
       → retrieval_status = "unavailable"
       → return abstention answer (not an ungrounded Gemini answer)

    2. Index loaded, search completes, but:
       a. All chunks score below RAG_SCORE_THRESHOLD, OR
       b. No chunks survive the approval filter
       → retrieval_status = "no_results"
       → return abstention answer

    3. At least one approved, above-threshold chunk retrieved
       → retrieval_status = "retrieved"
       → pass chunks to generate_rag_response()
       → return grounded answer + SourceReference list
    """

    # ── Path 1: index not available ───────────────────────────────────
    if vector_store is None:
        abstention = (
            _ABSTENTION_ML if request.language == "ml" else _ABSTENTION_EN
        )
        return ChatResponse(
            answer=abstention,
            language=request.language,
            status="success",
            sources=[],
            retrieval_status="unavailable",
        )

    # ── Retrieval ─────────────────────────────────────────────────────
    try:
        raw_chunks = hybrid_search(
            vector_store=vector_store,
            query=request.message,
            top_k=RAG_TOP_K,
            min_similarity_score=RAG_SCORE_THRESHOLD,
        )
    except Exception as search_error:
        # Unexpected search failure — treat as unavailable, do not
        # surface an ungrounded answer.
        print(f"VectorStore search error: {search_error}")
        abstention = (
            _ABSTENTION_ML if request.language == "ml" else _ABSTENTION_EN
        )
        return ChatResponse(
            answer=abstention,
            language=request.language,
            status="success",
            sources=[],
            retrieval_status="unavailable",
        )

    # ── Score threshold filter ────────────────────────────────────────
    threshold_chunks = [
        c for c in raw_chunks
        if c.get("similarity_score", 0.0) >= RAG_SCORE_THRESHOLD
    ]

    # ── Approval filter ───────────────────────────────────────────────
    approved_chunks = _filter_approved_chunks(threshold_chunks)

    # ── Path 2: no approved, relevant chunks ─────────────────────────
    if not approved_chunks:
        abstention = (
            _ABSTENTION_ML if request.language == "ml" else _ABSTENTION_EN
        )
        return ChatResponse(
            answer=abstention,
            language=request.language,
            status="success",
            sources=[],
            retrieval_status="no_results",
        )

    # ── Path 3: RAG response ──────────────────────────────────────────
    # Build citation objects first; this also injects _display_title
    # into each chunk dict for use by the prompt builder.
    citations = _build_citations(approved_chunks)

    try:
        answer = await generate_rag_response(
            message=request.message,
            language=request.language,
            context_chunks=approved_chunks,
        )
    except Exception as gemini_error:
        print(f"Gemini RAG error: {gemini_error}")
        raise HTTPException(
            status_code=500,
            detail="The AI assistant is temporarily unavailable."
        )

    return ChatResponse(
        answer=answer,
        language=request.language,
        status="success",
        sources=citations,
        retrieval_status="retrieved",
    )
