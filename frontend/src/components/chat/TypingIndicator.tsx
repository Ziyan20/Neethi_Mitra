import { cn } from "@/lib/utils";

/**
 * Animated three-dot indicator shown while the assistant is generating a response.
 * Purely decorative — hidden from screen readers (the loading text in the parent
 * provides the accessible announcement).
 */
export function TypingIndicator({ className }: { className?: string }) {
  return (
    <div
      className={cn("flex items-center gap-1.5 px-1 py-0.5", className)}
      aria-hidden="true"
    >
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="w-2 h-2 rounded-full bg-[var(--color-muted)] opacity-60"
          style={{
            animation: "typing-bounce 1.2s ease-in-out infinite",
            animationDelay: `${i * 0.2}s`,
          }}
        />
      ))}

      {/* Keyframes injected via style tag — avoids adding a new CSS file */}
      <style>{`
        @keyframes typing-bounce {
          0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
          30%            { transform: translateY(-6px); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
