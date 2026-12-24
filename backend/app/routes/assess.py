"""
Module 2 – Situation Assessment Engine
FastAPI routes

Endpoints
─────────
POST /api/assess/start              Start a new assessment session
POST /api/assess/{session_id}/answer  Submit an answer to clarification questions
GET  /api/assess/{session_id}        Retrieve current session state
DELETE /api/assess/{session_id}      Delete a session (requires owner_token query param)
"""

from __future__ import annotations

from fastapi import APIRouter, Depends, HTTPException, Query, Request
from pydantic import ValidationError

from backend.app.assessment.assessment_service import (
    process_answer,
    start_assessment,
    run_assessment_with_retrieval,
)
from backend.app.assessment.schemas import (
    AnswerClarificationRequest,
    AssessmentSession,
    ClarificationResponse,
    GetSessionResponse,
    StartAssessmentRequest,
)
from backend.app.assessment.session_manager import (
    create_session,
    load_session,
    save_session,
    validate_owner,
)

router = APIRouter(
    prefix="/api/assess",
    tags=["Situation Assessment"],
)


# ══════════════════════════════════════════════════════════════════════
# DEPENDENCY — VectorStore from app state (same pattern as Module 1)
# ══════════════════════════════════════════════════════════════════════

def get_vector_store(request: Request):
    return getattr(request.app.state, "vector_store", None)


# ══════════════════════════════════════════════════════════════════════
# HELPERS
# ══════════════════════════════════════════════════════════════════════

def _get_session_or_404(session_id: str) -> AssessmentSession:
    session = load_session(session_id)
    if session is None:
        raise HTTPException(
            status_code=404,
            detail="Session not found or has expired.",
        )
    return session


def _require_owner(session: AssessmentSession, owner_token: str) -> None:
    if not validate_owner(session, owner_token):
        raise HTTPException(
            status_code=403,
            detail="Invalid owner token for this session.",
        )


# ══════════════════════════════════════════════════════════════════════
# POST /api/assess/start
# ══════════════════════════════════════════════════════════════════════

class StartAssessmentResponse(ClarificationResponse):
    """Extends ClarificationResponse with the owner_token for the new session."""
    owner_token: str


@router.post(
    "/start",
    response_model=StartAssessmentResponse,
    summary="Start a new situation assessment",
    description=(
        "Submit a plain-language consumer complaint. "
        "Returns the session_id, owner_token, and the first clarification "
        "questions (or the final assessment if no clarification is needed)."
    ),
)
async def start_assessment_endpoint(
    body: StartAssessmentRequest,
    vector_store=Depends(get_vector_store),
) -> StartAssessmentResponse:
    # Create persisted session
    session = create_session(
        complaint_text=body.complaint_text.strip(),
        language=body.language,
    )

    # Run classification + first clarification turn
    try:
        response = await start_assessment(session)
    except Exception as exc:
        # Clean up the orphaned session file on startup failure
        from pathlib import Path
        from backend.app.assessment.session_manager import SESSIONS_DIR
        orphan = SESSIONS_DIR / f"{session.session_id}.json"
        try:
            orphan.unlink(missing_ok=True)
        except Exception:
            pass
        raise HTTPException(
            status_code=500,
            detail="Assessment service temporarily unavailable.",
        ) from exc

    # If assessment was produced in the first pass (no clarification needed
    # or out-of-scope), inject vector_store result now.
    if response.assessment is not None and vector_store is not None:
        from backend.app.assessment.session_manager import load_session as _reload
        reloaded = _reload(session.session_id)
        if reloaded is not None:
            response = await run_assessment_with_retrieval(reloaded, vector_store)

    return StartAssessmentResponse(
        **response.model_dump(),
        owner_token=session.owner_token,
    )


# ══════════════════════════════════════════════════════════════════════
# POST /api/assess/{session_id}/answer
# ══════════════════════════════════════════════════════════════════════

@router.post(
    "/{session_id}/answer",
    response_model=ClarificationResponse,
    summary="Submit an answer to clarification questions",
    description=(
        "Submit the user's response to the current clarification turn. "
        "Returns more questions or the final assessment."
    ),
)
async def answer_clarification_endpoint(
    session_id: str,
    body: AnswerClarificationRequest,
    vector_store=Depends(get_vector_store),
) -> ClarificationResponse:
    # Validate path/body session_id match
    if body.session_id != session_id:
        raise HTTPException(
            status_code=400,
            detail="session_id in path and body must match.",
        )

    session = _get_session_or_404(session_id)
    _require_owner(session, body.owner_token)

    # Update language preference in case user changed it
    if body.language in ("en", "ml"):
        session.language = body.language
        save_session(session)

    try:
        response = await process_answer(
            session=session,
            answer_text=body.answer_text.strip(),
        )
    except Exception as exc:
        raise HTTPException(
            status_code=500,
            detail="Assessment service temporarily unavailable.",
        ) from exc

    # Inject Module 1 retrieval if assessment was just produced
    if response.assessment is not None and response.assessment.retrieval_status == "unavailable":
        if vector_store is not None:
            from backend.app.assessment.session_manager import load_session as _reload
            reloaded = _reload(session_id)
            if reloaded is not None:
                response = await run_assessment_with_retrieval(reloaded, vector_store)

    return response


# ══════════════════════════════════════════════════════════════════════
# GET /api/assess/{session_id}
# ══════════════════════════════════════════════════════════════════════

@router.get(
    "/{session_id}",
    response_model=GetSessionResponse,
    summary="Get current session state",
    description="Retrieve the current fact slots and clarification history. Requires owner_token.",
)
async def get_session_endpoint(
    session_id: str,
    owner_token: str = Query(..., description="Owner token returned at session creation"),
) -> GetSessionResponse:
    session = _get_session_or_404(session_id)
    _require_owner(session, owner_token)

    return GetSessionResponse(
        session_id=session.session_id,
        phase=session.phase,
        complaint_category=session.complaint_category,
        turns_used=session.turns_used,
        max_turns=session.max_turns,
        fact_slots=session.fact_slots,
        clarification_turns=session.clarification_turns,
    )


# ══════════════════════════════════════════════════════════════════════
# DELETE /api/assess/{session_id}
# ══════════════════════════════════════════════════════════════════════

@router.delete(
    "/{session_id}",
    summary="Delete a session",
    description="Permanently delete a session. Requires owner_token.",
)
async def delete_session_endpoint(
    session_id: str,
    owner_token: str = Query(..., description="Owner token returned at session creation"),
) -> dict:
    session = _get_session_or_404(session_id)
    _require_owner(session, owner_token)

    from pathlib import Path
    from backend.app.assessment.session_manager import SESSIONS_DIR
    path = SESSIONS_DIR / f"{session_id}.json"
    try:
        path.unlink(missing_ok=True)
    except Exception as exc:
        raise HTTPException(status_code=500, detail="Failed to delete session.") from exc

    return {"deleted": True, "session_id": session_id}
