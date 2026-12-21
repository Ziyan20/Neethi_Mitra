
from pathlib import Path
import fitz  # PyMuPDF


def extract_pdf_text(pdf_path: str) -> list[dict]:
    """
    Extract PDF text page-wise while preserving block coordinates.

    Existing fields:
        page_number
        text

    Additional field:
        blocks: ordered text blocks with PDF coordinates.
    """

    file_path = Path(pdf_path)

    if not file_path.exists():
        raise FileNotFoundError(
            f"PDF file not found: {file_path}"
        )

    if file_path.suffix.lower() != ".pdf":
        raise ValueError("The supplied file must be a PDF.")

    extracted_pages = []

    try:
        with fitz.open(file_path) as document:

            if document.is_encrypted:
                raise ValueError(
                    "The PDF is encrypted and cannot be read."
                )

            for page_number, page in enumerate(document, start=1):

                text = page.get_text("text").strip()

                if not text:
                    continue

                blocks = []

                for block_index, block in enumerate(
                    page.get_text("blocks", sort=False)
                ):
                    x0, y0, x1, y1, block_text = block[:5]

                    # Ignore non-text blocks.
                    block_type = block[6] if len(block) > 6 else 0

                    if block_type != 0:
                        continue

                    block_text = block_text.strip()

                    if not block_text:
                        continue

                    blocks.append({
                        "block_index": block_index,
                        "x0": round(x0, 2),
                        "y0": round(y0, 2),
                        "x1": round(x1, 2),
                        "y1": round(y1, 2),
                        "text": block_text,
                    })

                extracted_pages.append({
                    "page_number": page_number,
                    "text": text,
                    "page_width": round(page.rect.width, 2),
                    "page_height": round(page.rect.height, 2),
                    "blocks": blocks,
                })

    except Exception as error:
        print(f"PDF extraction error: {error}")
        raise

    if not extracted_pages:
        raise ValueError(
            "No readable text found in this PDF. "
            "It may require OCR."
        )

    return extracted_pages
