import hashlib
from collections import Counter
from pathlib import Path

from backend.app.ingestion.pdf_loader import extract_pdf_text
from backend.app.ingestion.chunker import create_chunks
from backend.app.ingestion.source_register import load_sources
from backend.app.database.vector_store import VectorStore


PROJECT_ROOT = Path(__file__).resolve().parents[3]
RAW_PDF_DIR = PROJECT_ROOT / "data" / "raw_pdfs"




def validate_unique_chunk_ids(chunks: list[dict]) -> None:
    """Reject missing or duplicate IDs before combined indexing."""
    ids = []

    for position, chunk in enumerate(chunks):
        chunk_id = chunk.get("chunk_id")

        if not isinstance(chunk_id, str) or not chunk_id.strip():
            raise ValueError(
                f"Missing or invalid chunk_id at position {position}."
            )

        ids.append(chunk_id)

    duplicates = [
        chunk_id
        for chunk_id, count in Counter(ids).items()
        if count > 1
    ]

    if duplicates:
        preview = ", ".join(duplicates[:10])
        raise ValueError(
            f"Duplicate chunk IDs detected ({len(duplicates)} groups): "
            f"{preview}"
        )

def prepare_approved_corpus() -> tuple[list[dict], list[dict]]:
    """
    Prepare chunks from every approved and integrity-verified PDF.
    Does not create or modify the vector index.
    """

    register = load_sources()
    sources = register["sources"]

    source_ids = [s.get("source_id") for s in sources]
    if len(source_ids) != len(set(source_ids)):
        raise ValueError("Duplicate source IDs found in source register.")

    approved_sources = [
        source for source in sources
        if source.get("review_status") == "approved"
        and source.get("approved_for_indexing") is True
    ]

    if not approved_sources:
        raise PermissionError(
            "No approved sources available. "
            "Review and approve sources before ingestion."
        )

    all_chunks = []
    source_report = []

    for source in approved_sources:
        source_id = source.get("source_id")
        file_name = source.get("file_name")
        expected_hash = source.get("sha256")

        if not source_id or not file_name or not expected_hash:
            raise ValueError(
                f"Incomplete source-register metadata: {source_id}"
            )

        pdf_path = (RAW_PDF_DIR / file_name).resolve()

        if pdf_path.parent != RAW_PDF_DIR.resolve():
            raise ValueError(
                f"Invalid PDF path for source: {source_id}"
            )

        if not pdf_path.is_file():
            raise FileNotFoundError(
                f"PDF missing for approved source: {source_id}"
            )

        actual_hash = hashlib.sha256(
            pdf_path.read_bytes()
        ).hexdigest()

        if actual_hash.lower() != expected_hash.lower():
            raise ValueError(
                f"SHA-256 mismatch for source: {source_id}"
            )

        pages = extract_pdf_text(str(pdf_path))

        if not pages:
            raise ValueError(
                f"No pages extracted for source: {source_id}"
            )

        chunks = create_chunks(
            pages=pages,
            document_name=source_id
        )

        if not chunks:
            raise ValueError(
                f"No text chunks generated for source: {source_id}"
            )

        for chunk in chunks:
            chunk["source_id"] = source_id

        all_chunks.extend(chunks)

        source_report.append({
            "source_id": source_id,
            "file_name": file_name,
            "pages": len(pages),
            "chunks": len(chunks),
            "sha256_verified": True
        })

    if not all_chunks:
        raise ValueError("Combined corpus contains no chunks.")

    validate_unique_chunk_ids(all_chunks)

    return all_chunks, source_report


def build_combined_index() -> int:
    """
    Build one FAISS index containing all approved sources.
    VectorStore.create_index writes to the production index paths.
    """

    chunks, report = prepare_approved_corpus()

    print("APPROVED SOURCE INGESTION REPORT")
    for item in report:
        print(item)

    vector_store = VectorStore()
    total = vector_store.create_index(chunks)

    print("Combined chunks indexed:", total)

    return total
