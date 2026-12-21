from pathlib import Path
import re

import fitz

from backend.app.ingestion.chunker import create_chunks


SECTION_START_RE = re.compile(
    r"^\s*(\d{1,3})\.\s+(.+?)\s*$"
)

LEGAL_REFERENCE_RE = re.compile(
    r"^\s*\d+\s+of\s+\d{4}\.?\s*$",
    re.IGNORECASE,
)


def _page_lines(page) -> list[dict]:
    """Extract individual PDF text lines with their coordinates."""
    results = []

    page_dict = page.get_text("dict", sort=False)

    for block in page_dict.get("blocks", []):
        if block.get("type") != 0:
            continue

        for line in block.get("lines", []):
            spans = line.get("spans", [])
            text = "".join(
                span.get("text", "") for span in spans
            ).strip()

            if not text:
                continue

            x0, y0, x1, y1 = line["bbox"]

            results.append({
                "text": text,
                "x0": float(x0),
                "y0": float(y0),
                "x1": float(x1),
                "y1": float(y1),
            })

    return results


def _is_marginal_position(line: dict) -> bool:
    """Accept left/right marginal text and unusually wide headings."""
    x0 = line["x0"]
    x1 = line["x1"]

    return (
        x0 < 130
        or x0 >= 470
        or (x0 < 100 and x1 > 500)
    )


def _is_heading_candidate(line: dict) -> bool:
    value = line["text"].strip()

    if not value or LEGAL_REFERENCE_RE.fullmatch(value):
        return False

    if len(value) > 120:
        return False

    if re.fullmatch(r"\d{1,3}", value):
        return False

    if re.match(
        r"^(?:CHAPTER|THE GAZETTE OF INDIA)\b",
        value,
        re.IGNORECASE,
    ):
        return False

    return _is_marginal_position(line)


def _collect_heading_lines(
    lines: list[dict],
    section_line: dict,
    next_section_y: float | None = None,
) -> list[str]:
    """
    Find a heading aligned with a section start and collect its
    vertically continuous lines.
    """
    section_y = section_line["y0"]

    candidates = [
        line for line in lines
        if _is_heading_candidate(line)
        and abs(line["y0"] - section_y) <= 4.5
    ]

    if not candidates:
        return []

    seed = min(
        candidates,
        key=lambda item: abs(item["y0"] - section_y),
    )

    heading_lines = [seed]

    # Collect following lines belonging to the same marginal heading.
    remaining = sorted(
        [
            line for line in lines
            if line is not seed
            and _is_heading_candidate(line)
            and line["y0"] > seed["y0"]
        ],
        key=lambda item: item["y0"],
    )

    previous = seed

    for line in remaining:
        # Never collect heading lines belonging to the next section.
        if (
            next_section_y is not None
            and line["y0"] >= next_section_y - 1.5
        ):
            break

        same_column = abs(line["x0"] - seed["x0"]) <= 3.5
        vertical_gap = line["y0"] - previous["y1"]

        if not same_column:
            continue

        if vertical_gap < -1 or vertical_gap > 4.5:
            if line["y0"] - seed["y0"] > 55:
                break
            continue

        heading_lines.append(line)
        previous = line

        if line["y0"] - seed["y0"] > 55:
            break

    return [
        line["text"].strip()
        for line in heading_lines
    ]


def extract_coordinate_marginal_headings(
    pdf_path: str,
) -> dict[int, dict[str, list[str]]]:
    """
    Return marginal headings associated with section numbers.

    Result:
        {
            page_number: {
                section_number: ["Heading line 1", "Heading line 2"]
            }
        }
    """
    file_path = Path(pdf_path)

    if not file_path.exists():
        raise FileNotFoundError(file_path)

    headings_by_page = {}

    with fitz.open(file_path) as document:
        for page_number, page in enumerate(document, start=1):
            lines = _page_lines(page)
            page_headings = {}

            section_lines = []

            for line in lines:
                match = SECTION_START_RE.match(line["text"])

                if not match:
                    continue

                # Statutory body text is normally in the central column.
                if not 100 <= line["x0"] <= 470:
                    continue

                section_lines.append({
                    "section_number": match.group(1),
                    "line": line,
                })

            section_lines.sort(
                key=lambda item: item["line"]["y0"]
            )

            for index, item in enumerate(section_lines):
                section_number = item["section_number"]

                next_section_y = None
                if index + 1 < len(section_lines):
                    next_section_y = section_lines[index + 1]["line"]["y0"]

                heading_lines = _collect_heading_lines(
                    lines,
                    item["line"],
                    next_section_y,
                )

                if heading_lines:
                    page_headings[section_number] = heading_lines

            if page_headings:
                headings_by_page[page_number] = page_headings

    return headings_by_page


def create_coordinate_aware_chunks(
    pages: list[dict],
    pdf_path: str,
    document_name: str,
    chunk_size: int = 1000,
    overlap: int = 200,
) -> list[dict]:
    """
    Build normal structure-aware chunks, then attach coordinate-
    detected marginal headings to the matching section.
    """
    chunks = create_chunks(
        pages=pages,
        document_name=document_name,
        chunk_size=chunk_size,
        overlap=overlap,
    )

    headings_by_page = extract_coordinate_marginal_headings(
        pdf_path
    )

    for chunk in chunks:
        section_number = chunk.get("section_number")

        if not section_number:
            chunk["marginal_headings"] = {}
            continue

        section_headings = {}

        for page_number in chunk.get("pages", []):
            page_headings = headings_by_page.get(page_number, {})
            heading_lines = page_headings.get(str(section_number), [])

            if heading_lines:
                section_headings[str(page_number)] = heading_lines

        chunk["marginal_headings"] = section_headings

    return chunks
