"""
Module 2 – Session Manager

Persists assessment sessions as JSON files in data/sessions/.
Each session is identified by a UUID and protected by an owner token
(a separate UUID) that must be supplied for all mutations.

This reuses the existing project pattern of JSON-on-disk storage
(same as FAISS metadata and source register) without introducing a
new database dependency.

Sessions older than SESSION_TTL_HOURS are treated as expired and
are not returned to callers.  Garbage collection happens lazily on
each load, plus an explicit cleanup helper.
"""

from __future__ import annotations

import json
import uuid
from datetime import datetime, timezone, timedelta
from pathlib import Path

from backend.app.assessment.schemas import AssessmentSession, SessionPhase

# ── Storage directory ─────────────────────────────────────────────────
PROJECT_ROOT = Path(__file__).resolve().parents[4]
SESSIONS_DIR = PROJECT_ROOT / "data" / "sessions"

SESSION_TTL_HOURS = 24


# ══════════════════════════════════════════════════════════════════════
# INTERNAL HELPERS
# ══════════════════════════════════════════════════════════════════════

def _now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()


def _session_path(session_id: str) -> Path:
    # Sanitise: session IDs are UUIDs; reject any that contain path chars
    safe_id = session_id.replace("/", "").replace("\\", "").replace("..", "")
    return SESSIONS_DIR / f"{safe_id}.json"


def _is_expired(session: AssessmentSession) -> bool:
    try:
        created = datetime.fromisoformat(session.created_at)
        return datetime.now(timezone.utc) - created > timedelta(hours=SESSION_TTL_HOURS)
    except Exception:
        return True


# ══════════════════════════════════════════════════════════════════════
# PUBLIC API
# ══════════════════════════════════════════════════════════════════════

def create_session(
    complaint_text: str,
    language: str = "en",
) -> AssessmentSession:
    """
    Create a new session, persist it, and return it.
    The returned session contains the owner_token the caller must store.
    """
    SESSIONS_DIR.mkdir(parents=True, exist_ok=True)

    session_id = str(uuid.uuid4())
    owner_token = str(uuid.uuid4())
    now = _now_iso()

    session = AssessmentSession(
        session_id=session_id,
        owner_token=owner_token,
        language=language,
        created_at=now,
        updated_at=now,
        original_complaint=complaint_text,
    )

    _persist(session)
    return session


def load_session(session_id: str) -> AssessmentSession | None:
    """
    Load a session by ID.  Returns None if not found or expired.
    Does NOT check ownership — callers must call validate_owner().
    """
    path = _session_path(session_id)
    if not path.exists():
        return None

    try:
        with open(path, "r", encoding="utf-8") as f:
            data = json.load(f)
        session = AssessmentSession.model_validate(data)
    except Exception as exc:
        print(f"[Module 2] Failed to load session {session_id}: {exc}")
        return None

    if _is_expired(session):
        # Lazy cleanup
        try:
            path.unlink(missing_ok=True)
        except Exception:
            pass
        return None

    return session


def save_session(session: AssessmentSession) -> None:
    """Update the session on disk."""
    session.updated_at = _now_iso()
    _persist(session)


def validate_owner(session: AssessmentSession, owner_token: str) -> bool:
    """Return True only if the token matches the session's owner_token."""
    # Constant-time comparison to avoid timing attacks
    import hmac
    return hmac.compare_digest(session.owner_token, owner_token)


def cleanup_expired_sessions() -> int:
    """
    Delete expired session files.  Returns the count of removed files.
    Can be called periodically or at startup.
    """
    if not SESSIONS_DIR.exists():
        return 0

    removed = 0
    for path in SESSIONS_DIR.glob("*.json"):
        try:
            with open(path, "r", encoding="utf-8") as f:
                data = json.load(f)
            session = AssessmentSession.model_validate(data)
            if _is_expired(session):
                path.unlink(missing_ok=True)
                removed += 1
        except Exception:
            # Corrupt file — remove it
            try:
                path.unlink(missing_ok=True)
                removed += 1
            except Exception:
                pass

    return removed


# ── Private ───────────────────────────────────────────────────────────

def _persist(session: AssessmentSession) -> None:
    SESSIONS_DIR.mkdir(parents=True, exist_ok=True)
    path = _session_path(session.session_id)
    with open(path, "w", encoding="utf-8") as f:
        json.dump(session.model_dump(), f, ensure_ascii=False, indent=2)
