
from pathlib import Path
import fitz  # PyMuPDF


def extract_pdf_text(pdf_path: str) -> list[dict]:
    """
    Extract text from a PDF, preserving page numbers.

    Returns:
        A list containing page numbers and extracted text.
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

                if text:
                    extracted_pages.append({
                        "page_number": page_number,
                        "text": text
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
