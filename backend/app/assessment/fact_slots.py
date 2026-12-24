"""
Issue-specific fact slot definitions for each complaint category.

Each slot defines:
  - name:       canonical identifier used in code
  - label_en:   English label shown to users
  - label_ml:   Malayalam label shown to users
  - required:   whether the slot must be filled before final assessment

Slots are instantiated fresh per session by get_slots_for_category().
"""

from __future__ import annotations

from copy import deepcopy
from typing import NamedTuple

from backend.app.assessment.schemas import ComplaintCategory, FactSlot, FactStatus


# ══════════════════════════════════════════════════════════════════════
# SLOT TEMPLATES
# ══════════════════════════════════════════════════════════════════════

class _SlotTemplate(NamedTuple):
    name: str
    label_en: str
    label_ml: str
    required: bool = True


# ── Shared slots used across multiple categories ───────────────────────

_PURCHASE_DATE = _SlotTemplate(
    "purchase_date",
    "Date of purchase",
    "വാങ്ങിയ തീയതി",
    required=True,
)
_SELLER_IDENTITY = _SlotTemplate(
    "seller_identity",
    "Seller / service provider name",
    "വിൽക്കുന്നയാളുടെ / സേവന ദാതാവിന്റെ പേര്",
    required=True,
)
_PRODUCT_SERVICE_DESCRIPTION = _SlotTemplate(
    "product_service_description",
    "Product or service description",
    "ഉൽപ്പന്നം അല്ലെങ്കിൽ സേവന വിവരണം",
    required=True,
)
_AMOUNT_PAID = _SlotTemplate(
    "amount_paid",
    "Amount paid (₹)",
    "അടച്ച തുക (₹)",
    required=False,
)
_COMPLAINT_RAISED = _SlotTemplate(
    "complaint_raised_to_seller",
    "Was a complaint raised with the seller?",
    "വിൽക്കുന്നയാളോട് പരാതി ഉന്നയിച്ചിരുന്നോ?",
    required=False,
)
_DATE_OF_INCIDENT = _SlotTemplate(
    "date_of_incident",
    "Date of incident / when problem was noticed",
    "സംഭവ തീയതി / പ്രശ്നം ശ്രദ്ധിച്ച സമയം",
    required=True,
)

# ── Defective goods ──────────────────────────────────────────────────

_DEFECTIVE_GOODS_SLOTS: list[_SlotTemplate] = [
    _PRODUCT_SERVICE_DESCRIPTION,
    _PURCHASE_DATE,
    _SELLER_IDENTITY,
    _SlotTemplate(
        "defect_description",
        "Description of the defect",
        "ന്യൂനതയുടെ വിവരണം",
        required=True,
    ),
    _SlotTemplate(
        "proof_of_purchase",
        "Is there proof of purchase (receipt / invoice)?",
        "വാങ്ങൽ തെളിവ് ഉണ്ടോ (രസീദ് / ഇൻവോയ്സ്)?",
        required=False,
    ),
    _AMOUNT_PAID,
    _COMPLAINT_RAISED,
    _SlotTemplate(
        "replacement_refund_requested",
        "Was replacement or refund requested?",
        "മാറ്റിനൽകൽ അല്ലെങ്കിൽ തിരിച്ചടവ് ആവശ്യപ്പെട്ടിരുന്നോ?",
        required=False,
    ),
]

# ── Deficiency in service ────────────────────────────────────────────

_DEFICIENCY_IN_SERVICE_SLOTS: list[_SlotTemplate] = [
    _PRODUCT_SERVICE_DESCRIPTION,
    _DATE_OF_INCIDENT,
    _SELLER_IDENTITY,
    _SlotTemplate(
        "service_contracted",
        "What service was promised / contracted?",
        "ഏത് സേവനം വാഗ്ദാനം ചെയ്തിരുന്നു?",
        required=True,
    ),
    _SlotTemplate(
        "deficiency_description",
        "How was the service deficient?",
        "സേവനം എങ്ങനെ അപര്യാപ്തമായിരുന്നു?",
        required=True,
    ),
    _AMOUNT_PAID,
    _COMPLAINT_RAISED,
    _SlotTemplate(
        "loss_suffered",
        "Any loss or harm suffered due to deficiency?",
        "ന്യൂനതമൂലം നഷ്ടം അനുഭവിച്ചോ?",
        required=False,
    ),
]

# ── Unfair trade practice ────────────────────────────────────────────

_UNFAIR_TRADE_PRACTICE_SLOTS: list[_SlotTemplate] = [
    _SELLER_IDENTITY,
    _DATE_OF_INCIDENT,
    _SlotTemplate(
        "practice_description",
        "What unfair practice occurred?",
        "എന്ത് അനുചിത വ്യാപാര ആചരണം നടന്നു?",
        required=True,
    ),
    _SlotTemplate(
        "representation_made",
        "What false or misleading claim was made by the seller?",
        "വിൽക്കുന്നയാൾ ഏത് തെറ്റായ അല്ലെങ്കിൽ തെറ്റിദ്ധരിപ്പിക്കുന്ന അവകാശം ഉന്നയിച്ചു?",
        required=True,
    ),
    _AMOUNT_PAID,
    _SlotTemplate(
        "evidence_of_representation",
        "Any documentary evidence of the false claim (ad, receipt, message)?",
        "തെറ്റായ അവകാശത്തിന്റെ ഏതെങ്കിലും രേഖ തെളിവ് ഉണ്ടോ?",
        required=False,
    ),
]

# ── Misleading advertisement ─────────────────────────────────────────

_MISLEADING_ADVERTISEMENT_SLOTS: list[_SlotTemplate] = [
    _SELLER_IDENTITY,
    _DATE_OF_INCIDENT,
    _SlotTemplate(
        "advertisement_description",
        "Describe the advertisement (medium, content, claim made)",
        "പരസ്യം വിവരിക്കൂ (മാധ്യമം, ഉള്ളടക്കം, ഉന്നയിച്ച അവകാശം)",
        required=True,
    ),
    _SlotTemplate(
        "misleading_element",
        "What was misleading or false in the advertisement?",
        "പരസ്യത്തിൽ എന്ത് തെറ്റിദ്ധരിപ്പിക്കുന്നതോ തെറ്റായതോ ആയ ഘടകം ഉണ്ടായിരുന്നു?",
        required=True,
    ),
    _SlotTemplate(
        "purchase_induced_by_ad",
        "Did you purchase because of the advertisement?",
        "പരസ്യം കാരണം നിങ്ങൾ വാങ്ങിയോ?",
        required=False,
    ),
    _AMOUNT_PAID,
]

# ── E-commerce ───────────────────────────────────────────────────────

_E_COMMERCE_SLOTS: list[_SlotTemplate] = [
    _SlotTemplate(
        "platform_name",
        "E-commerce platform name",
        "ഇ-കൊമേഴ്‌സ് പ്ലാറ്റ്ഫോം പേര്",
        required=True,
    ),
    _SELLER_IDENTITY,
    _PRODUCT_SERVICE_DESCRIPTION,
    _PURCHASE_DATE,
    _SlotTemplate(
        "order_id",
        "Order ID or reference number",
        "ഓർഡർ ഐഡി അല്ലെങ്കിൽ റഫറൻസ് നമ്പർ",
        required=False,
    ),
    _SlotTemplate(
        "ecommerce_issue_type",
        "Issue type: non-delivery / wrong product / fake product / refund refused / other",
        "പ്രശ്ന തരം: ഡെലിവറി ലഭിക്കാത്തത് / തെറ്റായ ഉൽപ്പന്നം / വ്യാജ ഉൽപ്പന്നം / റീഫണ്ട് നിരസം / മറ്റ്",
        required=True,
    ),
    _AMOUNT_PAID,
    _DATE_OF_INCIDENT,
    _SlotTemplate(
        "platform_grievance_raised",
        "Was a grievance raised with the platform?",
        "പ്ലാറ്റ്ഫോമിൽ പരാതി ഉന്നയിച്ചിരുന്നോ?",
        required=False,
    ),
]

# ══════════════════════════════════════════════════════════════════════
# REGISTRY
# ══════════════════════════════════════════════════════════════════════

_SLOT_REGISTRY: dict[ComplaintCategory, list[_SlotTemplate]] = {
    ComplaintCategory.DEFECTIVE_GOODS: _DEFECTIVE_GOODS_SLOTS,
    ComplaintCategory.DEFICIENCY_IN_SERVICE: _DEFICIENCY_IN_SERVICE_SLOTS,
    ComplaintCategory.UNFAIR_TRADE_PRACTICE: _UNFAIR_TRADE_PRACTICE_SLOTS,
    ComplaintCategory.MISLEADING_ADVERTISEMENT: _MISLEADING_ADVERTISEMENT_SLOTS,
    ComplaintCategory.E_COMMERCE: _E_COMMERCE_SLOTS,
}


def get_slots_for_category(category: ComplaintCategory) -> list[FactSlot]:
    """
    Return fresh FactSlot instances for the given category.
    Returns an empty list for OUT_OF_SCOPE (no slots to fill).
    """
    templates = _SLOT_REGISTRY.get(category, [])
    return [
        FactSlot(
            name=t.name,
            label_en=t.label_en,
            label_ml=t.label_ml,
            required=t.required,
            status=FactStatus.MISSING,
        )
        for t in templates
    ]


def get_missing_required_slots(slots: list[FactSlot]) -> list[FactSlot]:
    """Return slots that are required but still missing."""
    return [s for s in slots if s.required and s.status == FactStatus.MISSING]


def get_uncertain_slots(slots: list[FactSlot]) -> list[FactSlot]:
    """Return slots with uncertain status."""
    return [s for s in slots if s.status == FactStatus.UNCERTAIN]
