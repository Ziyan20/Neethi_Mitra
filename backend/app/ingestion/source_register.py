
import json
from pathlib import Path


PROJECT_ROOT = Path(__file__).resolve().parents[3]

REGISTER_PATH = (
    PROJECT_ROOT / "data" / "source_register" / "sources.json"
)


def load_sources() -> dict:
    """Load the legal source register."""

    if not REGISTER_PATH.exists():
        raise FileNotFoundError(
            "The source register file was not found."
        )

    with open(REGISTER_PATH, "r", encoding="utf-8") as file:
        register = json.load(file)

    if not isinstance(register, dict):
        raise ValueError("Invalid source register format.")

    if not isinstance(register.get("sources"), list):
        raise ValueError("The sources field must be a list.")

    return register


def is_source_approved(source_id: str) -> bool:
    """Check whether a source is approved for indexing."""

    register = load_sources()

    for source in register["sources"]:
        if source.get("source_id") == source_id:
            return (
                source.get("review_status") == "approved"
                and source.get("approved_for_indexing") is True
            )

    return False


def get_source_metadata(source_id: str) -> dict | None:
    """
    Return the full source-register record for a given source_id,
    or None if the source_id is not found.

    This is used at query time to enrich retrieved chunks with
    document title, act number, authority, and official URL for
    constructing source citations.

    Does NOT modify approval status.  Read-only.
    """

    register = load_sources()

    for source in register["sources"]:
        if source.get("source_id") == source_id:
            return source

    return None
