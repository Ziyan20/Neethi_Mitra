"""
Module 2 – Situation Assessment Engine
Pydantic schemas for requests, responses, and internal session state.
"""

from __future__ import annotations

from datetime import datetime
from enum import Enum
from typing import Optional

from pydantic import BaseModel, Field, field_validator


# ══════════════════════════════════════════════════════════════════════
# ENUMERATIONS
# ══════════════════════════════════════════════════════════════════════

class ComplaintCategory(str, Enum):
    DEFECTIVE_GOODS = "defective_goods"
    DEFICIENCY_IN_SERVICE = "deficiency_in_service"
    UNFAIR_TRADE_PRACTICE = "unfair_trade_practice"
    MISLEADING_ADVERTISEMENT = "misleading_advertisement"
    E_COMMERCE = "e_commerce"
    OUT_OF_SCOPE = "out_of_scope"


class FactStatus(str, Enum):
    CONFIRMED = "confirmed"       # Explicitly stated by user
    UNCERTAIN = "uncertain"       # Mentioned but ambiguous
    MISSING = "missing"           # Required but not provided


class SessionPhase(str, Enum):
    CLARIFYING = "clarifying"     # Awaiting user answers
    COMPLETE = "complete"         # Max turns reached or all required facts collected
    ASSESSED = "assessed"         # Final assessment generated


# ══════════════════════════════════════════════════════════════════════
# FACT SLOT
# ══════════════════════════════════════════════════════════════════════

class FactSlot(BaseModel):
    """A single extracted or missing fact."""

    name: str = Field(description="Canonical fact name, e.g. 'purchase_date'")
    label_en: str = Field(description="Human-readable label in English")
    label_ml: str = Field(description="Human-readable label in Malayalam")
    value: Optional[str] = Field(
        default=None,
        description="Extracted value as stated by the user"
    )
    supporting_text: Optional[str] = Field(
        default=None,
        description="Verbatim user text that supports this fact"
    )
    status: FactStatus = Field(default=FactStatus.MISSING)
    required: bool = Field(
        default=True,
        description="Whether this slot must be filled before assessment"
    )


# ══════════════════════════════════════════════════════════════════════
# CLARIFICATION TURN
# ══════════════════════════════════════════════════════════════════════

class ClarificationTurn(BaseModel):
    """One round of clarification questions and answers."""

    turn_number: int
    questions: list[str] = Field(
        description="Questions asked to the user in this turn"
    )
    user_response: Optional[str] = Field(
        default=None,
        description="Raw user answer text"
    )
    answered_at: Optional[str] = Field(default=None)


# ══════════════════════════════════════════════════════════════════════
# SESSION STATE  (persisted to disk)
# ══════════════════════════════════════════════════════════════════════

class AssessmentSession(BaseModel):
    """Full session state serialised to data/sessions/{session_id}.json"""

    session_id: str
    owner_token: str = Field(
        description="Opaque token the client must present for all operations"
    )
    language: str = Field(default="en")
    created_at: str
    updated_at: str
    phase: SessionPhase = Field(default=SessionPhase.CLARIFYING)

    # Classification
    complaint_category: Optional[ComplaintCategory] = None
    classification_confidence: Optional[str] = None  # high / medium / low
    out_of_scope_reason: Optional[str] = None

    # Facts
    fact_slots: list[FactSlot] = Field(default_factory=list)

    # Clarification history
    clarification_turns: list[ClarificationTurn] = Field(default_factory=list)
    turns_used: int = Field(default=0)
    max_turns: int = Field(default=3)

    # Original complaint text (used for context, never re-trusted as a source)
    original_complaint: str = Field(default="")

    # Clarified query produced for Module 1
    clarified_query: Optional[str] = None

    # Final assessment summary
    issue_summary: Optional[str] = None


# ══════════════════════════════════════════════════════════════════════
# API REQUEST / RESPONSE SCHEMAS
# ══════════════════════════════════════════════════════════════════════

class StartAssessmentRequest(BaseModel):
    """POST /api/assess/start"""

    complaint_text: str = Field(
        min_length=10,
        max_length=5000,
        description="User's plain-language description of their consumer problem"
    )
    language: str = Field(
        default="en",
        description="Preferred response language: en or ml"
    )

    @field_validator("language")
    @classmethod
    def validate_language(cls, v: str) -> str:
        if v not in ("en", "ml"):
            raise ValueError("language must be 'en' or 'ml'")
        return v


class ClarificationResponse(BaseModel):
    """
    Returned when the session still needs clarification or is complete.
    The frontend renders questions when phase == clarifying.
    """

    session_id: str
    phase: SessionPhase
    complaint_category: Optional[ComplaintCategory] = None
    turn_number: int
    questions: list[str] = Field(default_factory=list)
    message: str = Field(
        description="Human-readable status message in the user's language"
    )
    # Filled only when phase == complete or assessed
    assessment: Optional[AssessmentResult] = None


class AnswerClarificationRequest(BaseModel):
    """POST /api/assess/{session_id}/answer"""

    session_id: str
    owner_token: str = Field(description="Token returned at session creation")
    answer_text: str = Field(
        min_length=1,
        max_length=5000,
        description="User's answer to the clarification questions"
    )
    language: str = Field(default="en")

    @field_validator("language")
    @classmethod
    def validate_language(cls, v: str) -> str:
        if v not in ("en", "ml"):
            raise ValueError("language must be 'en' or 'ml'")
        return v


class SourceCitation(BaseModel):
    """Mirrors Module 1's SourceReference for consistency."""

    source_id: str
    document_title: str
    act_number: Optional[str] = None
    authority: Optional[str] = None
    page_number: Optional[int] = None
    chunk_excerpt: str
    similarity_score: float
    official_url: Optional[str] = None


class AssessmentResult(BaseModel):
    """Full situation assessment returned when clarification is complete."""

    session_id: str
    complaint_category: ComplaintCategory
    confirmed_facts: list[FactSlot]
    uncertain_facts: list[FactSlot]
    missing_facts: list[FactSlot]
    issue_summary: str
    clarified_query: str
    retrieval_status: str = Field(
        default="unavailable",
        description="'retrieved' | 'no_results' | 'unavailable'"
    )
    legal_information: Optional[str] = Field(
        default=None,
        description="Module 1 RAG answer grounded in legal sources"
    )
    sources: list[SourceCitation] = Field(default_factory=list)
    turns_used: int
    language: str


class GetSessionResponse(BaseModel):
    """GET /api/assess/{session_id}"""

    session_id: str
    phase: SessionPhase
    complaint_category: Optional[ComplaintCategory] = None
    turns_used: int
    max_turns: int
    fact_slots: list[FactSlot]
    clarification_turns: list[ClarificationTurn]


# Forward reference needed because ClarificationResponse references AssessmentResult
ClarificationResponse.model_rebuild()
