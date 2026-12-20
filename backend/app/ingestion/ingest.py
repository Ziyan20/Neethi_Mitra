
from pathlib import Path

from backend.app.ingestion.pdf_loader import extract_pdf_text
from backend.app.ingestion.chunker import create_chunks
from backend.app.ingestion.source_register import (
    is_source_approved
)
from backend.app.database.vector_store import VectorStore


PROJECT_ROOT = Path(__file__).resolve().parents[3]


def ingest_pdf(pdf_path: str, source_id: str) -> int:
    """
    Extract, chunk, and index an approved legal PDF.

    Only sources marked 'approved' in sources.json
    can enter the vector database.
    """

    # 1. Check source approval first.
    if not is_source_approved(source_id):
        raise PermissionError(
            f"Source '{source_id}' is not approved for indexing."
        )

    # 2. Validate the PDF file.
    file_path = Path(pdf_path)

    if not file_path.exists():
        raise FileNotFoundError(
            f"Legal document not found: {file_path}"
        )

    if file_path.suffix.lower() != ".pdf":
        raise ValueError("Only PDF documents are supported.")

    # 3. Extract PDF text.
    pages = extract_pdf_text(str(file_path))

    # 4. Create text chunks.
    chunks = create_chunks(
        pages=pages,
        document_name=source_id
    )

    if not chunks:
        raise ValueError("No text chunks were generated.")

    # 5. Add source identification to metadata.
    for chunk in chunks:
        chunk["source_id"] = source_id

    # 6. Create the vector index.
    vector_store = VectorStore()
    total_chunks = vector_store.create_index(chunks)

    print(f"Source ID: {source_id}")
    print(f"Pages extracted: {len(pages)}")
    print(f"Chunks indexed: {total_chunks}")

    return total_chunks
