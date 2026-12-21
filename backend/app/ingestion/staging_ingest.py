# -*- coding: utf-8 -*-
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[3]
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))
import json
import hashlib
import traceback
from pathlib import Path
from datetime import datetime
from collections import Counter

import faiss
import numpy as np
from sentence_transformers import SentenceTransformer

from backend.app.ingestion.pdf_loader import extract_pdf_text
from backend.app.ingestion.chunker import create_chunks
from backend.app.ingestion.source_register import load_sources


ROOT = Path.cwd()
RAW = ROOT / "data" / "raw_pdfs"
STAGING = ROOT / "data" / "vector_store" / "staging"

INDEX_PATH = STAGING / "consumer_staging.index"
METADATA_PATH = STAGING / "consumer_staging_metadata.json"
REPORT_PATH = STAGING / "STAGING_BUILD_REPORT.json"

MODEL_NAME = "sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2"


def build():
    STAGING.mkdir(parents=True, exist_ok=True)

    register = load_sources()
    sources = register["sources"]

    all_chunks = []
    report = []

    print("=" * 70)
    print("NEETHI MITRA — ISOLATED STAGING CORPUS BUILD")
    print("=" * 70)
    print("Registered sources:", len(sources))
    print("Production index will NOT be modified.")
    print("Approval flags will NOT be modified.")

    for source in sources:
        sid = source.get("source_id", "unknown")
        filename = source.get("file_name")
        expected_hash = source.get("sha256")

        item = {
            "source_id": sid,
            "file_name": filename,
            "approval_status": source.get("review_status", "pending"),
            "approved_for_indexing": source.get(
                "approved_for_indexing", False
            ),
            "status": "pending",
            "chunks": 0,
        }

        try:
            if not filename or not expected_hash:
                raise ValueError("Missing filename or SHA-256 metadata")

            pdf = (RAW / filename).resolve()

            if pdf.parent != RAW.resolve():
                raise ValueError("PDF path outside raw PDF directory")

            if not pdf.is_file():
                raise FileNotFoundError(f"PDF not found: {filename}")

            actual_hash = hashlib.sha256(pdf.read_bytes()).hexdigest()

            if actual_hash.lower() != expected_hash.lower():
                raise ValueError("SHA-256 mismatch")

            pages = extract_pdf_text(str(pdf))

            if not pages:
                raise ValueError("No extractable pages")

            chunks = create_chunks(
                pages=pages,
                document_name=sid
            )

            if not chunks:
                raise ValueError("No text chunks generated")

            for chunk in chunks:
                chunk["source_id"] = sid
                chunk["staging_only"] = True

            all_chunks.extend(chunks)

            item.update({
                "status": "included",
                "pages_extracted": len(pages),
                "chunks": len(chunks),
                "sha256_verified": True,
            })

        except Exception as exc:
            item.update({
                "status": "excluded",
                "reason": f"{type(exc).__name__}: {exc}",
            })

        report.append(item)
        print(
            f"{item['status'].upper():8} | {sid} | "
            f"chunks={item['chunks']} | "
            f"{item.get('reason', 'integrity verified')}"
        )

    if not all_chunks:
        raise RuntimeError(
            "No usable documents. Staging index was not created."
        )

    ids = [c.get("chunk_id") for c in all_chunks]

    if any(not isinstance(x, str) or not x.strip() for x in ids):
        raise ValueError("Missing chunk IDs in staging corpus")

    duplicates = [
        key for key, count in Counter(ids).items() if count > 1
    ]

    if duplicates:
        raise ValueError(
            f"Duplicate chunk IDs: {duplicates[:10]}"
        )

    print("\nEmbedding", len(all_chunks), "chunks...")

    model = SentenceTransformer(MODEL_NAME)

    texts = [chunk["text"] for chunk in all_chunks]

    embeddings = model.encode(
        texts,
        convert_to_numpy=True,
        normalize_embeddings=True,
        show_progress_bar=True,
    )

    embeddings = np.asarray(embeddings, dtype="float32")

    index = faiss.IndexFlatIP(embeddings.shape[1])
    index.add(embeddings)

    # These paths are exclusively inside the staging directory.
    faiss.write_index(index, str(INDEX_PATH))

    with METADATA_PATH.open("w", encoding="utf-8") as f:
        json.dump(all_chunks, f, ensure_ascii=False, indent=2)

    summary = {
        "generated_at": datetime.now().isoformat(),
        "purpose": "Isolated technical staging; not approved legal corpus",
        "registered_sources": len(sources),
        "included_sources": sum(
            x["status"] == "included" for x in report
        ),
        "excluded_sources": sum(
            x["status"] == "excluded" for x in report
        ),
        "total_chunks": len(all_chunks),
        "unique_chunk_ids": len(set(ids)),
        "production_index_modified": False,
        "source_register_modified": False,
        "sources": report,
    }

    REPORT_PATH.write_text(
        json.dumps(summary, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )

    # Reload both artifacts and verify their dimensions/counts.
    loaded = faiss.read_index(str(INDEX_PATH))
    metadata = json.loads(METADATA_PATH.read_text(encoding="utf-8"))

    if loaded.ntotal != len(metadata):
        raise RuntimeError("Staging index/metadata count mismatch")

    if loaded.ntotal != len(all_chunks):
        raise RuntimeError("Staging index reload verification failed")

    print("\n" + "=" * 70)
    print("STAGING BUILD SUMMARY")
    print("=" * 70)
    print("Included sources :", summary["included_sources"])
    print("Excluded sources :", summary["excluded_sources"])
    print("Total chunks     :", loaded.ntotal)
    print("Unique IDs       :", len(set(ids)))
    print("FAISS dimension  :", loaded.d)
    print("Index            :", INDEX_PATH)
    print("Metadata         :", METADATA_PATH)
    print("Report           :", REPORT_PATH)

    # Actual semantic retrieval smoke test on the isolated index.
    query = "What can a consumer do if a seller refuses a refund?"
    query_vector = model.encode(
        [query],
        convert_to_numpy=True,
        normalize_embeddings=True,
    )
    query_vector = np.asarray(query_vector, dtype="float32")

    scores, positions = loaded.search(
        query_vector, min(5, loaded.ntotal)
    )

    print("\nSTAGING RETRIEVAL SMOKE TEST")
    print("Query:", query)

    for score, position in zip(scores[0], positions[0]):
        if position < 0:
            continue

        chunk = metadata[int(position)]
        print(
            f"Score={float(score):.4f} | "
            f"Source={chunk.get('source_id')} | "
            f"Page={chunk.get('page_number')} | "
            f"Section={chunk.get('section_number')}"
        )
        print(chunk.get("text", "")[:220].replace("\n", " "))
        print("-" * 50)

    print("\nPRODUCTION INDEX MODIFIED: NO")
    print("SOURCE APPROVALS MODIFIED: NO")
    print("STAGING BUILD: SUCCESS")


if __name__ == "__main__":
    build()
