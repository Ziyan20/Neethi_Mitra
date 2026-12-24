"""
Module 1 regression tests.

Verifies that the existing assistant route and hybrid retrieval interfaces
are unaffected by the Module 2 additions.

Tests:
 1. POST /api/assistant/chat – returns 200 with correct schema when index unavailable
 2. POST /api/assistant/chat – validation rejects short messages
 3. ChatRequest schema – language field validation
 4. ChatResponse schema – all required fields present
 5. hybrid_search raises on empty query
 6. hybrid_search raises on invalid top_k
 7. VectorStore.is_index_available returns False when no files
 8. main.py includes both assistant and assess routers
 9. /api/health endpoint still responds
10. CORS origins still configured correctly
"""

import pytest
from unittest.mock import patch, MagicMock


# ══════════════════════════════════════════════════════════════════════
# 1. POST /api/assistant/chat – returns abstention when no index
# ══════════════════════════════════════════════════════════════════════

def test_chat_abstention_when_no_index():
    from fastapi.testclient import TestClient
    from backend.app.main import app

    client = TestClient(app)
    # app.state.vector_store will be None in test env (no index built)
    resp = client.post(
        "/api/assistant/chat",
        json={"message": "What are my rights as a consumer?", "language": "en"},
    )
    assert resp.status_code == 200
    data = resp.json()
    assert "answer" in data
    assert "language" in data
    assert "status" in data
    assert data["retrieval_status"] == "unavailable"
    assert data["status"] == "success"
    assert isinstance(data["sources"], list)


# ══════════════════════════════════════════════════════════════════════
# 2. Validation rejects messages that are too short
# ══════════════════════════════════════════════════════════════════════

def test_chat_rejects_short_message():
    from fastapi.testclient import TestClient
    from backend.app.main import app

    client = TestClient(app)
    resp = client.post(
        "/api/assistant/chat",
        json={"message": "hi", "language": "en"},
    )
    assert resp.status_code == 422, f"Expected 422, got {resp.status_code}"


# ══════════════════════════════════════════════════════════════════════
# 3. ChatRequest schema – invalid language is accepted (defaults handled
#    in route logic, not schema-level for Module 1)
# ══════════════════════════════════════════════════════════════════════

def test_chat_request_schema_language_defaults():
    from backend.app.routes.assistant import ChatRequest
    req = ChatRequest(message="What is a consumer complaint?")
    assert req.language == "en"


# ══════════════════════════════════════════════════════════════════════
# 4. ChatResponse schema has all required fields
# ══════════════════════════════════════════════════════════════════════

def test_chat_response_schema_fields():
    from backend.app.routes.assistant import ChatResponse
    resp = ChatResponse(
        answer="Test answer",
        language="en",
        status="success",
        retrieval_status="unavailable",
    )
    assert resp.sources == []
    assert resp.retrieval_status == "unavailable"


# ══════════════════════════════════════════════════════════════════════
# 5. hybrid_search raises ValueError on empty query
# ══════════════════════════════════════════════════════════════════════

def test_hybrid_search_raises_on_empty_query():
    from backend.app.retrieval.hybrid_retriever import hybrid_search
    fake_vs = MagicMock()
    fake_vs.search.return_value = []

    with pytest.raises(ValueError, match="empty"):
        hybrid_search(vector_store=fake_vs, query="   ", top_k=5)


# ══════════════════════════════════════════════════════════════════════
# 6. hybrid_search raises ValueError on invalid top_k
# ══════════════════════════════════════════════════════════════════════

def test_hybrid_search_raises_on_zero_top_k():
    from backend.app.retrieval.hybrid_retriever import hybrid_search
    fake_vs = MagicMock()

    with pytest.raises(ValueError, match="top_k"):
        hybrid_search(vector_store=fake_vs, query="consumer rights", top_k=0)


# ══════════════════════════════════════════════════════════════════════
# 7. VectorStore.is_index_available returns False when no index on disk
# ══════════════════════════════════════════════════════════════════════

def test_vector_store_is_index_available_false(tmp_path, monkeypatch):
    import backend.app.database.vector_store as vs_module
    monkeypatch.setattr(vs_module, "INDEX_PATH", tmp_path / "nonexistent.index")
    monkeypatch.setattr(vs_module, "METADATA_PATH", tmp_path / "nonexistent.json")
    assert vs_module.VectorStore.is_index_available() is False


# ══════════════════════════════════════════════════════════════════════
# 8. Both routers registered in main app
# ══════════════════════════════════════════════════════════════════════

def test_both_routers_registered():
    """
    Verify both routers are mounted by hitting the OpenAPI schema
    and checking that both route prefixes appear.
    """
    from fastapi.testclient import TestClient
    from backend.app.main import app

    client = TestClient(app)
    resp = client.get("/openapi.json")
    assert resp.status_code == 200
    paths = resp.json().get("paths", {})

    assert any("/api/assistant/chat" in p for p in paths), (
        f"Module 1 /api/assistant/chat not in OpenAPI paths: {list(paths.keys())}"
    )
    assert any("/api/assess" in p for p in paths), (
        f"Module 2 /api/assess not in OpenAPI paths: {list(paths.keys())}"
    )


# ══════════════════════════════════════════════════════════════════════
# 9. /api/health endpoint responds
# ══════════════════════════════════════════════════════════════════════

def test_health_endpoint():
    from fastapi.testclient import TestClient
    from backend.app.main import app

    client = TestClient(app)
    resp = client.get("/api/health")
    assert resp.status_code == 200
    data = resp.json()
    assert data["status"] == "healthy"


# ══════════════════════════════════════════════════════════════════════
# 10. CORS middleware configured for localhost:3000
# ══════════════════════════════════════════════════════════════════════

def test_cors_configured():
    from backend.app.main import app
    from starlette.middleware.cors import CORSMiddleware

    cors_found = False
    for middleware in app.user_middleware:
        if middleware.cls is CORSMiddleware:
            cors_found = True
            origins = middleware.kwargs.get("allow_origins", [])
            assert "http://localhost:3000" in origins, (
                "localhost:3000 missing from CORS origins"
            )
            break

    assert cors_found, "CORSMiddleware not found in app middleware"
