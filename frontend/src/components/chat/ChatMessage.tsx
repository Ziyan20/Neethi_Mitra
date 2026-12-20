import React from "react";
import { cn } from "@/lib/utils";
import { TypingIndicator } from "./TypingIndicator";

export type MessageRole = "user" | "assistant";

export interface Message {
  id: string;
  role: MessageRole;
  content: string;
  language: "en" | "ml";
  /** ISO timestamp string */
  timestamp: string;
  /** True while the assistant is still generating */
  isLoading?: boolean;
  /** Set when the request failed */
  isError?: boolean;
}

interface ChatMessageProps {
  message: Message;
  isML?: boolean;
}

/**
 * Renders a single chat message bubble.
 *
 * User messages: right-aligned, ink/paper background.
 * Assistant messages: left-aligned, card background.
 * Loading state: shows TypingIndicator in an assistant bubble.
 * Error state: shows an error notice inside the assistant bubble.
 */
export function ChatMessage({ message, isML = false }: ChatMessageProps) {
  const isUser = message.role === "user";
  const isAssistant = message.role === "assistant";

  return (
    <div
      className={cn(
        "flex w-full",
        isUser ? "justify-end" : "justify-start"
      )}
      /* Each message is a listitem — the parent <ul> provides list semantics */
      role="listitem"
    >
      {/* Avatar dot — assistant only */}
      {isAssistant && (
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
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        </div>
      )}

      {/* Bubble */}
      <div
        className={cn(
          "max-w-[80%] md:max-w-[70%] rounded-card px-4 py-3",
          "text-sm leading-relaxed break-words",
          isUser && [
            "bg-ink text-paper",
            "dark:bg-paper dark:text-ink",
            "rounded-tr-sm",
          ],
          isAssistant && [
            "bg-[var(--color-card)] text-[var(--color-foreground)]",
            "border border-[var(--color-border)]",
            "rounded-tl-sm",
          ],
          isAssistant && message.isError && [
            "bg-red-50 border-red-200 text-red-800",
            "dark:bg-red-950/30 dark:border-red-800/50 dark:text-red-300",
          ],
          isML && "font-ml"
        )}
      >
        {/* Loading state */}
        {message.isLoading && isAssistant ? (
          <TypingIndicator />
        ) : message.isError ? (
          /* Error state */
          <div className="flex items-start gap-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="shrink-0 mt-0.5"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            <span>{message.content}</span>
          </div>
        ) : (
          /* Normal content — preserve line breaks */
          <div
            className="whitespace-pre-wrap"
            /* content is plain text from Gemini — no HTML injection risk */
          >
            {message.content}
          </div>
        )}
      </div>

      {/* Timestamp — visually hidden, available to screen readers */}
      <span className="sr-only">
        {new Date(message.timestamp).toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        })}
      </span>
    </div>
  );
}
