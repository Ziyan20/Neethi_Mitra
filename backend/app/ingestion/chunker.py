
def create_chunks(
    pages: list[dict],
    document_name: str,
    chunk_size: int = 1000,
    overlap: int = 200
) -> list[dict]:
    """
    Divide extracted PDF pages into overlapping text chunks.

    Preserves document name and original PDF page numbers.
    """

    if chunk_size <= 0:
        raise ValueError("chunk_size must be positive.")

    if overlap < 0 or overlap >= chunk_size:
        raise ValueError(
            "overlap must be non-negative and smaller than chunk_size."
        )

    chunks = []
    chunk_id = 1

    for page in pages:
        text = page["text"].strip()
        page_number = page["page_number"]

        if not text:
            continue

        start = 0

        while start < len(text):
            end = min(start + chunk_size, len(text))
            chunk_text = text[start:end].strip()

            if chunk_text:
                chunks.append({
                    "chunk_id": f"{document_name}_{chunk_id}",
                    "document_name": document_name,
                    "page_number": page_number,
                    "text": chunk_text
                })

                chunk_id += 1

            if end == len(text):
                break

            start = end - overlap

    return chunks
