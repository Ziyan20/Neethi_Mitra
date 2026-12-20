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
