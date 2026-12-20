import React from "react";
import { cn } from "@/lib/utils";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Adds a subtle lift on hover */
  hoverable?: boolean;
  /** Use the larger 14px border radius */
  large?: boolean;
  /** Dark card for use inside showcase bands */
  dark?: boolean;
}

/**
 * Neethi Mitra Card
 *
 * Respects CSS custom properties so it adapts to light/dark themes.
 */
export function Card({
  hoverable = false,
  large = false,
  dark = false,
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "card-base",
        // Radius
        large ? "rounded-card-lg" : "rounded-card",
        // Hoverable
        hoverable && "cursor-pointer hover:-translate-y-0.5",
        // Dark override
        dark && "bg-dark-card border-dark-border text-dark-text",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

/* ── Sub-components ──────────────────────────────────────────────── */

export function CardHeader({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("p-6 pb-0", className)} {...props}>
      {children}
    </div>
  );
}

export function CardBody({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("p-6", className)} {...props}>
      {children}
    </div>
  );
}

export function CardFooter({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "px-6 pb-6 pt-0 flex items-center gap-3",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
