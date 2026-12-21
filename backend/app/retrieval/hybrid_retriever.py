import re

import numpy as np

from backend.app.ingestion.source_register import (
    is_source_approved,
    load_sources,
)


SECTION_PATTERN = re.compile(
    r"\b(?:sections?|secs?\.?)\s+"
    r"(\d{1,3}(?:(?:\s*,\s*(?:and\s*)?|\s+(?:and|&)\s+)"
    r"(?:(?:sections?|secs?\.?)\s*)?\d{1,3})*)",
    re.IGNORECASE,
)


def extract_section_references(query: str) -> list[str]:
    """Extract explicitly referenced section numbers from a query."""

    found = []

    for match in SECTION_PATTERN.finditer(query):
        found.extend(re.findall(r"\d{1,3}", match.group(1)))

    return list(dict.fromkeys(found))


def _normalise(value: str) -> str:
    return re.sub(r"[^a-z0-9]+", " ", value.lower()).strip()


def _explicit_source_ids(query: str) -> set[str] | None:
    """
    Identify explicitly named registered sources.

    The original Consumer Protection Act and its corrigendum
    are treated as separate sources.
    """

    try:
        sources = load_sources().get("sources", [])
    except Exception:
        return None

    normalised_query = _normalise(query)
    matched = set()

    mentions_act = (
        "consumer protection act" in normalised_query
        or "cpa 2019" in normalised_query
    )
    mentions_corrigendum = any(
        term in normalised_query
        for term in ("corrigendum", "erratum", "correction")
    )

    if mentions_act:
        if mentions_corrigendum:
            matched.add("consumer_protection_act_2019_corrigendum_2020")
        else:
            matched.add("consumer_protection_act_2019")

    # Match other sources only by their explicit registered title
    # or source ID. Do not infer them from a related Act title.
    for source in sources:
        source_id = source.get("source_id")

        if not source_id or source_id in {
            "consumer_protection_act_2019",
            "consumer_protection_act_2019_corrigendum_2020",
        }:
            continue

        candidates = [
            source.get("title", ""),
            source_id.replace("_", " "),
        ]

        for candidate in candidates:
            phrase = _normalise(candidate)

            if phrase and phrase in normalised_query:
                matched.add(source_id)
                break

    return matched or None


def _chunk_identity(chunk: dict) -> tuple:
    """Build a stable identity for deduplicating retrieved chunks."""

    chunk_id = chunk.get("chunk_id")

    if chunk_id is not None:
        return ("chunk_id", str(chunk_id))

    return (
        chunk.get("source_id") or chunk.get("document_name"),
        chunk.get("section_number"),
        chunk.get("page_start"),
        chunk.get("page_number"),
        chunk.get("text", ""),
    )


def _fair_section_order(
    candidates_by_section: dict[str, list[dict]],
    sections: list[str],
) -> list[dict]:
    """Round-robin section candidates so one section cannot crowd out others."""

    ordered = []
    positions = {section: 0 for section in sections}

    while True:
        added = False

        for section in sections:
            candidates = candidates_by_section.get(section, [])
            position = positions[section]

            if position < len(candidates):
                ordered.append(candidates[position])
                positions[section] += 1
                added = True

        if not added:
            break

    return ordered


def hybrid_search(
    vector_store,
    query: str,
    top_k: int = 5,
    min_similarity_score: float = 0.35,
) -> list[dict]:
    """
    Combine explicit section retrieval with semantic FAISS retrieval.

    Exact candidates receive genuine cosine-similarity scores from
    the stored normalised FAISS embeddings.

    The assistant route remains responsible for its existing
    similarity threshold, final approval filter and citations.
    """

    if not query or not query.strip():
        raise ValueError("Search query cannot be empty.")

    if top_k <= 0:
        raise ValueError("top_k must be greater than zero.")

    if not -1.0 <= min_similarity_score <= 1.0:
        raise ValueError("min_similarity_score must be between -1 and 1.")

    sections = extract_section_references(query)

    if not sections:
        return vector_store.search(query, top_k=top_k)

    index = vector_store.index
    metadata = vector_store.metadata

    if index is None:
        raise RuntimeError("Load or create the index first.")

    if not metadata:
        return []

    if index.ntotal != len(metadata):
        raise ValueError("Index and metadata counts do not match.")

    source_scope = _explicit_source_ids(query)

    # Retrieve semantic candidates as a fallback and supplement.
    # When a source is explicitly named, search a wider candidate set
    # before restricting results to that source.
    if source_scope:
        semantic_k = min(index.ntotal, max(top_k * 10, 50))
    else:
        semantic_k = min(index.ntotal, top_k)

    semantic_results = vector_store.search(
        query,
        top_k=semantic_k,
    )

    if source_scope:
        semantic_results = [
            chunk
            for chunk in semantic_results
            if (
                chunk.get("source_id") or chunk.get("document_name")
            ) in source_scope
        ]

    semantic_results = semantic_results[:top_k]

    # Exact-section retrieval requires a real source approval.
    approval_cache = {}
    candidates_by_section = {section: [] for section in sections}

    try:
        query_embedding = vector_store.model.encode(
            [query],
            convert_to_numpy=True,
            normalize_embeddings=True,
        )

        query_embedding = np.asarray(
            query_embedding,
            dtype="float32",
        )[0]

        for position, chunk in enumerate(metadata):
            section_number = str(chunk.get("section_number", ""))

            if section_number not in candidates_by_section:
                continue

            source_id = (
                chunk.get("source_id")
                or chunk.get("document_name")
            )

            if not source_id:
                continue

            if source_scope and source_id not in source_scope:
                continue

            if source_id not in approval_cache:
                try:
                    approval_cache[source_id] = is_source_approved(
                        source_id
                    )
                except Exception:
                    approval_cache[source_id] = False

            if not approval_cache[source_id]:
                continue

            stored_embedding = np.asarray(
                index.reconstruct(position),
                dtype="float32",
            )

            similarity_score = float(
                np.dot(query_embedding, stored_embedding)
            )

            if similarity_score < min_similarity_score:
                continue

            result = chunk.copy()
            result["similarity_score"] = similarity_score

            candidates_by_section[section_number].append(result)

        for section in sections:
            candidates_by_section[section].sort(
                key=lambda item: item["similarity_score"],
                reverse=True,
            )

    except Exception:
        # If exact retrieval cannot be calculated safely,
        # retain ordinary semantic retrieval.
        return semantic_results

    exact_results = _fair_section_order(
        candidates_by_section,
        sections,
    )

    # Exact matches are prioritised, then semantic results supplement
    # them. Duplicate chunks are included only once.
    combined = []
    seen = set()

    for chunk in exact_results + semantic_results:
        identity = _chunk_identity(chunk)

        if identity in seen:
            continue

        seen.add(identity)
        combined.append(chunk)

        if len(combined) >= top_k:
            break

    return combined
