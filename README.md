# Neethi Mitra
## AI-Powered Consumer Rights Information and Assistance Platform

Neethi Mitra is an AI-powered web application that helps consumers understand their rights, assess consumer problems, and access relevant procedural guidance under the Indian consumer protection framework.

The platform combines Google Gemini, semantic search, FAISS vector retrieval, and source-grounded generation to make consumer-rights information accessible in English and Malayalam.

**Domain:** Artificial Intelligence · Legal Technology · NLP  
**Jurisdiction:** India  
**Languages:** English and Malayalam  
**Repository:** https://github.com/Ziyan20/Neethi_Mitra

---

## Implementation Status

| Module | Status |
|---|---|
| **Module 1 – Legal Knowledge Base** | ✅ Complete and tested |
| **Module 2 – Situation Assessment Engine** | ✅ Complete and tested |
| Module 3 – Action and Guidance Engine | Planned |
| Module 4 – Document Simplifier | Planned |

---

## 1. Problem Statement

Consumers often struggle to understand their legal rights, identify appropriate complaint procedures, and interpret legal documents. Legal information is scattered across statutes, rules, notifications, and procedural resources.

Neethi Mitra addresses this through an integrated AI-powered platform that provides structured, source-grounded consumer-rights information.

---

## 2. Technology Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 15, React 19, TypeScript |
| Backend | Python 3.13, FastAPI, Pydantic v2, Uvicorn |
| AI | Google Gemini (`gemini-2.0-flash-lite`) |
| Embeddings | `sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2` |
| Vector search | FAISS (`IndexFlatIP`) |
| PDF processing | PyMuPDF |
| Session storage | JSON on disk (`data/sessions/`) |

---

## 3. Repository Structure

```
Neethi_Mitra/
├── backend/
│   └── app/
│       ├── assessment/          # Module 2 – Situation Assessment Engine
│       │   ├── schemas.py       # Pydantic models
│       │   ├── fact_slots.py    # Per-category fact slot definitions
│       │   ├── classifier.py    # Gemini-based complaint classifier & fact extractor
│       │   ├── session_manager.py  # JSON session persistence
│       │   ├── clarification_engine.py  # Question generation, 3-turn limit
│       │   └── assessment_service.py   # Orchestration + Module 1 integration
│       ├── database/
│       │   └── vector_store.py  # FAISS vector store
│       ├── ingestion/           # PDF extraction, chunking, source register
│       ├── retrieval/
│       │   └── hybrid_retriever.py   # Hybrid BM25 + semantic search
│       ├── routes/
│       │   ├── assistant.py     # Module 1 chat endpoint
│       │   └── assess.py        # Module 2 assessment endpoints
│       ├── services/
│       │   └── gemini_service.py
│       └── main.py
├── frontend/
│   └── src/
│       ├── app/
│       │   ├── page.tsx         # Homepage
│       │   ├── assistant/       # Module 1 chat page
│       │   └── assess/          # Module 2 assessment page
│       ├── components/
│       │   ├── chat/            # ChatInput, ChatMessage, TypingIndicator
│       │   ├── layout/          # Navbar, Container, SectionLayout
│       │   └── ui/              # Badge, Button, Card
│       └── lib/
│           └── api.ts           # API client (Module 1 + Module 2)
├── tests/
│   ├── conftest.py              # Gemini / FAISS / dotenv stubs
│   ├── test_module2.py          # 19 Module 2 tests
│   └── test_module1_regression.py  # 10 Module 1 regression tests
├── data/
│   ├── raw_pdfs/                # Legal source PDFs (gitignored)
│   ├── source_register/         # sources.json, review records
│   ├── vector_store/            # FAISS index (gitignored)
│   └── sessions/                # Runtime session files (gitignored)
└── evaluation/
    └── consumer_test_scenarios.json
```

---

## 4. Module 1 – Legal Knowledge Base

### Overview
Module 1 collects, processes, and indexes legal documents, then retrieves relevant passages to answer consumer-rights queries.

### Processing Pipeline

```
Official Legal PDFs
       │
       ▼
  PDF Extraction (PyMuPDF)
       │
       ▼
  Structure-Aware Chunking
  (sections, subsections, provisions)
       │
       ▼
  Source Register Approval Check
       │
       ▼
  Sentence-Transformer Embeddings
       │
       ▼
  FAISS IndexFlatIP (dim 384)
       │
       ▼
  Hybrid Retrieval (semantic + keyword)
       │
       ▼
  Gemini RAG Response + Citations
```

### API Endpoint

```
POST /api/assistant/chat
```

**Request**
```json
{
  "message": "What are my rights if a product is defective?",
  "language": "en"
}
```

**Response** (when no approved index is available)
```json
{
  "answer": "No relevant passages were found in the available legal documents...",
  "language": "en",
  "status": "success",
  "retrieval_status": "unavailable",
  "sources": []
}
```

**Response** (when approved index is available — `retrieval_status: "retrieved"`)
```json
{
  "answer": "Under Section 2(10) of the Consumer Protection Act, 2019...",
  "language": "en",
  "status": "success",
  "retrieval_status": "retrieved",
  "sources": [
    {
      "document_title": "Consumer Protection Act, 2019",
      "chunk_excerpt": "...",
      "similarity_score": 0.82,
      "page_number": 5
    }
  ]
}
```

### Source Approval Requirement
No source has been approved for the production index. All queries currently return a safe abstention response (`retrieval_status: "unavailable"`). A supervisor must review and approve sources in `data/source_register/sources.json` before the ingestion pipeline can build a production FAISS index.

---

## 5. Module 2 – Situation Assessment Engine

### Overview
Module 2 identifies the consumer's complaint category, extracts facts from their description, asks targeted clarification questions (maximum three turns), and produces a structured assessment. It then passes a clarified query to Module 1 for source-grounded legal information.

### Objectives
- Classify complaints under the Consumer Protection Act, 2019.
- Extract only facts explicitly stated by the user — never invent or assume.
- Track each fact as `confirmed`, `uncertain`, or `missing`.
- Ask no more than three rounds of clarification.
- Preserve facts and answers across all turns.
- Accept user corrections at any point.
- Generate a structured situation assessment and clarified retrieval query.
- Pass the query to Module 1 and preserve its citations.
- Handle out-of-scope complaints gracefully.

### Supported Complaint Categories

| Category | Consumer Protection Act, 2019 Basis |
|---|---|
| `defective_goods` | Section 2(10) — defect in goods |
| `deficiency_in_service` | Section 2(11) — deficiency in service |
| `unfair_trade_practice` | Section 2(47) — unfair trade practices |
| `misleading_advertisement` | Section 2(28) — misleading advertisements |
| `e_commerce` | E-Commerce Rules, 2020 |
| `out_of_scope` | Outside consumer-law jurisdiction |

### Fact Slots
Each complaint category has a defined set of required and optional fact slots. For example, `defective_goods` requires:

| Slot | Required |
|---|---|
| `product_service_description` | Yes |
| `purchase_date` | Yes |
| `seller_identity` | Yes |
| `defect_description` | Yes |
| `proof_of_purchase` | No |
| `amount_paid` | No |
| `complaint_raised_to_seller` | No |
| `replacement_refund_requested` | No |

Slots for all five in-scope categories are defined in `backend/app/assessment/fact_slots.py`.

### Assessment Workflow

```
User submits complaint text
           │
           ▼
  Classify complaint category
  (Gemini + structured JSON prompt)
           │
    ┌──────┴──────┐
    │ out_of_scope│
    └──────┬──────┘
           │ in-scope
           ▼
  Initialise fact slots for category
           │
           ▼
  Extract explicit facts from complaint text
  (confirmed / uncertain / missing)
           │
           ▼
  All required slots filled?
  Turns exhausted (≥ 3)?
           │
     NO    │    YES
     ▼     │     ▼
  Generate ──────────► Generate situation summary
  questions             + clarified query
  (≤ 3 per turn)               │
           │                   ▼
           │         Call Module 1 hybrid_search()
           │         + generate_rag_response()
  User answers               │
     │                       ▼
     ▼              Return AssessmentResult
  Update fact slots   (category, facts, summary,
  (turn 1 → 2 → 3)    legal info, citations)
```

### Clarification Rules
- Maximum **3 turns** enforced server-side regardless of frontend state.
- Maximum **3 questions per turn**.
- Already-answered slots are never re-asked.
- User corrections (e.g. "actually it was 20 March") are detected and applied.
- After turn 3, assessment proceeds with available facts; missing facts are clearly flagged.

### Session Management
- Each session is identified by a UUID (`session_id`) and protected by a separate `owner_token`.
- Sessions are persisted as JSON files in `data/sessions/` (gitignored).
- Sessions expire after 24 hours; expiry is enforced on load.
- Owner validation uses `hmac.compare_digest` to prevent timing attacks.
- Cross-session data leakage is prevented — a valid `session_id` with a wrong `owner_token` returns HTTP 403.
- Invalid or expired session IDs return HTTP 404.

### Safety Measures
- All Gemini prompts prepend an injection disclaimer treating user text as untrusted data.
- Malformed or unexpected Gemini responses fall back safely (never raise, never invent facts).
- Out-of-scope complaints skip clarification entirely and return a safe explanatory message.
- The three-turn limit is validated on the backend (`assessment_service.py`), not just the frontend.
- Facts are never marked `confirmed` unless the user explicitly stated them.

### Module 1 Integration
`assessment_service._run_module1_retrieval()` calls the **exact same** Module 1 interfaces used by the assistant route:

| Interface | Source |
|---|---|
| `hybrid_search()` | `backend.app.retrieval.hybrid_retriever` |
| `generate_rag_response()` | `backend.app.services.gemini_service` |
| `is_source_approved()` | `backend.app.ingestion.source_register` |
| `get_source_metadata()` | `backend.app.ingestion.source_register` |

The same `RAG_SCORE_THRESHOLD = 0.35` and `RAG_TOP_K = 5` values are used. When no approved index exists, Module 2 returns the same safe abstention response as Module 1. Citations and source metadata are preserved verbatim.

### API Endpoints

#### `POST /api/assess/start`
Start a new assessment session.

**Request**
```json
{
  "complaint_text": "I bought a refrigerator and it stopped working after one week. The seller refuses to replace it.",
  "language": "en"
}
```

**Response** (clarification needed)
```json
{
  "session_id": "f456a9e8-ef42-486b-a89a-b1f53307adfb",
  "owner_token": "9b2c1d3e-...",
  "phase": "clarifying",
  "complaint_category": "defective_goods",
  "turn_number": 1,
  "questions": [
    "When did you purchase the refrigerator?",
    "What is the specific defect or fault you observed?"
  ],
  "message": "To help assess your situation accurately, please answer the following:",
  "assessment": null
}
```

**Response** (sufficient detail — assessed immediately)
```json
{
  "session_id": "...",
  "owner_token": "...",
  "phase": "assessed",
  "complaint_category": "defective_goods",
  "turn_number": 0,
  "questions": [],
  "message": "Your situation has been assessed.",
  "assessment": {
    "complaint_category": "defective_goods",
    "confirmed_facts": [...],
    "uncertain_facts": [],
    "missing_facts": [...],
    "issue_summary": "...",
    "clarified_query": "defective refrigerator consumer rights replacement refund",
    "retrieval_status": "unavailable",
    "legal_information": "No relevant passages found...",
    "sources": [],
    "turns_used": 0
  }
}
```

#### `POST /api/assess/{session_id}/answer`
Submit an answer to the current clarification turn.

**Request**
```json
{
  "session_id": "f456a9e8-ef42-486b-a89a-b1f53307adfb",
  "owner_token": "9b2c1d3e-...",
  "answer_text": "I bought it from TechMart on 1 December 2026. The motor stopped working after 3 days.",
  "language": "en"
}
```

**Response** (assessment ready)
```json
{
  "session_id": "f456a9e8-...",
  "phase": "assessed",
  "turn_number": 1,
  "questions": [],
  "message": "Your situation has been assessed.",
  "assessment": { ... }
}
```

#### `GET /api/assess/{session_id}?owner_token=...`
Retrieve current session state (fact slots, clarification history, phase).

#### `DELETE /api/assess/{session_id}?owner_token=...`
Delete a session permanently.

### Frontend
The `/assess` page (`frontend/src/app/assess/page.tsx`) provides a full chat-style interface:

- Complaint text input with language toggle.
- Clarification questions displayed as numbered cards.
- Fact confirmation summary.
- Situation summary panel.
- Missing-fact warning when required slots were not filled within 3 turns.
- Legal information from Module 1 (when retrieval is available).
- Collapsible source citation cards with excerpt toggle and official-source links.
- "New Assessment" button to restart.
- Full loading, error, and completed states.
- English and Malayalam label support.

The Module 2 card on the homepage and the `/assess` Navbar link are both live (not "Coming Soon").

---

## 6. Installation and Setup

### Prerequisites
- Python 3.10+ (tested on 3.13)
- Node.js 18+ and npm
- Git

### Clone
```bash
git clone https://github.com/Ziyan20/Neethi_Mitra.git
cd Neethi_Mitra
```

### Backend Dependencies
```bash
pip install fastapi uvicorn pydantic python-dotenv \
            google-genai faiss-cpu sentence-transformers \
            numpy pymupdf pytest pytest-asyncio httpx
```

### Environment Configuration
Create `.env` in the project root:
```env
GEMINI_API_KEY=your_gemini_api_key_here
```
**Never commit this file. It is gitignored.**

### Frontend Dependencies
```bash
cd frontend
npm install
```

Create `frontend/.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```
**Never commit this file. It is gitignored.**

---

## 7. Running the Application

### Start the Backend
From the project root:
```bash
python -m uvicorn backend.app.main:app --host 0.0.0.0 --port 8000 --reload
```

### Start the Frontend
From the `frontend/` directory:
```bash
npm run dev
```

### URLs

| Destination | URL |
|---|---|
| **Main website** | http://localhost:3000 |
| **Module 1 – Legal Assistant** | http://localhost:3000/assistant |
| **Module 2 – Situation Assessment** | http://localhost:3000/assess |
| **Backend API** | http://localhost:8000 |
| **Swagger documentation** | http://localhost:8000/docs |

---

## 8. Automated Test Results

Tests run with `pytest` using Gemini, FAISS, and dotenv stubs (no real credentials required).

### Module 2 Tests — 19/19 Passed

| # | Test | Coverage |
|---|---|---|
| 1 | `test_classify_in_scope_defective_goods` | Complaint classification |
| 2 | `test_classify_out_of_scope` | Out-of-scope rejection |
| 3 | `test_explicit_fact_extraction_confirmed` | Confirmed fact extraction |
| 4 | `test_missing_fact_detection` | Missing required slots |
| 5 | `test_uncertain_fact_preserved_across_update` | Uncertain fact handling |
| 6 | `test_issue_specific_slots_per_category` | Category-specific slot sets |
| 7 | `test_clarification_questions_generated_for_missing_slots` | Question generation |
| 8 | `test_three_turn_maximum_enforced` | Server-side 3-turn limit |
| 9 | `test_fact_preservation_across_turns` | Cross-turn fact preservation |
| 10 | `test_user_correction_accepted` | Fact correction handling |
| 11 | `test_session_isolation` | Session independence |
| 12 | `test_unauthorized_session_access_rejected` | Owner token validation |
| 13 | `test_module1_retrieval_integration_citations_preserved` | Module 1 integration + citations |
| 14 | `test_fastapi_assessment_start_endpoint` | Full HTTP endpoint test |
| 15 | `test_expired_session_returns_none` | Session TTL expiry |
| 16 | `test_invalid_session_id_returns_none` | Unknown session handling |
| 17 | `test_should_proceed_when_all_required_filled` | Readiness check logic |
| 18 | `test_out_of_scope_skips_clarification` | Out-of-scope fast path |
| 19 | `test_prompt_injection_in_complaint_handled_safely` | Prompt injection defence |

### Module 1 Regression Tests — 10/10 Passed

| # | Test | Coverage |
|---|---|---|
| 1 | `test_chat_abstention_when_no_index` | Correct abstention without index |
| 2 | `test_chat_rejects_short_message` | Input validation (422) |
| 3 | `test_chat_request_schema_language_defaults` | Language default |
| 4 | `test_chat_response_schema_fields` | Response schema |
| 5 | `test_hybrid_search_raises_on_empty_query` | Empty query guard |
| 6 | `test_hybrid_search_raises_on_zero_top_k` | Invalid top_k guard |
| 7 | `test_vector_store_is_index_available_false` | Index availability check |
| 8 | `test_both_routers_registered` | Both Module 1 + 2 routes present |
| 9 | `test_health_endpoint` | `/api/health` responds |
| 10 | `test_cors_configured` | CORS for `localhost:3000` |

**Combined: 29/29 passed, 0 failed**

Run with:
```bash
python -m pytest tests/test_module2.py tests/test_module1_regression.py -v
```

---

## 9. Live API Testing Results

The following tests were run against a live local server on the `feature/module-2-situation-assessment` branch.

| Test | Endpoint | Result |
|---|---|---|
| Health check | `GET /api/health` | ✅ `{"status":"healthy","service":"Neethi Mitra Backend"}` |
| Homepage | `GET http://localhost:3000` | ✅ HTTP 200, 40 KB HTML |
| Module 1 page | `GET http://localhost:3000/assistant` | ✅ HTTP 200 |
| Module 2 page | `GET http://localhost:3000/assess` | ✅ HTTP 200 |
| Swagger docs | `GET http://localhost:8000/docs` | ✅ HTTP 200 |
| Module 1 chat | `POST /api/assistant/chat` | ✅ 200, `retrieval_status=unavailable`, abstention returned |
| Module 2 start (detailed) | `POST /api/assess/start` | ✅ 200, `phase=assessed`, `category=defective_goods` |
| Module 2 start (vague) | `POST /api/assess/start` | ✅ 200, `phase=clarifying`, 2 questions generated |
| Module 2 answer | `POST /api/assess/{id}/answer` | ✅ 200, `phase=assessed` after answer |
| Invalid session | `POST /api/assess/fake-session/answer` | ✅ HTTP 404 |
| Wrong owner token | (session exists, wrong token) | ✅ HTTP 403 |

The vague complaint *"The product I bought is defective"* produced the clarification question *"When did you purchase the product?"* as the first question. After answering with seller name, date, and fault description, the session moved to `phase=assessed`.

The Module 1 abstention response is correct: no source has been approved for the production index.

---

## 10. Current Limitations

### Legal Retrieval Unavailable
No legal source has been approved by a supervisor. The FAISS production index has not been built. All queries return `retrieval_status: "unavailable"` with a safe abstention message. **Do not approve sources or run ingestion without supervisor authorisation.**

### Session Storage
Sessions are stored as JSON files in `data/sessions/` (gitignored). This is suitable for single-instance development. A production deployment should replace this with Redis or a database.

### No HTTPS or Authentication
The current setup is a local development server. HTTPS, rate limiting, and user authentication are not implemented.

### Modules 3 and 4
Not yet implemented. See the module descriptions in this README for planned functionality.

---

## 11. For the Next Developer (Modules 3 and 4)

The codebase is clean, tested, and ready for Module 3 (Action and Guidance Engine) and Module 4 (Document Simplifier).

**Key integration points for Module 3:**

- Module 2 produces an `AssessmentResult` with `confirmed_facts`, `uncertain_facts`, `missing_facts`, `issue_summary`, and `clarified_query`.
- Module 1's `hybrid_search()` and `generate_rag_response()` are in `backend/app/retrieval/hybrid_retriever.py` and `backend/app/services/gemini_service.py`.
- The `SourceCitation` schema in `backend/app/assessment/schemas.py` can be reused.
- Add new routers to `backend/app/main.py` following the existing `app.include_router()` pattern.
- Add new pages under `frontend/src/app/` following the existing Next.js App Router pattern.
- Add API functions to `frontend/src/lib/api.ts`.

**Rules to preserve:**
- Do not approve legal sources or build a production index without supervisor sign-off.
- Do not modify `origin/main` directly — use feature branches and pull requests.
- Do not expose secrets (`.env`, `frontend/.env.local`) in commits.
- Do not commit `data/sessions/`, `data/vector_store/`, `node_modules/`, or `__pycache__/`.
- Preserve Module 1 and Module 2 behaviour when adding new modules.

---

## 12. Privacy and Security

- API keys are environment variables, never in source code.
- Session owner tokens prevent cross-session data access.
- User complaint text is treated as untrusted input in all Gemini prompts.
- Injected instructions in complaint text are explicitly disclaimed in every prompt.
- Temporary session files are gitignored and expire after 24 hours.
- The platform is for consumer-rights information only. It is not a substitute for professional legal advice.

---

## 13. Project Repository

**GitHub:** https://github.com/Ziyan20/Neethi_Mitra  
**Active branch:** `feature/module-2-situation-assessment`  
**Main branch:** `main` (do not push directly)
