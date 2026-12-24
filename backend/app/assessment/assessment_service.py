"""
Module 2 – Situation Assessment Service

Orchestrates the full Module 2 workflow:
1. Start: classify complaint, initialise fact slots, generate first questions.
2. Answer: update facts, check readiness, generate more questions or assessment.
3. Assess: generate summary + clarified query, call Module 1 retrieval,
           build final AssessmentResult.

This is the only layer that calls both Module 2 internals and the
existing Module 1 interfaces (hybrid_search + generate_rag_response).
"""

from __future__ import annotations

from backend.app.assessment.classifier import (
    classify_and_extract,
    update_facts_from_answer,
)
from backend.app.assessment.clarification_engine import (
    MAX_TURNS,
    generate_assessment_summary,
    generate_clarification_questions,
    should_proceed_to_assessment,
)
from backend.app.assessment.fact_slots import get_slots_for_category
from backend.app.assessment.schemas import (
    AssessmentResult,
    AssessmentSession,
    ClarificationResponse,
    ComplaintCategory,
    ClarificationTurn,
    FactSlot,
    FactStatus,
    SessionPhase,
    SourceCitation,
)
from backend.app.assessment.session_manager import save_session

# Module 1 interfaces
from backend.app.retrieval.hybrid_retriever import hybrid_search
from backend.app.services.gemini_service import generate_rag_response
from backend.app.ingestion.source_register import is_source_approved, get_source_metadata

RAG_SCORE_THRESHOLD: float = 0.35
RAG_TOP_K: int = 5

_ABSTENTION_EN = (
    "No relevant passages were found in the available legal documents "
    "for this situation at this time. For authoritative information, "
    "please refer directly to the Consumer Protection Act, 2019 or "
    "consult a qualified legal professional."
)
_ABSTENTION_ML = (
    "ഈ സ്ഥിതിക്ക് നിലവിൽ ലഭ്യമായ നിയമ രേഖകളിൽ പ്രസക്തമായ ഭാഗങ്ങളൊന്നും "
    "കണ്ടെത്തിയില്ല. ആധികാരിക വിവരങ്ങൾക്ക്, ദയവായി Consumer Protection Act, 2019 "
    "നേരിട്ട് പരിശോധിക്കൂ, അല്ലെങ്കിൽ ഒരു യോഗ്യതയുള്ള നിയമ വിദഗ്ദ്ധനെ സമീപിക്കൂ."
)


# ══════════════════════════════════════════════════════════════════════
# STEP 1 — START SESSION
# ══════════════════════════════════════════════════════════════════════

async def start_assessment(
    session: AssessmentSession,
) -> ClarificationResponse:
    """
    Classify the complaint, initialise fact slots, extract initial facts,
    and generate the first clarification turn (or proceed straight to
    assessment if the complaint is out of scope or all slots are filled).
    """
    language = session.language

    # ── Classify without slots first ──────────────────────────────────
    # We call classify_and_extract with empty slots to get the category,
    # then get the right slots and re-extract.
    category, confidence, oos_reason, _ = await classify_and_extract(
        complaint_text=session.original_complaint,
        fact_slots=[],
        language=language,
    )

    session.complaint_category = category
    session.classification_confidence = confidence
    session.out_of_scope_reason = oos_reason

    # ── Out-of-scope fast path ─────────────────────────────────────────
    if category == ComplaintCategory.OUT_OF_SCOPE:
        session.phase = SessionPhase.COMPLETE
        save_session(session)

        msg = oos_reason or (
            "Your query does not appear to fall within the scope of the "
            "Consumer Protection Act, 2019. This platform covers consumer "
            "complaints about goods and services. For other matters, please "
            "consult a qualified legal professional."
            if language != "ml"
            else
            "നിങ്ങളുടെ ചോദ്യം Consumer Protection Act, 2019-ന്റെ പരിധിയിൽ "
            "വരുന്നതായി തോന്നുന്നില്ല."
        )
        return ClarificationResponse(
            session_id=session.session_id,
            phase=session.phase,
            complaint_category=category,
            turn_number=0,
            questions=[],
            message=msg,
        )

    # ── Initialise slots ───────────────────────────────────────────────
    fresh_slots = get_slots_for_category(category)

    # ── Extract facts from initial complaint ───────────────────────────
    _, _, _, updated_slots = await classify_and_extract(
        complaint_text=session.original_complaint,
        fact_slots=fresh_slots,
        language=language,
    )
    session.fact_slots = updated_slots

    # ── Check readiness ────────────────────────────────────────────────
    if should_proceed_to_assessment(session.fact_slots, session.turns_used):
        return await _produce_assessment(session)

    # ── Generate first clarification turn ─────────────────────────────
    questions = await generate_clarification_questions(
        category=category,
        fact_slots=session.fact_slots,
        language=language,
        turn_number=1,
    )

    if not questions:
        # Nothing to ask — proceed immediately
        return await _produce_assessment(session)

    turn = ClarificationTurn(
        turn_number=1,
        questions=questions,
    )
    session.clarification_turns.append(turn)
    session.turns_used = 1
    session.phase = SessionPhase.CLARIFYING
    save_session(session)

    msg = (
        "To help assess your situation accurately, please answer the following:"
        if language != "ml"
        else "നിങ്ങളുടെ സ്ഥിതി കൃത്യമായി വിലയിരുത്താൻ, ദയവായി താഴെ ഉത്തരം നൽകൂ:"
    )

    return ClarificationResponse(
        session_id=session.session_id,
        phase=session.phase,
        complaint_category=category,
        turn_number=1,
        questions=questions,
        message=msg,
    )


# ══════════════════════════════════════════════════════════════════════
# STEP 2 — PROCESS AN ANSWER
# ══════════════════════════════════════════════════════════════════════

async def process_answer(
    session: AssessmentSession,
    answer_text: str,
) -> ClarificationResponse:
    """
    Record the answer to the current clarification turn, update fact slots,
    then either generate the next turn's questions or produce the final assessment.
    """
    language = session.language

    # ── Safety: session must be in CLARIFYING state ────────────────────
    if session.phase != SessionPhase.CLARIFYING:
        return _already_complete_response(session)

    # ── Record answer against the latest unanswered turn ──────────────
    _record_answer(session, answer_text)

    # ── Update fact slots ──────────────────────────────────────────────
    session.fact_slots = await update_facts_from_answer(
        answer_text=answer_text,
        fact_slots=session.fact_slots,
    )

    # ── Check readiness (turn limit or all required slots filled) ──────
    if should_proceed_to_assessment(session.fact_slots, session.turns_used):
        return await _produce_assessment(session)

    # ── Generate next turn ─────────────────────────────────────────────
    next_turn_number = session.turns_used + 1
    questions = await generate_clarification_questions(
        category=session.complaint_category,
        fact_slots=session.fact_slots,
        language=language,
        turn_number=next_turn_number,
    )

    if not questions:
        return await _produce_assessment(session)

    turn = ClarificationTurn(
        turn_number=next_turn_number,
        questions=questions,
    )
    session.clarification_turns.append(turn)
    session.turns_used = next_turn_number
    save_session(session)

    msg = (
        "Thank you. A few more details will help:"
        if language != "ml"
        else "നന്ദി. ഏതാനും കൂടുതൽ വിവരങ്ങൾ സഹായകമാകും:"
    )

    return ClarificationResponse(
        session_id=session.session_id,
        phase=session.phase,
        complaint_category=session.complaint_category,
        turn_number=next_turn_number,
        questions=questions,
        message=msg,
    )


# ══════════════════════════════════════════════════════════════════════
# STEP 3 — PRODUCE FINAL ASSESSMENT
# ══════════════════════════════════════════════════════════════════════

async def _produce_assessment(
    session: AssessmentSession,
    vector_store=None,
) -> ClarificationResponse:
    """
    Generate the situation summary + clarified query, run Module 1 retrieval,
    build and return the final AssessmentResult.
    vector_store is optional here; it is injected by the route handler.
    """
    language = session.language

    # ── Summary + clarified query ──────────────────────────────────────
    issue_summary, clarified_query = await generate_assessment_summary(
        category=session.complaint_category,
        fact_slots=session.fact_slots,
        original_complaint=session.original_complaint,
        language=language,
    )

    session.issue_summary = issue_summary
    session.clarified_query = clarified_query
    session.phase = SessionPhase.ASSESSED
    save_session(session)

    # ── Build fact buckets ─────────────────────────────────────────────
    confirmed = [s for s in session.fact_slots if s.status == FactStatus.CONFIRMED]
    uncertain = [s for s in session.fact_slots if s.status == FactStatus.UNCERTAIN]
    missing = [s for s in session.fact_slots if s.status == FactStatus.MISSING]

    # ── Module 1 retrieval (injected vector_store may be None) ─────────
    legal_information, retrieval_status, sources = await _run_module1_retrieval(
        clarified_query=clarified_query,
        language=language,
        vector_store=vector_store,
    )

    result = AssessmentResult(
        session_id=session.session_id,
        complaint_category=session.complaint_category,
        confirmed_facts=confirmed,
        uncertain_facts=uncertain,
        missing_facts=missing,
        issue_summary=issue_summary,
        clarified_query=clarified_query,
        retrieval_status=retrieval_status,
        legal_information=legal_information,
        sources=sources,
        turns_used=session.turns_used,
        language=language,
    )

    msg = (
        "Your situation has been assessed. Here are the relevant legal provisions:"
        if language != "ml"
        else "നിങ്ങളുടെ സ്ഥിതി വിലയിരുത്തി. ബന്ധപ്പെട്ട നിയമ വ്യവസ്ഥകൾ ഇതാ:"
    )

    return ClarificationResponse(
        session_id=session.session_id,
        phase=session.phase,
        complaint_category=session.complaint_category,
        turn_number=session.turns_used,
        questions=[],
        message=msg,
        assessment=result,
    )


# ══════════════════════════════════════════════════════════════════════
# MODULE 1 RETRIEVAL INTEGRATION
# ══════════════════════════════════════════════════════════════════════

async def _run_module1_retrieval(
    clarified_query: str,
    language: str,
    vector_store,
) -> tuple[str | None, str, list[SourceCitation]]:
    """
    Call the actual Module 1 hybrid retrieval + RAG pipeline.

    Returns (legal_information, retrieval_status, citations).
    Mirrors the exact logic in backend/app/routes/assistant.py.
    """
    if vector_store is None:
        abstention = _ABSTENTION_ML if language == "ml" else _ABSTENTION_EN
        return abstention, "unavailable", []

    try:
        raw_chunks = hybrid_search(
            vector_store=vector_store,
            query=clarified_query,
            top_k=RAG_TOP_K,
            min_similarity_score=RAG_SCORE_THRESHOLD,
        )
    except Exception as exc:
        print(f"[Module 2] hybrid_search error: {exc}")
        abstention = _ABSTENTION_ML if language == "ml" else _ABSTENTION_EN
        return abstention, "unavailable", []

    # Score + approval filter (mirrors Module 1 exactly)
    approved_chunks = [
        c for c in raw_chunks
        if c.get("similarity_score", 0.0) >= RAG_SCORE_THRESHOLD
        and _chunk_is_approved(c)
    ]

    if not approved_chunks:
        abstention = _ABSTENTION_ML if language == "ml" else _ABSTENTION_EN
        return abstention, "no_results", []

    # Build citations
    citations = _build_citations(approved_chunks)

    # Enrich chunks with display titles (required by generate_rag_response)
    for chunk, citation in zip(approved_chunks, citations):
        chunk["_display_title"] = citation.document_title

    try:
        legal_information = await generate_rag_response(
            message=clarified_query,
            language=language,
            context_chunks=approved_chunks,
        )
    except Exception as exc:
        print(f"[Module 2] generate_rag_response error: {exc}")
        abstention = _ABSTENTION_ML if language == "ml" else _ABSTENTION_EN
        return abstention, "unavailable", []

    return legal_information, "retrieved", citations


def _chunk_is_approved(chunk: dict) -> bool:
    sid = chunk.get("source_id") or chunk.get("document_name", "")
    if not sid:
        return False
    try:
        return is_source_approved(sid)
    except Exception:
        return False


def _build_citations(chunks: list[dict]) -> list[SourceCitation]:
    citations: list[SourceCitation] = []
    for chunk in chunks:
        sid = chunk.get("source_id") or chunk.get("document_name", "")
        meta = get_source_metadata(sid) if sid else None
        document_title = meta.get("title", sid) if meta else sid
        citations.append(
            SourceCitation(
                source_id=sid,
                document_title=document_title,
                act_number=meta.get("act_number") if meta else None,
                authority=meta.get("authority") if meta else None,
                page_number=chunk.get("page_number"),
                chunk_excerpt=chunk["text"][:300],
                similarity_score=round(chunk.get("similarity_score", 0.0), 4),
                official_url=meta.get("official_url") if meta else None,
            )
        )
    return citations


# ══════════════════════════════════════════════════════════════════════
# HELPERS
# ══════════════════════════════════════════════════════════════════════

def _record_answer(session: AssessmentSession, answer_text: str) -> None:
    """Record the user's answer against the most recent unanswered turn."""
    from datetime import datetime, timezone
    now = datetime.now(timezone.utc).isoformat()

    for turn in reversed(session.clarification_turns):
        if turn.user_response is None:
            turn.user_response = answer_text
            turn.answered_at = now
            return

    # No unanswered turn found — this shouldn't happen in normal flow
    print(f"[Module 2] Warning: answer received but no open turn for session {session.session_id}")


def _already_complete_response(session: AssessmentSession) -> ClarificationResponse:
    """Return a safe response when a session is already past clarifying."""
    return ClarificationResponse(
        session_id=session.session_id,
        phase=session.phase,
        complaint_category=session.complaint_category,
        turn_number=session.turns_used,
        questions=[],
        message=(
            "This session is already complete."
            if session.language != "ml"
            else "ഈ സെഷൻ ഇതിനകം പൂർത്തിയായി."
        ),
    )


# ══════════════════════════════════════════════════════════════════════
# PUBLIC ENTRY POINT (with vector_store injection)
# ══════════════════════════════════════════════════════════════════════

async def run_assessment_with_retrieval(
    session: AssessmentSession,
    vector_store,
) -> ClarificationResponse:
    """
    Re-runs the assessment step with the vector_store injected.
    Called by the route when the session is already ASSESSED but
    retrieval had not yet been attempted (e.g. vector_store was None
    at start time and was later loaded).
    """
    return await _produce_assessment(session, vector_store=vector_store)
