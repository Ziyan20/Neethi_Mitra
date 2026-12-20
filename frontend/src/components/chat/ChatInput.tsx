"use client";

import React, { useRef, useEffect } from "react";
import { cn } from "@/lib/utils";

interface ChatInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  isLoading: boolean;
  placeholder?: string;
  /** Max chars — mirrors backend max_length=5000 */
  maxLength?: number;
  isML?: boolean;
}

const MAX_DEFAULT = 5000;
const MIN_LENGTH = 3;

/**
 * Chat input area with textarea auto-resize, character counter,
 * submit button, and keyboard shortcut (Enter to send, Shift+Enter for newline).
 */
export function ChatInput({
  value,
  onChange,
  onSubmit,
  isLoading,
  placeholder,
  maxLength = MAX_DEFAULT,
  isML = false,
}: ChatInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea up to ~5 lines
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
  }, [value]);

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (canSubmit) onSubmit();
    }
  }

  const trimmed = value.trim();
  const canSubmit = !isLoading && trimmed.length >= MIN_LENGTH && trimmed.length <= maxLength;
  const remaining = maxLength - value.length;
  const nearLimit = remaining < 200;

  return (
    <div
      className={cn(
        "flex flex-col gap-2",
        "p-3 rounded-card",
        "bg-[var(--color-card)] border border-[var(--color-border)]",
        "transition-shadow duration-fast",
        "focus-within:shadow-card-hover focus-within:border-teal/50"
      )}
    >
      <textarea
        ref={textareaRef}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder ?? "Ask a question about consumer rights…"}
        maxLength={maxLength}
        rows={1}
        disabled={isLoading}
        aria-label="Chat message input"
        aria-multiline="true"
        className={cn(
          "w-full resize-none bg-transparent outline-none",
          "text-sm text-[var(--color-foreground)] placeholder:text-[var(--color-muted)]",
          "leading-relaxed min-h-[36px]",
          "disabled:opacity-50 disabled:cursor-not-allowed",
          isML && "font-ml"
        )}
      />

      {/* Controls row */}
      <div className="flex items-center justify-between gap-3">
        {/* Char counter — only shown when approaching limit */}
        <span
          className={cn(
            "text-xs transition-colors duration-fast",
            nearLimit
              ? "text-amber-600 dark:text-amber-400"
              : "text-[var(--color-muted)] opacity-0 select-none",
            value.length > 0 && nearLimit && "opacity-100"
          )}
          aria-live="polite"
          aria-label={`${remaining} characters remaining`}
        >
          {remaining}
        </span>

        <div className="flex items-center gap-2 ml-auto">
          {/* Keyboard hint */}
          <span className="hidden sm:block text-xs text-[var(--color-muted)] select-none">
            Enter to send · Shift+Enter for new line
          </span>

          {/* Send button */}
          <button
            type="button"
            onClick={onSubmit}
            disabled={!canSubmit}
            aria-label={isLoading ? "Sending…" : "Send message"}
            className={cn(
              "flex items-center justify-center",
              "w-8 h-8 rounded-btn",
              "transition-all duration-fast",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-1",
              canSubmit
                ? "bg-teal text-white hover:bg-teal-dark"
                : "bg-[var(--color-border)] text-[var(--color-muted)] cursor-not-allowed opacity-50"
            )}
          >
            {isLoading ? (
              /* Spinner */
              <svg
                className="animate-spin"
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 12a9 9 0 1 1-6.219-8.56" />
              </svg>
            ) : (
              /* Send arrow */
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
