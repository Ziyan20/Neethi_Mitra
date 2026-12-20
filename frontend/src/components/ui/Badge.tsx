import React from "react";
import { cn } from "@/lib/utils";

export type BadgeVariant = "default" | "accent" | "muted" | "outline";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const variantClasses: Record<BadgeVariant, string> = {
  default:  "bg-card text-ink border border-border dark:bg-dark-card dark:text-dark-text dark:border-dark-border",
  accent:   "bg-teal/10 text-teal border border-teal/30",
  muted:    "bg-card text-muted border border-border dark:bg-dark-card dark:text-dark-muted dark:border-dark-border",
  outline:  "bg-transparent text-ink border border-ink dark:text-dark-text dark:border-dark-border",
};

/**
 * Neethi Mitra Badge
 *
 * Small label chip for status, categories, section labels etc.
 */
export function Badge({
  variant = "default",
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1",
        "px-2.5 py-1",
        "text-xs font-medium leading-none",
        "rounded-badge",
        variantClasses[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
