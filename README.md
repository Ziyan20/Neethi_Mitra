# Neethi Mitra
## AI-Powered Consumer Rights Information and Assistance Platform

Neethi Mitra is an AI-powered web application designed to help consumers understand their rights, assess consumer-related problems, simplify legal documents, and access relevant procedural guidance under the Indian consumer protection framework.

The platform combines artificial intelligence, legal document processing, semantic search, and source-grounded information retrieval to make consumer-rights information more accessible.

**Project Domain:** Artificial Intelligence, Natural Language Processing, Legal Technology
**Jurisdiction:** India
**Supported Languages:** English and Malayalam
**Repository:** https://github.com/Ziyan20/Neethi_Mitra

---

## 1. Problem Statement

Consumers often face difficulties understanding their legal rights, identifying appropriate complaint procedures, interpreting legal documents, and determining what evidence may be relevant to a consumer dispute.

Legal information can be difficult to locate and understand because it is distributed across statutes, rules, notifications, official documents, and procedural resources.

Neethi Mitra aims to address these difficulties through an integrated AI-powered platform that provides accessible, structured, and source-grounded consumer-rights information.

---

## 2. Project Objectives

- Make Indian consumer-rights information easier to understand.
- Provide an AI-powered interface for describing consumer problems.
- Identify relevant consumer issues and collect necessary facts.
- Retrieve relevant information from legal documents.
- Generate procedural guidance grounded in available sources.
- Simplify uploaded legal documents into understandable language.
- Support English and Malayalam.
- Provide traceable legal-source references.
- Handle insufficient evidence transparently.

---

## 3. Core Modules

The system is designed around four integrated modules.

### Module 1 – Legal Knowledge Base

Responsible for collecting, processing, indexing, and retrieving legal information.

Major functionalities:

- Legal source collection.
- Source registration and metadata management.
- PDF text extraction.
- Structure-aware document chunking.
- Preservation of sections, subsections, headings, and provisions.
- Sentence-Transformer embeddings.
- FAISS vector indexing.
- Hybrid legal-information retrieval.
- Source metadata and citation generation.
- Source review and approval workflow.

### Module 2 – Situation Assessment Engine

Responsible for understanding the consumer's situation before generating legal guidance.

Major functionalities:

- Consumer issue classification.
- Natural-language fact extraction.
- Identification of confirmed, missing, and uncertain facts.
- Issue-specific fact-slot management.
- Context-aware clarification questions.
- Maximum three clarification turns.
- Session-based fact preservation.
- Fact correction handling.
- Structured assessment generation.
- Integration with the Legal Knowledge Base.

### Module 3 – Action and Guidance Engine

Responsible for transforming the assessed consumer situation and retrieved legal information into practical procedural guidance.

Major functionalities:

- Evidence sufficiency assessment.
- Issue-specific procedure templates.
- Structured action-step generation.
- Evidence checklist generation.
- Citation validation.
- Source-grounded procedural explanations.
- Qualified responses when information is incomplete.
- Safe abstention when evidence is insufficient.

### Module 4 – Document Simplifier

Responsible for explaining uploaded legal documents in accessible language.

Major functionalities:

- Digital PDF upload.
- PDF validation and text extraction.
- Language detection.
- Clause identification and splitting.
- Preservation of original excerpts and page references.
- Plain-language clause explanations.
- Meaning verification.
- Side-by-side original and simplified content.
- Document-grounded question answering.
- Temporary document storage and deletion.

---

## 4. System Architecture

The intended application workflow is:

```text
                 USER
                   |
                   v
             NEXT.JS WEBSITE
                   |
                   v
          FASTAPI BACKEND
                   |
          +--------+--------+
          |        |        |
          v        v        v
       MODULE 1 MODULE 2 MODULE 4
          |        |        |
          |        v        |
          |   FACT ASSESSMENT
          |        |
          +--------+
               |
               v
          MODULE 3
       ACTION AND GUIDANCE
               |
               v
       SOURCE-GROUNDED RESPONSE
               |
               v
          USER INTERFACE
```

Module 1 supplies legal information and source references.

Module 2 assesses the consumer's situation.

Module 3 uses the assessment and retrieved evidence to generate procedural guidance.

Module 4 processes uploaded documents independently using temporary document content.

The modules are designed to operate as parts of one application.

---

## 5. Technology Stack

### Frontend

- Next.js
- React
- TypeScript
- JavaScript
- CSS and existing project styling components

### Backend

- Python
- FastAPI
- Pydantic
- Uvicorn

### Artificial Intelligence

- Google Gemini API
- Sentence-Transformers
- Natural-language processing

### Retrieval and Document Processing

- FAISS
- PyMuPDF
- Structure-aware text chunking
- Hybrid retrieval
- JSON-based source metadata

### Development Tools

- Git
- GitHub
- Python virtual environment
- Node.js and npm
- PowerShell

---

## 6. Repository Structure

The principal project structure includes:

```text
Neethi_Mitra/
|
|-- backend/
|   |-- app/
|   |   |-- database/
|   |   |-- ingestion/
|   |   |-- retrieval/
|   |   |-- routes/
|   |   |-- services/
|   |   |-- main.py
|   |
|   |-- tests/
|
|-- frontend/
|   |-- src/
|   |   |-- app/
|   |   |-- components/
|   |   |-- lib/
|   |
|   |-- package.json
|
|-- data/
|   |-- raw_pdfs/
|   |-- source_register/
|   |-- vector_store/
|
|-- README.md
```

Additional project files may be present as development progresses.

Generated vector indexes and temporary uploaded documents should be managed according to the project's data-handling rules.

---

## 7. Installation and Setup

### Prerequisites

Install:

- Python 3.10 or compatible project-supported version.
- Node.js and npm.
- Git.

Clone the repository:

```powershell
git clone https://github.com/Ziyan20/Neethi_Mitra.git

cd Neethi_Mitra
```

### Backend Setup

Create and activate a virtual environment if one does not already exist:

```powershell
python -m venv venv

.\venv\Scripts\Activate.ps1
```

Install backend dependencies:

```powershell
pip install -r requirements.txt
```

If the project uses a different dependency file, follow that file's installation instructions.

### Environment Configuration

Create a local `.env` file in the project root.

Example:

```env
GEMINI_API_KEY=your_gemini_api_key
```

Never commit actual API keys or credentials to GitHub.

The exact environment variables should be checked against the backend configuration.

### Frontend Setup

```powershell
cd frontend

npm install
```

---

## 8. Running the Application

### Start the Backend

From the project root:

```powershell
.\venv\Scripts\Activate.ps1

uvicorn backend.app.main:app --reload --host 127.0.0.1 --port 8000
```

For the currently implemented local staging workflow, the following environment setting is also supported:

```powershell
$env:NEETHI_LOCAL_DEMO = "1"
```

This selects the local staging vector index when configured.

It is a local development configuration and must not be treated as production source approval.

### Start the Frontend

Open another PowerShell terminal:

```powershell
cd D:\Neethi_Mitra\Neethi_Mitra\frontend

npm run dev
```

### Access the Application

Frontend:

http://localhost:3000

Assistant:

http://localhost:3000/assistant

Backend:

http://127.0.0.1:8000

FastAPI API documentation:

http://127.0.0.1:8000/docs

Keep the backend and frontend running while testing the application.

---

## 9. Legal Knowledge Base and Data Processing

The Legal Knowledge Base follows a document-processing workflow:

```text
Official Legal Documents
          |
          v
     PDF Extraction
          |
          v
  Structure-Aware Chunking
          |
          v
   Metadata Association
          |
          v
  Sentence Embeddings
          |
          v
      FAISS Index
          |
          v
    Hybrid Retrieval
          |
          v
  Source-Grounded Answer
```

Source metadata is maintained separately through the source register.

The source register tracks document information and review status.

Generated vector data is stored separately from the original legal documents.

Documents that require OCR or further review must not be silently treated as approved sources.

---

## 10. API Documentation

The backend exposes API documentation through FastAPI.

Local documentation:

http://127.0.0.1:8000/docs

The existing assistant API includes a chat endpoint:

```text
POST /api/assistant/chat
```

Example request:

```json
{
  "message": "What can a consumer do if an online seller refuses to provide a refund?",
  "language": "en"
}
```

The response includes an answer and may include source references and retrieval status depending on the API response schema.

Other module APIs must be documented as their implementations and integration contracts are completed.

---

## 11. Language Support

The platform is designed to support:

- English.
- Malayalam.

Language handling must preserve important factual information, statutory references, dates, monetary values, and citations.

Translation must not introduce legal claims that are absent from the underlying source-grounded response.

---

## 12. Testing and Validation

Testing is performed at multiple levels.

### Backend Testing

- API request validation.
- Document ingestion.
- Text extraction.
- Chunk generation.
- Embedding and vector indexing.
- Retrieval relevance.
- Source metadata validation.
- Citation generation.
- Error handling.

### Frontend Testing

- Website loading.
- Chat interaction.
- API connectivity.
- Response rendering.
- Source citation display.
- Loading and error states.

### Integration Testing

- Consumer query to legal retrieval.
- Module 2 assessment to Module 1 retrieval.
- Module 1 evidence to Module 3 guidance.
- Uploaded document to Module 4 explanation.

Only executed tests should be reported as passed.

---

## 13. Privacy and Security

The application must follow these principles:

- API keys remain on the backend.
- Secrets must not be committed.
- Uploaded documents must be validated.
- User sessions must be isolated.
- Temporary documents must follow the documented deletion lifecycle.
- Personal information should not be collected unnecessarily.
- Document content must not be exposed through unnecessary logs.
- Uploaded document content must be treated as untrusted input.

Where external AI services process user-provided content, the application must disclose that processing appropriately.

---

## 14. Current Development Status

The project is being developed as four integrated modules.

| Module | Current recorded status |
|---|---|
| Module 1 – Legal Knowledge Base | Local staging ingestion, indexing, retrieval and assistant citation integration implemented; further validation and production source approval remain |
| Module 2 – Situation Assessment Engine | Specification prepared; separate development and integration verification remain |
| Module 3 – Action and Guidance Engine | Specification prepared; implementation and testing remain |
| Module 4 – Document Simplifier | Specification prepared; implementation and testing remain |

### Module 1 – Recorded implementation evidence

The local staging build recorded:

- 13 included legal sources and one excluded OCR-required scanned document.
- 812 generated chunks with 812 unique chunk IDs.
- FAISS vector dimension of 384.
- A separate staging index and metadata sidecar.
- A retrieval smoke test for a consumer refund-related query.
- Backend assistant response testing with source references.
- Frontend API and citation-display integration changes.
- A successful frontend production build.

These results describe the recorded local staging environment. They do not mean that all sources have received reviewer approval or that the production index has been replaced.

### Remaining validation

- Complete browser-level frontend verification.
- Improve retrieval and answer quality for complex consumer scenarios.
- Verify citation correctness and source currency.
- Complete source review and approval.
- Integrate and test Modules 2, 3 and 4.
- Complete full-system end-to-end testing.

The existence of an interface or specification does not mean a module is complete.

---

### Planned Phase II evaluation

The project report defines the following evaluation plan:

- A frozen benchmark of 80 consumer scenarios.
- Controlled baseline variants B0–B3 and a matched-facts control.
- Blinded expert scoring.
- Confidence intervals and failure-case analysis.
- A 12-document evaluation set for document explanation.
- Evaluation of retrieval relevance, citation support, procedural completeness, latency and cost.

These are planned evaluation activities. No benchmark performance results are claimed here.

---

## 15. Development Phases

The overall development sequence is:

1. Legal Knowledge Base implementation and validation.
2. Situation Assessment Engine implementation.
3. Action and Guidance Engine implementation.
4. Document Simplifier implementation.
5. Complete frontend and backend integration.
6. English and Malayalam validation.
7. Security and reliability testing.
8. End-to-end testing.
9. Documentation and final handover.

Each module must be tested before being declared complete.

---

## 16. Project Limitations

- The quality of generated information depends on the availability and relevance of legal sources.
- Unsupported or insufficiently documented questions require qualified responses or abstention.
- Scanned documents may require OCR before reliable extraction.
- Legal source review and currency must be maintained.
- AI-generated explanations must not be treated as a substitute for professional legal advice.

The platform is intended to provide consumer-rights information and procedural assistance, not guarantee legal outcomes.

---

## 17. Future Scope

Potential future improvements include:

- Expanded official legal-source coverage.
- Improved multilingual support.
- Enhanced retrieval evaluation.
- More comprehensive document formats.
- Accessibility improvements.
- Expanded automated integration testing.
- Deployment and operational monitoring.
- Improved document processing and verification.

Future features should be implemented only when they are compatible with the project's core architecture and requirements.

---

## 18. Development and Contribution

Developers should:

1. Clone the repository.
2. Create a separate development branch.
3. Inspect existing code before modifying it.
4. Preserve existing working functionality.
5. Implement features in the assigned module.
6. Run relevant tests.
7. Document actual changes.
8. Commit only relevant source files.
9. Avoid committing credentials, generated caches, temporary backups and uploaded private documents.

Use pull requests or reviewed merges to integrate module work into the main branch.

---

## 19. Project Repository

GitHub:

https://github.com/Ziyan20/Neethi_Mitra

---

## 20. Project Vision

Neethi Mitra aims to make consumer-rights information in India more accessible through an integrated platform that combines legal knowledge retrieval, situation assessment, procedural guidance and document simplification.

The goal is to help consumers better understand their situations, available information, relevant documentation and possible procedural next steps through a transparent and source-grounded AI-powered system.
