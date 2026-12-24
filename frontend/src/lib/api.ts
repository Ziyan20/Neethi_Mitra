/**
 * Neethi Mitra — Shared API Service Layer
 *
 * All communication with the FastAPI backend goes through this module.
 * The backend URL is read from NEXT_PUBLIC_API_URL (never hardcoded).
 * The Gemini API key is never sent to or exposed in the frontend.
 */

/* ── Base URL ───────────────────────────────────────────────────────── */

function getBaseUrl(): string {
  const url = process.env.NEXT_PUBLIC_API_URL;
  if (!url) {
    throw new Error(
      "NEXT_PUBLIC_API_URL is not configured. " +
        "Add it to frontend/.env.local."
    );
  }
  // Strip trailing slash for safe concatenation
  return url.replace(/\/$/, "");
}

/* ── Shared error types ─────────────────────────────────────────────── */

export class ApiNetworkError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ApiNetworkError";
  }
}

export class ApiHttpError extends Error {
  public readonly status: number;
  public readonly detail: string;

  constructor(status: number, detail: string) {
    super(`HTTP ${status}: ${detail}`);
    this.name = "ApiHttpError";
    this.status = status;
    this.detail = detail;
  }
}

export class ApiParseError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ApiParseError";
  }
}

/* ── Internal fetch helper ──────────────────────────────────────────── */

async function apiFetch<T>(
  path: string,
  options: RequestInit
): Promise<T> {
  const url = `${getBaseUrl()}${path}`;

  let response: Response;

  try {
    response = await fetch(url, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        ...(options.headers ?? {}),
      },
    });
  } catch {
    // Network-level failure (server unreachable, DNS error, etc.)
    throw new ApiNetworkError(
      "Could not reach the Neethi Mitra backend. " +
        "Please ensure the server is running on " +
        (process.env.NEXT_PUBLIC_API_URL ?? "the configured URL") +
        "."
    );
  }

  if (!response.ok) {
    // Try to extract FastAPI's detail field; fall back to status text
    let detail = response.statusText;
    try {
      const body = await response.json();
      if (typeof body?.detail === "string") {
        detail = body.detail;
      } else if (typeof body?.detail === "object") {
        detail = JSON.stringify(body.detail);
      }
    } catch {
      // Ignore parse failure — keep statusText
    }    throw new ApiHttpError(response.status, detail);
  }

  let data: unknown;
  try {
    data = await response.json();
  } catch {
    throw new ApiParseError(
      "The server returned a response that could not be parsed as JSON."
    );
  }

  return data as T;
}

/* ══════════════════════════════════════════════════════════════════════
   MODULE 1 — AI ASSISTANT
   POST /api/assistant/chat
   ══════════════════════════════════════════════════════════════════════ */

export type Language = "en" | "ml";

/** Matches ChatRequest in backend/app/routes/assistant.py */
export interface ChatRequest {
  message: string;  // min 3, max 5000 chars (enforced by backend)
  language: Language;
}

/** Matches ChatResponse in backend/app/routes/assistant.py */
export interface ChatResponse {
  answer: string;
  language: Language;
  status: "success";
}

/**
 * Send a message to the AI assistant.
 *
 * Throws:
 *   ApiNetworkError — backend unreachable
 *   ApiHttpError    — backend returned 4xx / 5xx
 *   ApiParseError   — response was not valid JSON
 */
export async function sendChatMessage(
  request: ChatRequest
): Promise<ChatResponse> {
  if (request.message.trim().length < 3) {
    throw new Error("Message must be at least 3 characters.");
  }
  if (request.message.length > 5000) {
    throw new Error("Message must not exceed 5000 characters.");
  }

  return apiFetch<ChatResponse>("/api/assistant/chat", {
    method: "POST",
    body: JSON.stringify(request),
  });
}

/* ══════════════════════════════════════════════════════════════════════
   HEALTH CHECK
   GET /api/health
   ══════════════════════════════════════════════════════════════════════ */

export interface HealthResponse {
  status: string;
  service: string;
}

export async function checkHealth(): Promise<HealthResponse> {
  return apiFetch<HealthResponse>("/api/health", { method: "GET" });
}

/* ══════════════════════════════════════════════════════════════════════
   MODULE 2 — SITUATION ASSESSMENT
   POST /api/assess/start
   POST /api/assess/{session_id}/answer
   GET  /api/assess/{session_id}
   ══════════════════════════════════════════════════════════════════════ */

export type ComplaintCategory =
  | "defective_goods"
  | "deficiency_in_service"
  | "unfair_trade_practice"
  | "misleading_advertisement"
  | "e_commerce"
  | "out_of_scope";

export type FactStatus = "confirmed" | "uncertain" | "missing";
export type SessionPhase = "clarifying" | "complete" | "assessed";

export interface FactSlot {
  name: string;
  label_en: string;
  label_ml: string;
  value: string | null;
  supporting_text: string | null;
  status: FactStatus;
  required: boolean;
}

export interface SourceCitation {
  source_id: string;
  document_title: string;
  act_number: string | null;
  authority: string | null;
  page_number: number | null;
  chunk_excerpt: string;
  similarity_score: number;
  official_url: string | null;
}

export interface AssessmentResult {
  session_id: string;
  complaint_category: ComplaintCategory;
  confirmed_facts: FactSlot[];
  uncertain_facts: FactSlot[];
  missing_facts: FactSlot[];
  issue_summary: string;
  clarified_query: string;
  retrieval_status: "retrieved" | "no_results" | "unavailable";
  legal_information: string | null;
  sources: SourceCitation[];
  turns_used: number;
  language: Language;
}

/** Returned by both /start and /{session_id}/answer */
export interface ClarificationResponse {
  session_id: string;
  phase: SessionPhase;
  complaint_category: ComplaintCategory | null;
  turn_number: number;
  questions: string[];
  message: string;
  assessment: AssessmentResult | null;
}

/** Only returned by /start — contains the owner_token */
export interface StartAssessmentResponse extends ClarificationResponse {
  owner_token: string;
}

/** POST /api/assess/start */
export interface StartAssessmentRequest {
  complaint_text: string;  // 10–5000 chars
  language: Language;
}

/** POST /api/assess/{session_id}/answer */
export interface AnswerClarificationRequest {
  session_id: string;
  owner_token: string;
  answer_text: string;  // 1–5000 chars
  language: Language;
}

/**
 * Start a new situation assessment session.
 */
export async function startAssessment(
  request: StartAssessmentRequest
): Promise<StartAssessmentResponse> {
  if (request.complaint_text.trim().length < 10) {
    throw new Error("Please describe your problem in at least 10 characters.");
  }
  return apiFetch<StartAssessmentResponse>("/api/assess/start", {
    method: "POST",
    body: JSON.stringify(request),
  });
}

/**
 * Submit an answer to the current clarification turn.
 */
export async function answerClarification(
  request: AnswerClarificationRequest
): Promise<ClarificationResponse> {
  return apiFetch<ClarificationResponse>(
    `/api/assess/${encodeURIComponent(request.session_id)}/answer`,
    {
      method: "POST",
      body: JSON.stringify(request),
    }
  );
}
