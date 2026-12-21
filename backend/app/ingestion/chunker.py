
import re
from typing import Any
import hashlib


CHAPTER_RE = re.compile(
    r"^\s*CHAPTER\s+([IVXLCDM]+)\s*$",
    re.IGNORECASE,
)

SECTION_RE = re.compile(
    r"^\s*(\d{1,3})\.\s+(.+?)\s*$"
)

SUBSECTION_RE = re.compile(
    r"^\s*(?:\d{1,3}\.\s+)?(\(\d+[A-Za-z]?\))\s*"
)

GAZETTE_RE = [
    re.compile(r"^\s*THE GAZETTE OF INDIA\b", re.I),
    re.compile(r"^\s*EXTRAORDINARY\s*$", re.I),
    re.compile(r"^\s*\[?PART\s+[IVXLC0-9—-]+", re.I),
    re.compile(r"^\s*SEC\.\s*\d+", re.I),
    re.compile(r"^\s*PUBLISHED BY AUTHORITY\s*$", re.I),
    re.compile(r"^\s*REGISTERED NO\.", re.I),
    re.compile(r"^\s*MINISTRY OF LAW AND JUSTICE\s*$", re.I),
    re.compile(r"^\s*\(Legislative Department\)\s*$", re.I),
    re.compile(r"^\s*New Delhi,\s*the\s+", re.I),
    re.compile(r"^\s*NEW DELHI,\s*(MONDAY|TUESDAY|WEDNESDAY|THURSDAY|FRIDAY|SATURDAY|SUNDAY)", re.I),
    re.compile(r"^\s*UPLOADED BY THE MANAGER", re.I),
    re.compile(r"^\s*AND PUBLISHED BY THE CONTROLLER", re.I),
    re.compile(r"^\s*DIGITALLY SIGNED BY", re.I),
    re.compile(r"^\s*Date:\s*\d{4}\.", re.I),
    re.compile(r"^\s*MGIPMRND", re.I),
    re.compile(r"^\s*DR\.\s+G\.\s+NARAYANA\s+RAJU", re.I),
    re.compile(r"^\s*Secretary to the Govt\. of India", re.I),
]

# Known Romanised Hindi/Gazette masthead fragments in this PDF.
GAZETTE_HINDI_FRAGMENTS = (
    "lañ",
    "ubZ fnYyh",
    "izkf/kdkj ls izdkf'kr",
    "vlk/kkj.k",
    "jftLVªh",
    "bl Hkkx esa",
)


def _normalise_page(page: dict[str, Any]) -> dict[str, Any]:
    return {
        "page_number": int(page.get("page_number", 1)),
        "text": str(page.get("text", "") or "")
        .replace("\x00", "")
        .strip(),
    }


def _is_gazette_line(line: str) -> bool:
    value = line.strip()

    if not value:
        return True

    if re.fullmatch(r"\d{1,3}", value):
        return True

    if any(pattern.search(value) for pattern in GAZETTE_RE):
        return True

    lowered = value.lower()

    if any(fragment.lower() in lowered
           for fragment in GAZETTE_HINDI_FRAGMENTS):
        return True

    if value.startswith("Hkkx ") or value.startswith("No. 54]"):
        return True

    return False


def _clean_page(page: dict[str, Any]) -> list[dict[str, Any]]:
    """Remove identifiable publication material while retaining page numbers."""
    page = _normalise_page(page)
    lines = page["text"].splitlines()

    records = []

    for index, raw_line in enumerate(lines):
        line = raw_line.strip()

        if not line:
            continue

        # The page-one publication notice begins after the statutory text.
        # Stop filtering the remainder of that page from this marker onward.
        if re.match(r"^\s*MINISTRY OF LAW AND JUSTICE\s*$", line, re.I):
            break

        if _is_gazette_line(line):
            continue

        records.append({
            "text": line,
            "page_number": page["page_number"],
            "line_index": index,
        })

    return records


def _is_marginal_candidate(line: str) -> bool:
    """Identify short heading-like lines, not ordinary statutory sentences."""
    value = line.strip()

    if not value:
        return False

    if len(value) > 65:
        return False

    if re.search(r"[;:—]", value):
        return False

    if re.search(r"\b(shall|means|provided|where|whoever|government)\b",
                 value, re.I):
        return False

    words = value.split()

    if len(words) > 5:
        return False

    return True


def _extract_trailing_marginal_headings(
    records: list[dict[str, Any]],
) -> tuple[list[dict[str, Any]], list[str]]:
    """
    Separate a trailing block of short heading-like lines.

    This is deliberately conservative and is subject to PDF-level review.
    """
    if len(records) < 3:
        return records, []

    # Find the last sentence-like line.
    last_content_index = None

    for index in range(len(records) - 1, -1, -1):
        value = records[index]["text"].strip()

        if value.endswith((".", ";", ":", "—")):
            last_content_index = index
            break

    if last_content_index is None:
        return records, []

    tail = records[last_content_index + 1:]

    if not tail:
        return records, []

    if not all(_is_marginal_candidate(item["text"]) for item in tail):
        return records, []

    headings = [item["text"] for item in tail]

    return records[:last_content_index + 1], headings


def _split_spans(
    text: str,
    chunk_size: int,
    overlap: int,
) -> list[tuple[int, int]]:
    if chunk_size <= 0:
        raise ValueError("chunk_size must be greater than zero")

    if overlap < 0 or overlap >= chunk_size:
        raise ValueError(
            "overlap must be non-negative and smaller than chunk_size"
        )

    spans = []
    start = 0

    while start < len(text):
        end = min(start + chunk_size, len(text))

        if end < len(text):
            boundary = max(
                text.rfind(" ", start, end),
                text.rfind("\n", start, end),
            )

            if boundary > start:
                end = boundary

        while start < end and text[start].isspace():
            start += 1

        while end > start and text[end - 1].isspace():
            end -= 1

        if end > start:
            spans.append((start, end))

        if end >= len(text):
            break

        next_start = max(0, end - overlap)

        if next_start <= start:
            next_start = end

        start = next_start

    return spans




def _make_unique_chunk_id(
    document_name: str,
    section_id: str,
    page_start: int,
    page_end: int,
    ordinal: int,
    text: str,
) -> str:
    """Create a stable, collision-resistant ID for a legal text chunk."""
    identity = (
        f"{document_name}|{section_id}|{page_start}|"
        f"{page_end}|{ordinal}|{text}"
    )
    digest = hashlib.sha256(identity.encode("utf-8")).hexdigest()[:12]
    return (
        f"{document_name}_{section_id}_p{page_start}-"
        f"{page_end}_{ordinal}_{digest}"
    )

def _build_chunks(
    records: list[dict[str, Any]],
    document_name: str,
    chunk_size: int,
    overlap: int,
    section_number: str | None = None,
    section_title: str | None = None,
    chapter: str | None = None,
    marginal_headings: dict[int, list[str]] | None = None,
) -> list[dict[str, Any]]:

    if not records:
        return []

    parts = []
    line_spans = []
    offset = 0

    for record in records:
        value = record["text"]
        start = offset
        end = start + len(value)

        parts.append(value)

        subsection_match = SUBSECTION_RE.match(value)

        line_spans.append({
            "start": start,
            "end": end,
            "page": record["page_number"],
            "subsection": (
                subsection_match.group(1)
                if subsection_match else None
            ),
        })

        offset = end + 1

    full_text = "\n".join(parts)

    chunks = []

    for index, (start, end) in enumerate(
        _split_spans(full_text, chunk_size, overlap)
    ):
        chunk_text = full_text[start:end].strip()

        if not chunk_text:
            continue

        contributing = [
            item for item in line_spans
            if item["start"] < end and item["end"] > start
        ]

        pages = sorted({
            item["page"] for item in contributing
        })

        active_subsections = [
            item["subsection"]
            for item in line_spans
            if item["start"] <= start and item["subsection"]
        ]

        page_headings = {}

        for page in pages:
            headings = (marginal_headings or {}).get(page, [])

            if headings:
                page_headings[str(page)] = headings

        section_id = section_number or "preamble"

        chunks.append({
            "chunk_id": _make_unique_chunk_id(
                document_name=document_name,
                section_id=section_id,
                page_start=pages[0],
                page_end=pages[-1],
                ordinal=index + 1,
                text=chunk_text,
            ),
            "document_name": document_name,
            "page_number": pages[0],
            "page_start": pages[0],
            "page_end": pages[-1],
            "pages": pages,
            "chapter": chapter,
            "section_number": section_number,
            "section_title": section_title,
            "subsection": (
                active_subsections[-1]
                if active_subsections else None
            ),
            "marginal_headings": page_headings,
            "text": chunk_text,
        })

    return chunks


def _structure_aware_chunks(
    pages: list[dict[str, Any]],
    document_name: str,
    chunk_size: int,
    overlap: int,
) -> list[dict[str, Any]] | None:

    page_records = {}
    marginal_headings = {}

    for page in pages:
        normalised = _normalise_page(page)
        records = _clean_page(normalised)

        records, headings = _extract_trailing_marginal_headings(
            records
        )

        page_number = normalised["page_number"]
        page_records[page_number] = records

        if headings:
            marginal_headings[page_number] = headings

    all_records = []

    for page_number in sorted(page_records):
        all_records.extend(page_records[page_number])

    section_positions = [
        index for index, record in enumerate(all_records)
        if SECTION_RE.match(record["text"])
    ]

    chapter_count = sum(
        1 for record in all_records
        if CHAPTER_RE.match(record["text"])
    )

    if len(section_positions) < 10 or chapter_count == 0:
        return None

    groups = []
    preamble_records = []
    current_group = None
    current_chapter = None
    awaiting_chapter_title = False

    for record in all_records:
        value = record["text"]

        chapter_match = CHAPTER_RE.match(value)

        if chapter_match:
            if current_group is not None:
                groups.append(current_group)
                current_group = None

            current_chapter = chapter_match.group(1).upper()
            awaiting_chapter_title = True
            continue

        section_match = SECTION_RE.match(value)

        if section_match:
            if current_group is not None:
                groups.append(current_group)

            current_group = {
                "section_number": section_match.group(1),
                "section_title": section_match.group(2),
                "chapter": current_chapter,
                "records": [],
            }

            current_group["records"].append(record)
            awaiting_chapter_title = False
            continue

        # Chapter titles such as PRELIMINARY and MEDIATION are
        # structural headings, not part of the preamble.
        if awaiting_chapter_title:
            if (
                len(value) <= 100
                and value.upper() == value
                and re.search(r"[A-Z]", value)
            ):
                awaiting_chapter_title = False
                continue

            awaiting_chapter_title = False

        if current_group is None:
            # Only content before the first chapter/section belongs here.
            if not groups and current_chapter is None:
                preamble_records.append(record)
            continue

        current_group["records"].append(record)

    if current_group is not None:
        groups.append(current_group)

    section_numbers = [
        int(group["section_number"]) for group in groups
    ]

    if len(section_numbers) < 10 or len(set(section_numbers)) < 10:
        return None

    chunks = []

    if preamble_records:
        chunks.extend(
            _build_chunks(
                preamble_records,
                document_name,
                chunk_size,
                overlap,
                section_title="Act introduction",
                marginal_headings=marginal_headings,
            )
        )

    for group in groups:
        chunks.extend(
            _build_chunks(
                group["records"],
                document_name,
                chunk_size,
                overlap,
                section_number=group["section_number"],
                section_title=group["section_title"],
                chapter=group["chapter"],
                marginal_headings=marginal_headings,
            )
        )

    return chunks


def _generic_chunks(
    pages: list[dict[str, Any]],
    document_name: str,
    chunk_size: int,
    overlap: int,
) -> list[dict[str, Any]]:

    chunks = []

    for page in pages:
        normalised = _normalise_page(page)
        text = normalised["text"]

        if not text:
            continue

        for index, (start, end) in enumerate(
            _split_spans(text, chunk_size, overlap)
        ):
            chunk_text = text[start:end].strip()

            if not chunk_text:
                continue

            page_number = normalised["page_number"]

            chunks.append({
                "chunk_id": _make_unique_chunk_id(
                    document_name=document_name,
                    section_id="page",
                    page_start=page_number,
                    page_end=page_number,
                    ordinal=index + 1,
                    text=chunk_text,
                ),
                "document_name": document_name,
                "page_number": page_number,
                "page_start": page_number,
                "page_end": page_number,
                "pages": [page_number],
                "chapter": None,
                "section_number": None,
                "section_title": None,
                "subsection": None,
                "marginal_headings": {},
                "text": chunk_text,
            })

    return chunks


def create_chunks(
    pages: list[dict[str, Any]],
    document_name: str,
    chunk_size: int = 1000,
    overlap: int = 200,
) -> list[dict[str, Any]]:
    """Create page-aware chunks with legal structure metadata."""

    if not pages:
        return []

    if chunk_size <= 0:
        raise ValueError("chunk_size must be greater than zero")

    if overlap < 0 or overlap >= chunk_size:
        raise ValueError(
            "overlap must be non-negative and smaller than chunk_size"
        )

    structured = _structure_aware_chunks(
        pages,
        document_name,
        chunk_size,
        overlap,
    )

    if structured is not None:
        return structured

    return _generic_chunks(
        pages,
        document_name,
        chunk_size,
        overlap,
    )
