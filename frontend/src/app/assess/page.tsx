"use client";
/* eslint-disable react-hooks/exhaustive-deps */

import React, { useState, useRef, useEffect, useCallback } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ChatMessage, type Message } from "@/components/chat/ChatMessage";
import { ChatInput } from "@/components/chat/ChatInput";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";
import {
  startAssessment,
  answerClarification,
  ApiNetworkError,
  ApiHttpError,
  type Language,
  type AssessmentResult,
  type SourceCitation,
  type FactSlot,
  type SessionPhase,
} from "@/lib/api";

/* ── Types ─────────────────────────────────────────────────────────── */

interface SessionState {
  sessionId: string;
  ownerToken: string;
  phase: SessionPhase;
  turnNumber: number;
}

/* ── Helpers ───────────────────────────────────────────────────────── */

function uid(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

/* ── Assessment Result Card ────────────────────────────────────────── */

function AssessmentCard({
  result,
  isML,
}: {
  result: AssessmentResult;
  isML: boolean;
}) {
  const factLabel = (f: FactSlot) => (isML ? f.label_ml : f.label_en);

  return (
    <div className="flex flex-col gap-4 w-full">
      {/* Issue summary */}
      <div className="p-4 rounded-card bg-teal/5 border border-teal/20">
        <p
          className={cn(
            "text-xs font-semibold uppercase tracking-wider text-teal mb-2",
            isML && "font-ml tracking-normal"
          )}
        >
          {isML ? "സ്ഥിതി സംഗ്രഹം" : "Situation Summary"}
        </p>
        <p
          className={cn(
            "text-sm text-[var(--color-foreground)] leading-relaxed whitespace-pre-wrap",
            isML && "font-ml"
          )}
        >
          {result.issue_summary}
        </p>
      </div>

      {/* Confirmed facts */}
      {result.confirmed_facts.length > 0 && (
        <div className="p-4 rounded-card bg-[var(--color-card)] border border-[var(--color-border)]">
          <p
            className={cn(
              "text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)] mb-3",
              isML && "font-ml tracking-normal"
            )}
          >
            {isML ? "സ്ഥിരീകരിച്ച വസ്തുതകൾ" : "Confirmed Facts"}
          </p>
          <ul className="flex flex-col gap-2 list-none">
            {result.confirmed_facts.map((f) => (
              <li key={f.name} className="flex items-start gap-2">
                <span className="text-teal text-xs mt-0.5 shrink-0">✓</span>
                <span
                  className={cn(
                    "text-sm text-[var(--color-foreground)]",
                    isML && "font-ml"
                  )}
                >
                  <span className="font-medium">{factLabel(f)}:</span>{" "}
                  {f.value ?? "—"}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Missing facts notice */}
      {result.missing_facts.filter((f) => f.required).length > 0 && (
        <div className="p-4 rounded-card bg-amber-50 border border-amber-200 dark:bg-amber-950/20 dark:border-amber-800/40">
          <p
            className={cn(
              "text-xs font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-400 mb-2",
              isML && "font-ml tracking-normal"
            )}
          >
            {isML ? "വിവരങ്ങൾ ലഭ്യമല്ല" : "Information Not Provided"}
          </p>
          <p
            className={cn(
              "text-xs text-amber-800 dark:text-amber-300 mb-2",
              isML && "font-ml"
            )}
          >
            {isML
              ? "ഈ വിവരങ്ങൾ ഇല്ലാതിരുന്നതിനാൽ മൂല്യനിർണ്ണയം ഭാഗികമായേ നൽകാൻ കഴിയൂ:"
              : "The assessment is partial because the following were not provided:"}
          </p>
          <ul className="flex flex-col gap-1 list-none">
            {result.missing_facts
              .filter((f) => f.required)
              .map((f) => (
                <li
                  key={f.name}
                  className={cn(
                    "text-xs text-amber-800 dark:text-amber-300 flex items-start gap-1",
                    isML && "font-ml"
                  )}
                >
                  <span className="shrink-0">•</span>
                  {factLabel(f)}
                </li>
              ))}
          </ul>
        </div>
      )}

      {/* Legal information from Module 1 */}
      {result.legal_information && (
        <div className="p-4 rounded-card bg-[var(--color-card)] border border-[var(--color-border)]">
          <p
            className={cn(
              "text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)] mb-3",
              isML && "font-ml tracking-normal"
            )}
          >
            {isML ? "ബന്ധപ്പെട്ട നിയമ വ്യവസ്ഥകൾ" : "Relevant Legal Provisions"}
          </p>
          <p
            className={cn(
              "text-sm text-[var(--color-foreground)] leading-relaxed whitespace-pre-wrap",
              isML && "font-ml"
            )}
          >
            {result.legal_information}
          </p>
        </div>
      )}

      {/* Sources */}
      {result.sources.length > 0 && (
        <div className="p-4 rounded-card bg-[var(--color-card)] border border-[var(--color-border)]">
          <p
            className={cn(
              "text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)] mb-3",
              isML && "font-ml tracking-normal"
            )}
          >
            {isML ? "ഉറവിടങ്ങൾ" : "Sources"}
          </p>
          <ul className="flex flex-col gap-3 list-none">
            {result.sources.map((s, i) => (
              <SourceCard key={`${s.source_id}-${i}`} source={s} isML={isML} />
            ))}
          </ul>
        </div>
      )}

      {/* Disclaimer */}
      <p
        className={cn(
          "text-xs text-[var(--color-muted)] text-center leading-relaxed mt-1",
          isML && "font-ml"
        )}
      >
        {isML
          ? "വിദ്യാഭ്യാസ ആവശ്യങ്ങൾക്ക് മാത്രം · നിയമ ഉപദേശമല്ല · ഔദ്യോഗിക ഉറവിടങ്ങളിൽ സ്ഥിരീകരിക്കൂ"
          : "For educational purposes only · Not legal advice · Verify with official sources"}
      </p>
    </div>
  );
}

function SourceCard({
  source,
  isML,
}: {
  source: SourceCitation;
  isML: boolean;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <li className="border border-[var(--color-border)] rounded-card p-3 text-xs">
      <div className="flex items-start justify-between gap-2">
        <div>
          <span
            className={cn(
              "font-medium text-[var(--color-foreground)]",
              isML && "font-ml"
            )}
          >
            {source.document_title}
          </span>
          {source.page_number != null && (
            <span className="ml-1 text-[var(--color-muted)]">
              · {isML ? "പേജ്" : "Page"} {source.page_number}
            </span>
          )}
          {source.act_number && (
            <span className="ml-1 text-[var(--color-muted)]">
              · {source.act_number}
            </span>
          )}
        </div>
        <span className="text-[var(--color-muted)] shrink-0">
          {(source.similarity_score * 100).toFixed(0)}%
        </span>
      </div>

      {/* Excerpt toggle */}
      <button
        onClick={() => setExpanded((x) => !x)}
        className="mt-1 text-teal hover:underline focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-teal"
      >
        {expanded
          ? isML
            ? "ചുരുക്കൂ"
            : "Show less"
          : isML
          ? "ഭാഗം കാണൂ"
          : "Show excerpt"}
      </button>

      {expanded && (
        <p
          className={cn(
            "mt-2 text-[var(--color-muted)] leading-relaxed italic",
            isML && "font-ml"
          )}
        >
          &ldquo;{source.chunk_excerpt}&rdquo;
        </p>
      )}

      {source.official_url && (
        <a
          href={source.official_url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1 block text-teal hover:underline"
        >
          {isML ? "ഔദ്യോഗിക ഉറവിടം ↗" : "Official source ↗"}
        </a>
      )}
    </li>
  );
}

/* ── Clarification question display ───────────────────────────────── */

function ClarificationBlock({
  questions,
  isML,
}: {
  questions: string[];
  isML: boolean;
}) {
  if (questions.length === 0) return null;

  return (
    <div className="flex flex-col gap-2">
      <p
        className={cn(
          "text-sm font-medium text-[var(--color-foreground)]",
          isML && "font-ml"
        )}
      >
        {isML ? "ദയവായി ഇനിപ്പറയുന്നതിന് ഉത്തരം നൽകൂ:" : "Please answer the following:"}
      </p>
      <ol className="flex flex-col gap-2 list-none">
        {questions.map((q, i) => (
          <li
            key={i}
            className={cn(
              "flex items-start gap-2 text-sm text-[var(--color-foreground)] p-3 rounded-card bg-[var(--color-card)] border border-[var(--color-border)]",
              isML && "font-ml"
            )}
          >
            <span className="text-teal font-semibold shrink-0">{i + 1}.</span>
            {q}
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════
   PAGE
   ══════════════════════════════════════════════════════════════════════ */

export default function AssessPage() {
  const { language, t, isML } = useLanguage();
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [session, setSession] = useState<SessionState | null>(null);
  const [currentQuestions, setCurrentQuestions] = useState<string[]>([]);
  const bottomRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  /* ── Build a user message bubble ──────────────────────────────── */
  function userMsg(content: string): Message {
    return {
      id: uid(),
      role: "user",
      content,
      language: language as Language,
      timestamp: new Date().toISOString(),
    };
  }

  /* ── Build a loading placeholder ─────────────────────────────── */
  function loadingMsg(): Message {
    return {
      id: uid(),
      role: "assistant",
      content: "",
      language: language as Language,
      timestamp: new Date().toISOString(),
      isLoading: true,
    };
  }

  /* ── Replace a placeholder with real content ──────────────────── */
  function resolveMsg(
    id: string,
    content: React.ReactNode,
    isError = false
  ) {
    // For non-string content (assessment card), store stringified placeholder
    // The ChatMessage component will render plain text; for rich content we
    // append an extra "rich" message below.
    setMessages((prev) =>
      prev.map((m) =>
        m.id === id
          ? {
              ...m,
              content: typeof content === "string" ? content : "",
              isLoading: false,
              isError,
            }
          : m
      )
    );
  }

  /* ── Error text helper ────────────────────────────────────────── */
  function errorText(err: unknown): string {
    if (err instanceof ApiNetworkError) {
      return t(
        "Could not reach the server. Please ensure the backend is running.",
        "സെർവറിലേക്ക് എത്താൻ കഴിഞ്ഞില്ല. ബാക്കെൻഡ് പ്രവർത്തിക്കുന്നുണ്ടോ എന്ന് പരിശോധിക്കൂ."
      );
    }
    if (err instanceof ApiHttpError) {
      if (err.status === 403)
        return t(
          "Session ownership error. Please start a new assessment.",
          "സെഷൻ ഉടമസ്ഥ പിശക്. ദയവായി പുതിയ വിലയിരുത്തൽ ആരംഭിക്കൂ."
        );
      if (err.status === 404)
        return t(
          "Session not found or expired. Please start a new assessment.",
          "സെഷൻ കണ്ടെത്തിയില്ല അല്ലെങ്കിൽ കാലഹരണപ്പെട്ടു. ദയവായി പുതിയ വിലയിരുത്തൽ ആരംഭിക്കൂ."
        );
      return t(
        `Error (${err.status}): ${err.detail}`,
        `പിശക് (${err.status}): ${err.detail}`
      );
    }
    return t(
      "An unexpected error occurred. Please try again.",
      "ഒരു അപ്രതീക്ഷിത പിശക് സംഭവിച്ചു. ദയവായി വീണ്ടും ശ്രമിക്കൂ."
    );
  }

  /* ── Append an assessment result as a rich assistant bubble ───── */
  const appendAssessmentMessage = useCallback((result: AssessmentResult) => {
    setMessages((prev) => [
      ...prev,
      {
        id: uid(),
        role: "assistant" as const,
        content: `__ASSESSMENT__${JSON.stringify(result)}`,
        language: language as Language,
        timestamp: new Date().toISOString(),
        isLoading: false,
        isError: false,
      },
    ]);
  }, [language]);

  /* ── Handle first complaint submission ───────────────────────── */
  const handleStart = useCallback(async () => {
    const text = inputValue.trim();
    if (!text || isLoading) return;
    if (text.length < 10) {
      setInputValue(text); // Keep so user can extend it
      return;
    }

    const um = userMsg(text);
    const lm = loadingMsg();
    setMessages((prev) => [...prev, um, lm]);
    setInputValue("");
    setIsLoading(true);
    setCurrentQuestions([]);

    try {
      const res = await startAssessment({
        complaint_text: text,
        language: language as Language,
      });

      setSession({
        sessionId: res.session_id,
        ownerToken: res.owner_token,
        phase: res.phase,
        turnNumber: res.turn_number,
      });

      if (res.assessment) {
        // No clarification needed — show assessment immediately
        resolveMsg(lm.id, res.message);
        appendAssessmentMessage(res.assessment);
        setCurrentQuestions([]);
      } else if (res.questions.length > 0) {
        resolveMsg(lm.id, res.message);
        setCurrentQuestions(res.questions);
      } else {
        resolveMsg(lm.id, res.message);
      }
    } catch (err) {
      resolveMsg(lm.id, errorText(err), true);
    } finally {
      setIsLoading(false);
    }
  }, [inputValue, isLoading, language]);

  /* ── Handle clarification answer submission ──────────────────── */
  const handleAnswer = useCallback(async () => {
    const text = inputValue.trim();
    if (!text || isLoading || !session) return;

    const um = userMsg(text);
    const lm = loadingMsg();
    setMessages((prev) => [...prev, um, lm]);
    setInputValue("");
    setIsLoading(true);
    setCurrentQuestions([]);

    try {
      const res = await answerClarification({
        session_id: session.sessionId,
        owner_token: session.ownerToken,
        answer_text: text,
        language: language as Language,
      });

      setSession((prev) =>
        prev
          ? { ...prev, phase: res.phase, turnNumber: res.turn_number }
          : prev
      );

      if (res.assessment) {
        resolveMsg(lm.id, res.message);
        appendAssessmentMessage(res.assessment);
        setCurrentQuestions([]);
      } else if (res.questions.length > 0) {
        resolveMsg(lm.id, res.message);
        setCurrentQuestions(res.questions);
      } else {
        resolveMsg(lm.id, res.message);
        setCurrentQuestions([]);
      }
    } catch (err) {
      resolveMsg(lm.id, errorText(err), true);
    } finally {
      setIsLoading(false);
    }
  }, [inputValue, isLoading, language, session]);

  const handleSend = session ? handleAnswer : handleStart;

  /* ── New assessment ──────────────────────────────────────────── */
  function handleReset() {
    setMessages([]);
    setInputValue("");
    setSession(null);
    setCurrentQuestions([]);
  }

  const hasMessages = messages.length > 0;

  const placeholder = session
    ? t(
        "Type your answer to the questions above…",
        "മുകളിലെ ചോദ്യങ്ങൾക്ക് ഉത്തരം ടൈപ്പ് ചെയ്യൂ…"
      )
    : t(
        "Describe your consumer problem in plain language…",
        "നിങ്ങളുടെ ഉപഭോക്തൃ പ്രശ്‌നം ലളിതമായ ഭാഷയിൽ വിവരിക്കൂ…"
      );

  return (
    <>
      <Navbar />

      <main
        className="flex flex-col"
        style={{ minHeight: "calc(100vh - 64px)" }}
        aria-label={t("Situation Assessment", "സ്ഥിതി വിലയിരുത്തൽ")}
      >
        <Container>
          {/* Header */}
          <div className="pt-8 pb-6 border-b border-[var(--color-border)]">
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <Badge variant="accent">
                    {t("Module 2", "മൊഡ്യൂൾ 2")}
                  </Badge>
                  <Badge variant="muted">
                    {t("Beta", "ബീറ്റ")}
                  </Badge>
                </div>
                <h1
                  className={cn(
                    "font-heading font-extrabold text-2xl md:text-3xl tracking-headline uppercase leading-heading text-[var(--color-foreground)]",
                    isML &&
                      "font-ml font-bold tracking-normal leading-snug text-2xl"
                  )}
                >
                  {t("Situation Assessment", "സ്ഥിതി വിലയിരുത്തൽ")}
                </h1>
                <p
                  className={cn(
                    "mt-2 text-sm text-[var(--color-muted)]",
                    isML && "font-ml"
                  )}
                >
                  {t(
                    "Describe your consumer problem. The system will identify relevant facts, ask targeted questions, and explain which consumer rights may apply.",
                    "നിങ്ങളുടെ ഉപഭോക്തൃ പ്രശ്‌നം വിവരിക്കൂ. സംവിധാനം ബന്ധപ്പെട്ട വസ്തുതകൾ തിരിച്ചറിഞ്ഞ് ഏത് അവകാശങ്ങൾ ബാധകമാകുമെന്ന് വ്യക്തമാക്കും."
                  )}
                </p>
              </div>

              {hasMessages && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleReset}
                  disabled={isLoading}
                  aria-label={t("Start new assessment", "പുതിയ വിലയിരുത്തൽ ആരംഭിക്കൂ")}
                >
                  {t("New Assessment", "പുതിയ വിലയിരുത്തൽ")}
                </Button>
              )}
            </div>
          </div>

          {/* Chat area */}
          <div
            className="flex flex-col mt-6 pb-8"
            style={{ minHeight: "400px" }}
          >
            {/* Empty state */}
            {!hasMessages && (
              <div className="flex-1 flex flex-col items-center justify-center py-12 text-center">
                <div
                  className="w-14 h-14 rounded-card-lg bg-teal/10 border border-teal/20 flex items-center justify-center mb-5"
                  aria-hidden="true"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-teal"
                  >
                    <path d="M9 11l3 3L22 4" />
                    <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                  </svg>
                </div>
                <h2
                  className={cn(
                    "font-heading font-extrabold text-lg tracking-headline uppercase leading-heading text-[var(--color-foreground)] mb-2",
                    isML &&
                      "font-ml font-bold tracking-normal leading-snug"
                  )}
                >
                  {t(
                    "Describe Your Consumer Problem",
                    "നിങ്ങളുടെ ഉപഭോക്തൃ പ്രശ്‌നം വിവരിക്കൂ"
                  )}
                </h2>
                <p
                  className={cn(
                    "text-sm text-[var(--color-muted)] max-w-sm",
                    isML && "font-ml"
                  )}
                >
                  {t(
                    "Tell us what happened — a defective product, a refused refund, a service not delivered, or any other consumer issue.",
                    "എന്ത് സംഭവിച്ചു എന്ന് പറയൂ — ഒരു ത്രുടിയുള്ള ഉൽപ്പന്നം, നിരസിക്കപ്പെട്ട റീഫണ്ട്, ലഭിക്കാത്ത സേവനം, അല്ലെങ്കിൽ മറ്റേതെങ്കിലും ഉപഭോക്തൃ പ്രശ്‌നം."
                  )}
                </p>
              </div>
            )}

            {/* Message list */}
            {hasMessages && (
              <ul
                className="flex flex-col gap-5 py-4 flex-1 list-none"
                aria-label={t("Assessment conversation", "വിലയിരുത്തൽ സംഭാഷണം")}
                aria-live="polite"
                aria-atomic="false"
                aria-relevant="additions"
              >
                {messages.map((msg) => {
                  // Rich assessment message
                  if (
                    !msg.isLoading &&
                    msg.content.startsWith("__ASSESSMENT__")
                  ) {
                    let result: AssessmentResult | null = null;
                    try {
                      result = JSON.parse(
                        msg.content.slice("__ASSESSMENT__".length)
                      );
                    } catch {
                      /* ignore */
                    }
                    return (
                      <li key={msg.id} className="flex justify-start">
                        {/* Avatar */}
                        <div
                          className="shrink-0 w-7 h-7 rounded-card mt-0.5 mr-2.5 flex items-center justify-center bg-teal"
                          aria-hidden="true"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="white"
                            strokeWidth="2.5"
                          >
                            <path d="M9 11l3 3L22 4" />
                            <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                          </svg>
                        </div>
                        <div className="max-w-[90%] md:max-w-[85%] flex flex-col gap-2">
                          {result && (
                            <AssessmentCard result={result} isML={isML} />
                          )}
                        </div>
                      </li>
                    );
                  }

                  return (
                    <ChatMessage key={msg.id} message={msg} isML={isML} />
                  );
                })}

                {/* Clarification questions pinned after messages */}
                {currentQuestions.length > 0 && !isLoading && (
                  <li>
                    <div className="flex justify-start">
                      <div
                        className="shrink-0 w-7 h-7 rounded-card mt-0.5 mr-2.5 flex items-center justify-center bg-teal"
                        aria-hidden="true"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="white"
                          strokeWidth="2.5"
                        >
                          <circle cx="12" cy="12" r="10" />
                          <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                          <line x1="12" y1="17" x2="12.01" y2="17" />
                        </svg>
                      </div>
                      <div className="max-w-[90%] md:max-w-[85%] rounded-card px-4 py-3 bg-[var(--color-card)] border border-[var(--color-border)] rounded-tl-sm">
                        <ClarificationBlock
                          questions={currentQuestions}
                          isML={isML}
                        />
                      </div>
                    </div>
                  </li>
                )}

                <li aria-hidden="true" ref={bottomRef} />
              </ul>
            )}

            {/* SR loading notice */}
            {isLoading && (
              <div className="sr-only" aria-live="polite" role="status">
                {t("Processing…", "പ്രോസസ്സ് ചെയ്യുന്നു…")}
              </div>
            )}

            {/* Input area */}
            <div className="sticky bottom-0 pt-4 pb-6 bg-[var(--color-background)]">
              <ChatInput
                value={inputValue}
                onChange={setInputValue}
                onSubmit={handleSend}
                isLoading={isLoading}
                isML={isML}
                placeholder={placeholder}
              />
              <p
                className={cn(
                  "mt-3 text-xs text-[var(--color-muted)] text-center leading-relaxed",
                  isML && "font-ml"
                )}
              >
                {t(
                  "For educational purposes only · Not legal advice · Verify with official sources",
                  "വിദ്യാഭ്യാസ ആവശ്യങ്ങൾക്ക് മാത്രം · നിയമ ഉപദേശമല്ല · ഔദ്യോഗിക ഉറവിടങ്ങളിൽ സ്ഥിരീകരിക്കൂ"
                )}
              </p>
            </div>
          </div>
        </Container>
      </main>
    </>
  );
}
