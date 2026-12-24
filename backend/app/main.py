from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from backend.app.routes.assistant import router as assistant_router
from backend.app.routes.assess import router as assess_router
from backend.app.database.vector_store import VectorStore


# ══════════════════════════════════════════════════════════════════════
# LIFESPAN — load VectorStore at startup, clean up on shutdown
# ══════════════════════════════════════════════════════════════════════

@asynccontextmanager
async def lifespan(app: FastAPI):
    """
    Attempts to load the FAISS index once at startup.

    If the index files do not exist yet (the common case before any
    document has been approved and ingested), the application starts
    normally and app.state.vector_store is set to None.  All chat
    requests will return an abstention answer until an index is built.

    If the index exists, it is loaded into memory and held for the
    lifetime of the process.  No index-loading happens per request.
    """
    if VectorStore.is_index_available():
        try:
            store = VectorStore()
            count = store.load_index()
            app.state.vector_store = store
            print(f"[Neethi Mitra] FAISS index loaded: {count} chunks ready.")
        except Exception as exc:
            # Index files exist but are corrupt or mismatched.
            # Start without RAG rather than crashing.
            print(f"[Neethi Mitra] WARNING: index load failed — {exc}")
            print("[Neethi Mitra] Starting without RAG (index may be corrupt).")
            app.state.vector_store = None
    else:
        app.state.vector_store = None
        print(
            "[Neethi Mitra] No FAISS index found. "
            "Running without RAG. "
            "Approve a source and run the ingest pipeline to enable retrieval."
        )

    yield  # application runs here

    # Shutdown — nothing explicit needed; GC handles FAISS memory.
    print("[Neethi Mitra] Shutting down.")


# ══════════════════════════════════════════════════════════════════════
# APPLICATION
# ══════════════════════════════════════════════════════════════════════

app = FastAPI(
    title="Neethi Mitra API",
    description="AI-powered consumer-rights information platform",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(assistant_router)
app.include_router(assess_router)


@app.get("/")
def home():
    return {
        "project": "Neethi Mitra",
        "message": "Welcome to Neethi Mitra API",
        "status": "running"
    }


@app.get("/api/health")
def health_check():
    return {
        "status": "healthy",
        "service": "Neethi Mitra Backend"
    }
