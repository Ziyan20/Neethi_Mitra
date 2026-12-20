"use client";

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
  sendChatMessage,
  ApiNetworkError,
  ApiHttpError,
  type Language,
} from "@/lib/api";

/* ── Suggested questions ───────────────────────────────────────────── */
const SUGGESTED = [
  {
    en: "What are my rights if a product I bought is defective?",
    ml: "വാങ്ങിയ ഉൽപ്പന്നം ത്രുടിയുള്ളതാണെങ്കിൽ എന്റെ അവകാശങ്ങൾ എന്തൊക്കെ?",
  },
  {
    en: "Can I demand a refund for an online order that was never delivered?",
    ml: "ഡെലിവറി ലഭിക്കാത്ത ഓൺലൈൻ ഓർഡറിന് റീഫണ്ട് ആവശ്യപ്പെടാമോ?",
  },
  {
    en: "What is considered 'deficiency in service' under Indian consumer law?",
    ml: "ഇന്ത്യൻ ഉപഭോക്തൃ നിയമത്തിൽ 'സേവനത്തിലെ കുറവ്' എന്നാൽ എന്ത്?",
  },
  {
    en: "How do I approach the National Consumer Helpline?",
    ml: "ദേശീയ ഉപഭോക്തൃ സഹായ ലൈൻ എങ്ങനെ സമീപിക്കാം?",
  },
];

/* ── ID generator ──────────────────────────────────────────────────── */
function uid(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

/* ══════════════════════════════════════════════════════════════════════
   PAGE
   ══════════════════════════════════════════════════════════════════════ */
export default function AssistantPage() {
  const { language, t, isML } = useLanguage();
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const bottomRef = useRef<HTMLLIElement>(null);
  const inputAriaRef = useRef<HTMLDivElement>(null);

  /* Scroll to latest message */
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  /* ── Send handler ──────────────────────────────────────────────── */
  const handleSend = useCallback(async () => {
    const text = inputValue.trim();
    if (!text || isLoading) return;

    // Append user message
    const userMsg: Message = {
      id: uid(),
      role: "user",
      content: text,
      language: language as Language,
      timestamp: new Date().toISOString(),
    };

    // Append loading placeholder for assistant
    const loadingId = uid();
    const loadingMsg: Message = {
      id: loadingId,
      role: "assistant",
      content: "",
      language: language as Language,
      timestamp: new Date().toISOString(),
      isLoading: true,
    };

    setMessages((prev) => [...prev, userMsg, loadingMsg]);
    setInputValue("");
    setIsLoading(true);

    try {
      const response = await sendChatMessage({
        message: text,
        language: language as Language,
      });

      setMessages((prev) =>
        prev.map((m) =>
          m.id === loadingId
            ? {
                ...m,
                content: response.answer,
                isLoading: false,
                isError: false,
              }
            : m
        )
      );
    } catch (err) {
      let errorText: string;

      if (err instanceof ApiNetworkError) {
        errorText = t(
          "Could not reach the assistant. Please check that the backend server is running.",
          "അസിസ്റ്റന്റിലേക്ക് എത്താൻ കഴിഞ്ഞില്ല. ബാക്കെൻഡ് സെർവർ പ്രവർത്തിക്കുന്നുണ്ടോ എന്ന് പരിശോധിക്കൂ."
        );
      } else if (err instanceof ApiHttpError) {
        errorText =
          err.status === 500
            ? t(
                "The assistant is temporarily unavailable. Please try again in a moment.",
                "അസിസ്റ്റന്റ് താൽക്കാലികമായി ലഭ്യമല്ല. ദയവായി ഒരു നിമിഷം ശേഷം വീണ്ടും ശ്രമിക്കൂ."
              )
            : t(
                `Request error (${err.status}): ${err.detail}`,
                `അഭ്യർത്ഥനാ പിശക് (${err.status}): ${err.detail}`
              );
      } else {
        errorText = t(
          "An unexpected error occurred. Please try again.",
          "ഒരു അപ്രതീക്ഷിത പിശക് സംഭവിച്ചു. ദയവായി വീണ്ടും ശ്രമിക്കൂ."
        );
      }

      setMessages((prev) =>
        prev.map((m) =>
          m.id === loadingId
            ? { ...m, content: errorText, isLoading: false, isError: true }
            : m
        )
      );
    } finally {
      setIsLoading(false);
    }
  }, [inputValue, isLoading, language, t]);

  /* ── Clear conversation ────────────────────────────────────────── */
  function handleClear() {
    setMessages([]);
    setInputValue("");
  }

  /* ── Suggested question click ──────────────────────────────────── */
  function handleSuggestion(text: string) {
    if (isLoading) return;
    setInputValue(text);
  }

  const hasMessages = messages.length > 0;

  return (
    <>
      <Navbar />

      <main
        className="flex flex-col"
        style={{ minHeight: "calc(100vh - 64px)" }}
        aria-label={t("AI Assistant", "AI സഹായി")}
      >
        <Container>
          {/* ── Header ───────────────────────────────────────────── */}
          <div className="pt-8 pb-6 border-b border-[var(--color-border)]">
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <Badge variant="accent">
                    {t("Module 1", "മൊഡ്യൂൾ 1")}
                  </Badge>
                  <Badge variant="muted">
                    {t("AI Preview", "AI പ്രിവ്യൂ")}
                  </Badge>
                </div>
                <h1
                  className={cn(
                    "font-heading font-extrabold text-2xl md:text-3xl tracking-headline uppercase leading-heading text-[var(--color-foreground)]",
                    isML && "font-ml font-bold tracking-normal leading-snug text-2xl"
                  )}
                >
                  {t("Legal Knowledge Base & AI Assistant", "നിയമ അറിവ് കേന്ദ്രവും AI സഹായിയും")}
                </h1>
                <p
                  className={cn(
                    "mt-2 text-sm text-[var(--color-muted)]",
                    isML && "font-ml"
                  )}
                >
                  {t(
                    "Ask questions about consumer rights and complaint procedures in India.",
                    "ഇന്ത്യയിലെ ഉപഭോക്തൃ അവകാശങ്ങളെക്കുറിച്ചും പരാതി നടപടിക്രമങ്ങളെക്കുറിച്ചും ചോദ്യങ്ങൾ ചോദിക്കൂ."
                  )}
                </p>
              </div>

              {/* Clear button — only visible when there are messages */}
              {hasMessages && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleClear}
                  disabled={isLoading}
                  aria-label={t("Clear conversation", "സംഭാഷണം മായ്ക്കൂ")}
                >
                  {t("Clear chat", "ചാറ്റ് മായ്ക്കൂ")}
                </Button>
              )}
            </div>
          </div>

          {/* ── Limitation notice ─────────────────────────────────── */}
          <div
            className={cn(
              "mt-5 p-4 rounded-card",
              "bg-amber-50 border border-amber-200",
              "dark:bg-amber-950/20 dark:border-amber-800/40"
            )}
            role="note"
            aria-label={t("Information about assistant capabilities", "അസിസ്റ്റന്റ് ശേഷി വിവരണം")}
          >
            <div className="flex items-start gap-2.5">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-amber-600 dark:text-amber-400 shrink-0 mt-0.5"
                aria-hidden="true"
              >
                <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                <line x1="12" y1="9" x2="12" y2="13" />
                <line x1="12" y1="17" x2="12.01" y2="17" />
              </svg>
              <div
                className={cn(
                  "text-sm text-amber-800 dark:text-amber-300 leading-relaxed",
                  isML && "font-ml"
                )}
              >
                <strong className="font-semibold">
                  {t("Early Preview — ", "ആദ്യ പ്രിവ്യൂ — ")}
                </strong>
                {t(
                  "This assistant currently uses general AI knowledge and has not yet been connected to our verified legal document database. Responses are not sourced from specific statutes and should not be treated as verified legal information. Always confirm important details through official government sources or a qualified legal professional.",
                  "ഈ അസിസ്റ്റന്റ് ഇപ്പോൾ പൊതു AI അറിവ് ഉപയോഗിക്കുന്നു, ഞങ്ങളുടെ പരിശോധിച്ച നിയമ രേഖകളുടെ ഡേറ്റാബേസുമായി ഇനിയും ബന്ധിപ്പിച്ചിട്ടില്ല. ഉത്തരങ്ങൾ നിർദ്ദിഷ്ട നിയമ വ്യവസ്ഥകളിൽ നിന്ന് ഉറവിടം ചെയ്തതല്ല. ഔദ്യോഗിക ഉറവിടങ്ങളിലൂടെ പ്രധാന വിവരങ്ങൾ സ്ഥിരീകരിക്കൂ."
                )}
              </div>
            </div>
          </div>

          {/* ── Chat area ─────────────────────────────────────────── */}
          <div className="flex flex-col mt-6 pb-8" style={{ minHeight: "400px" }}>

            {/* Empty state — suggested questions */}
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
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                </div>
                <h2
                  className={cn(
                    "font-heading font-extrabold text-lg tracking-headline uppercase leading-heading text-[var(--color-foreground)] mb-2",
                    isML && "font-ml font-bold tracking-normal leading-snug"
                  )}
                >
                  {t("Ask About Consumer Rights", "ഉപഭോക്തൃ അവകാശങ്ങളെക്കുറിച്ച് ചോദിക്കൂ")}
                </h2>
                <p
                  className={cn(
                    "text-sm text-[var(--color-muted)] max-w-sm mb-8",
                    isML && "font-ml"
                  )}
                >
                  {t(
                    "Try one of these suggested questions, or type your own.",
                    "ഈ നിർദ്ദേശിത ചോദ്യങ്ങളിൽ ഒന്ന് ശ്രമിക്കൂ, അല്ലെങ്കിൽ നിങ്ങളുടേത് ടൈപ്പ് ചെയ്യൂ."
                  )}
                </p>

                {/* Suggested question chips */}
                <ul
                  className="flex flex-col gap-2 w-full max-w-lg text-left list-none"
                  aria-label={t("Suggested questions", "നിർദ്ദേശിത ചോദ്യങ്ങൾ")}
                >
                  {SUGGESTED.map((s, i) => (
                    <li key={i}>
                      <button
                        type="button"
                        onClick={() => handleSuggestion(isML ? s.ml : s.en)}
                        disabled={isLoading}
                        className={cn(
                          "w-full text-left px-4 py-3 rounded-card",
                          "text-sm text-[var(--color-foreground)]",
                          "bg-[var(--color-card)] border border-[var(--color-border)]",
                          "hover:border-teal/50 hover:bg-teal/5",
                          "transition-colors duration-fast",
                          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal",
                          "disabled:opacity-50 disabled:cursor-not-allowed",
                          isML && "font-ml"
                        )}
                      >
                        {isML ? s.ml : s.en}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Message list */}
            {hasMessages && (
              <ul
                className="flex flex-col gap-5 py-4 flex-1 list-none"
                aria-label={t("Conversation", "സംഭാഷണം")}
                aria-live="polite"
                aria-atomic="false"
                aria-relevant="additions"
              >
                {messages.map((msg) => (
                  <ChatMessage
                    key={msg.id}
                    message={msg}
                    isML={isML}
                  />
                ))}
                {/* Scroll anchor */}
                <li aria-hidden="true" ref={bottomRef} />
              </ul>
            )}

            {/* Screen-reader loading announcement */}
            {isLoading && (
              <div className="sr-only" aria-live="polite" role="status">
                {t("Assistant is responding…", "അസിസ്റ്റന്റ് പ്രതികരിക്കുന്നു…")}
              </div>
            )}

            {/* ── Input area ──────────────────────────────────────── */}
            <div
              className="sticky bottom-0 pt-4 pb-6 bg-[var(--color-background)]"
              ref={inputAriaRef}
            >
              <ChatInput
                value={inputValue}
                onChange={setInputValue}
                onSubmit={handleSend}
                isLoading={isLoading}
                isML={isML}
                placeholder={
                  isML
                    ? "ഉപഭോക്തൃ അവകാശങ്ങളെക്കുറിച്ച് ഒരു ചോദ്യം ടൈപ്പ് ചെയ്യൂ…"
                    : "Ask a question about consumer rights in India…"
                }
              />

              {/* Disclaimer footer */}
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
