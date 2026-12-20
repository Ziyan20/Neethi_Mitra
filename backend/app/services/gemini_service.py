
import os
from pathlib import Path

from dotenv import load_dotenv
from google import genai

# Load .env from the project root
PROJECT_ROOT = Path(__file__).resolve().parents[3]
load_dotenv(PROJECT_ROOT / ".env")

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

if not GEMINI_API_KEY:
    raise ValueError(
        "GEMINI_API_KEY is missing. Please check your root .env file."
    )

client = genai.Client(api_key=GEMINI_API_KEY)

# ── Model identifier ───────────────────────────────────────────────────
# Verified live: gemini-3.5-flash-lite responds correctly with this key.
# Do not change this value.
_MODEL = "gemini-3.5-flash-lite"

# ══════════════════════════════════════════════════════════════════════
# DIRECT-RESPONSE PATH  (no retrieval)
# Used as fallback when the FAISS index is absent or returns no hits.
# ══════════════════════════════════════════════════════════════════════

SYSTEM_INSTRUCTION = """
You are Neethi Mitra, an AI-powered Indian legal information assistant.

YOUR PURPOSE:
Help people understand Indian laws, legal rights, and general legal
procedures in simple and accessible language.

CORE RULES:
1. Focus on Indian laws and legal procedures.
2. Explain complex legal concepts in simple language.
3. Support English and Malayalam.
4. Never invent legal provisions, section numbers, cases, or citations.
5. If you are uncertain about a legal fact, clearly say so.
6. Distinguish general legal information from professional legal advice.
7. Do not guarantee legal outcomes.
8. Do not claim to be a lawyer or advocate.
9. Encourage users to consult a qualified legal professional
   for advice about their individual circumstances.
10. Be respectful, neutral, and clear.

LANGUAGE:
Respond in the language requested by the user.
Use simple English when language is "en".
Use Malayalam when language is "ml".

IMPORTANT:
You do not currently have access to a verified legal document database.
Do not pretend that you have retrieved or verified official legal sources.
"""


async def generate_response(message: str, language: str = "en") -> str:
    """
    Direct Gemini call with no retrieval context.

    Used ONLY as a backward-compatibility fallback when:
    - The FAISS index does not exist yet, OR
    - Retrieval returns no approved chunks above threshold.

    When called as a fallback the caller is responsible for communicating
    to the user that no verified sources were found.  This function must
    not be presented to users as a source-grounded legal answer.
    """
    try:
        response = await client.aio.models.generate_content(
            model=_MODEL,
            contents=f"Preferred language: {language}\n\nUser question: {message}",
            config={
                "system_instruction": SYSTEM_INSTRUCTION
            }
        )

        return response.text or "I could not generate a response."

    except Exception as error:
        print(f"Gemini API Error: {error}")
        raise


# ══════════════════════════════════════════════════════════════════════
# RAG RESPONSE PATH  (retrieval-grounded)
# ══════════════════════════════════════════════════════════════════════

RAG_SYSTEM_INSTRUCTION = """
You are Neethi Mitra, an AI-powered Indian consumer-rights information assistant.

YOUR PURPOSE:
Answer questions about Indian consumer rights law using ONLY the retrieved
legal passages provided below.  Every legal claim you make must be traceable
to one of those passages.

STRICT RULES:
1. Answer solely from the retrieved passages supplied in the prompt.
2. Do NOT introduce any section number, Act name, Rule, case reference,
   deadline, fee amount, or legal authority that does not appear in the
   retrieved passages.
3. If the passages do not contain enough information to answer the question,
   say so clearly and direct the user to verify through official sources
   or a qualified legal professional.  Do not substitute general legal
   knowledge when the passages are insufficient.
4. When citing a passage, refer to its document title and page number
   as labelled in the prompt (e.g. "Consumer Protection Act, 2019, Page 12").
5. Distinguish information from professional legal advice.
6. Do not guarantee legal outcomes.
7. Be respectful, neutral, and clear.

LANGUAGE:
Respond in the language requested by the user.
Use simple English when language is "en".
Use Malayalam when language is "ml".
Preserve Act names, section numbers, and official terminology in English
even when responding in Malayalam.

ABSTENTION INSTRUCTION:
If the retrieved passages do not contain specific information needed to
answer the question, respond with:
"Based on the available documents, I could not find specific information
about this question.  For authoritative guidance on this point, please
refer to the relevant Act directly or consult a qualified legal professional."
Translate this abstention message into Malayalam when language is "ml".
"""


def _build_rag_prompt(
    message: str,
    language: str,
    context_chunks: list[dict],
) -> str:
    """
    Assemble the three-part RAG prompt:
      Part 1 — language directive
      Part 2 — numbered source passages (with document title, page number)
      Part 3 — the user's question

    Each chunk dict must contain at minimum:
        text           : str
        document_name  : str  (used as fallback title)
        page_number    : int | None
    and optionally:
        _display_title : str  (enriched title injected by the route handler)
    """

    # Part 1
    lines = [f"Preferred language: {language}", ""]

    # Part 2 — retrieved passages
    lines.append("RETRIEVED LEGAL PASSAGES:")
    lines.append("")

    for i, chunk in enumerate(context_chunks, start=1):
        title = chunk.get("_display_title") or chunk.get("document_name", "Unknown document")
        page = chunk.get("page_number")
        page_label = f", Page {page}" if page is not None else ""
        # Truncate individual chunks to 900 chars to stay well within
        # the context window even when top_k is large.
        text = chunk["text"][:900]
        if len(chunk["text"]) > 900:
            text += " [passage truncated]"

        lines.append(f"--- SOURCE {i} ---")
        lines.append(f"Document: {title}{page_label}")
        lines.append(f"Source ID: {chunk.get('source_id', chunk.get('document_name', ''))}")
        lines.append("Passage:")
        lines.append(text)
        lines.append(f"--- END SOURCE {i} ---")
        lines.append("")

    # Part 3 — the user's question
    lines.append(f"User question: {message}")

    return "\n".join(lines)


async def generate_rag_response(
    message: str,
    language: str,
    context_chunks: list[dict],
) -> str:
    """
    Retrieval-augmented Gemini call.

    Builds a structured prompt from retrieved legal passages and instructs
    the model to answer only from those passages, with abstention when
    the passages are insufficient.

    Parameters
    ----------
    message        : The user's original question.
    language       : "en" or "ml".
    context_chunks : Retrieved chunks from VectorStore.search(), already
                     filtered by similarity threshold and approval status.
                     Each dict may carry an optional "_display_title" key
                     injected by the route handler from source-register
                     metadata.

    Returns
    -------
    str : Gemini's response text.

    Raises
    ------
    Re-raises any exception from the Gemini API for the caller to handle.
    """

    if not context_chunks:
        raise ValueError(
            "generate_rag_response called with an empty context_chunks list. "
            "Use generate_response() for the no-retrieval fallback instead."
        )

    prompt = _build_rag_prompt(message, language, context_chunks)

    try:
        response = await client.aio.models.generate_content(
            model=_MODEL,
            contents=prompt,
            config={
                "system_instruction": RAG_SYSTEM_INSTRUCTION
            }
        )

        return response.text or "I could not generate a response."

    except Exception as error:
        print(f"Gemini RAG API Error: {error}")
        raise
