
import json
from pathlib import Path

import faiss
import numpy as np
from sentence_transformers import SentenceTransformer


PROJECT_ROOT = Path(__file__).resolve().parents[3]

VECTOR_DIR = PROJECT_ROOT / "data" / "vector_store"
INDEX_PATH = VECTOR_DIR / "consumer.index"
METADATA_PATH = VECTOR_DIR / "consumer_metadata.json"

MODEL_NAME = "sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2"


class VectorStore:
    def __init__(self):
        self.model = SentenceTransformer(MODEL_NAME)
        self.index = None
        self.metadata = []

    def create_index(self, chunks: list[dict]):
        if not chunks:
            raise ValueError("No chunks provided for indexing.")

        texts = [chunk["text"] for chunk in chunks]

        embeddings = self.model.encode(
            texts,
            convert_to_numpy=True,
            normalize_embeddings=True,
            show_progress_bar=True
        )

        embeddings = np.asarray(embeddings, dtype="float32")

        dimension = embeddings.shape[1]

        self.index = faiss.IndexFlatIP(dimension)
        self.index.add(embeddings)

        self.metadata = chunks

        VECTOR_DIR.mkdir(parents=True, exist_ok=True)

        faiss.write_index(self.index, str(INDEX_PATH))

        with open(METADATA_PATH, "w", encoding="utf-8") as file:
            json.dump(
                self.metadata,
                file,
                ensure_ascii=False,
                indent=4
            )

        return len(chunks)

    def load_index(self):
        if not INDEX_PATH.exists() or not METADATA_PATH.exists():
            raise FileNotFoundError(
                "Vector index or metadata file not found."
            )

        self.index = faiss.read_index(str(INDEX_PATH))

        with open(METADATA_PATH, "r", encoding="utf-8") as file:
            self.metadata = json.load(file)

        if self.index.ntotal != len(self.metadata):
            raise ValueError("Index and metadata counts do not match.")

        return self.index.ntotal

    def search(self, query: str, top_k: int = 5):
        if not query.strip():
            raise ValueError("Search query cannot be empty.")

        if self.index is None:
            raise RuntimeError("Load or create the index first.")

        query_embedding = self.model.encode(
            [query],
            convert_to_numpy=True,
            normalize_embeddings=True
        )

        query_embedding = np.asarray(
            query_embedding,
            dtype="float32"
        )

        top_k = min(top_k, self.index.ntotal)

        if top_k <= 0:
            return []

        scores, indices = self.index.search(query_embedding, top_k)

        results = []

        for score, index_position in zip(scores[0], indices[0]):
            if index_position < 0:
                continue

            result = self.metadata[int(index_position)].copy()
            result["similarity_score"] = float(score)
            results.append(result)

        return results

    @staticmethod
    def is_index_available() -> bool:
        """
        Return True if both the FAISS index file and its metadata JSON
        exist on disk, without attempting to load them.

        Use this at startup and in route handlers to decide whether RAG
        retrieval is possible before calling load_index() or search().
        """
        return INDEX_PATH.exists() and METADATA_PATH.exists()
