"""
conftest.py – stub heavy external dependencies before any project module imports.

This allows the test suite to run in environments that do not have:
  - google-generativeai / google-genai installed
  - A GEMINI_API_KEY set in the environment
  - FAISS or sentence-transformers installed
  - A built vector index on disk

All Gemini calls are replaced by configurable async fakes.
All FAISS / VectorStore calls are replaced by in-memory stubs.
"""

import sys
import types
import os
import asyncio
from unittest.mock import AsyncMock, MagicMock, patch

# ══════════════════════════════════════════════════════════════════════
# 1. STUB google.genai  (must happen before any project import)
# ══════════════════════════════════════════════════════════════════════

# Build fake module hierarchy
_google_pkg = types.ModuleType("google")
_genai_mod = types.ModuleType("google.genai")

# Fake client that returns a configurable text response
class _FakeResponse:
    def __init__(self, text: str = "{}"):
        self.text = text

class _FakeModels:
    def __init__(self):
        self._response_text = "{}"

    async def generate_content(self, model, contents, config=None):
        return _FakeResponse(self._response_text)

class _FakeAio:
    def __init__(self, models):
        self.models = models

class _FakeClient:
    def __init__(self, api_key=None):
        self._models = _FakeModels()
        self.aio = _FakeAio(self._models)

    def set_response(self, text: str):
        self._models._response_text = text

_genai_mod.Client = _FakeClient
_google_pkg.genai = _genai_mod

sys.modules["google"] = _google_pkg
sys.modules["google.genai"] = _genai_mod

# ── Provide a fake GEMINI_API_KEY so gemini_service.py doesn't raise ──
os.environ.setdefault("GEMINI_API_KEY", "test-key-not-real")

# ══════════════════════════════════════════════════════════════════════
# 2. STUB dotenv
# ══════════════════════════════════════════════════════════════════════

_dotenv = types.ModuleType("dotenv")
_dotenv.load_dotenv = lambda *a, **kw: None
sys.modules["dotenv"] = _dotenv

# ══════════════════════════════════════════════════════════════════════
# 3. STUB faiss  (required by vector_store.py)
# ══════════════════════════════════════════════════════════════════════

_faiss = types.ModuleType("faiss")

class _FakeIndex:
    def __init__(self):
        self.ntotal = 0
    def add(self, embeddings): pass
    def search(self, q, k):
        import numpy as np
        return np.array([[]], dtype="float32"), np.array([[-1]], dtype="int64")
    def reconstruct(self, i):
        import numpy as np
        return np.zeros(128, dtype="float32")

_faiss.IndexFlatIP = lambda dim: _FakeIndex()
_faiss.read_index = lambda path: _FakeIndex()
_faiss.write_index = lambda idx, path: None
sys.modules["faiss"] = _faiss

# ══════════════════════════════════════════════════════════════════════
# 4. STUB sentence_transformers
# ══════════════════════════════════════════════════════════════════════

_st = types.ModuleType("sentence_transformers")

class _FakeSentenceTransformer:
    def __init__(self, model_name=None):
        pass
    def encode(self, texts, convert_to_numpy=True, normalize_embeddings=True, show_progress_bar=False):
        import numpy as np
        n = len(texts) if isinstance(texts, list) else 1
        return np.zeros((n, 128), dtype="float32")

_st.SentenceTransformer = _FakeSentenceTransformer
sys.modules["sentence_transformers"] = _st

# ══════════════════════════════════════════════════════════════════════
# 5. STUB numpy  (only needed if not installed)
# ══════════════════════════════════════════════════════════════════════
try:
    import numpy  # noqa: F401
except ImportError:
    _np = types.ModuleType("numpy")
    _np.zeros = lambda shape, dtype=None: []
    _np.array = lambda x, dtype=None: x
    _np.asarray = lambda x, dtype=None: x
    _np.dot = lambda a, b: 0.0
    sys.modules["numpy"] = _np

# ══════════════════════════════════════════════════════════════════════
# HELPERS FOR TESTS
# ══════════════════════════════════════════════════════════════════════

def get_fake_gemini_client():
    """Return the shared _FakeClient instance used by gemini_service."""
    from backend.app.services import gemini_service
    return gemini_service.client


def set_gemini_response(json_text: str):
    """Configure what the fake Gemini returns for the next call(s)."""
    get_fake_gemini_client().set_response(json_text)
