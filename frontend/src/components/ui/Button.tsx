import React from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "accent";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  asChild?: boolean;
  href?: string;
}

const variantClasses: Record<ButtonVariant, string> = {
  /**
   * Primary — solid ink background, paper text.
   * On dark: solid paper background, ink text.
   */
  primary: [
    "bg-ink text-paper border border-ink",
    "hover:bg-[#2a2a14] hover:border-[#2a2a14]",
    "dark:bg-paper dark:text-ink dark:border-paper",
    "dark:hover:bg-[#deded4] dark:hover:border-[#deded4]",
    "shadow-btn",
  ].join(" "),

  /**
   * Secondary — outlined, transparent background.
   */
  secondary: [
    "bg-transparent text-ink border border-ink",
    "hover:bg-ink hover:text-paper",
    "dark:text-paper dark:border-paper",
    "dark:hover:bg-paper dark:hover:text-ink",
  ].join(" "),

  /**
   * Ghost — no border, subtle hover.
   */
  ghost: [
    "bg-transparent text-ink border border-transparent",
    "hover:bg-card hover:border-border",
    "dark:text-dark-text",
    "dark:hover:bg-dark-card dark:hover:border-dark-border",
  ].join(" "),

  /**
   * Accent — teal CTA button.
   */
  accent: [
    "bg-teal text-white border border-teal",
    "hover:bg-teal-dark hover:border-teal-dark",
    "shadow-btn",
  ].join(" "),
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-sm font-medium tracking-wide",
  md: "px-6 py-3 text-base font-medium tracking-wide",
  lg: "px-8 py-4 text-lg font-medium tracking-wide",
};

/**
 * Neethi Mitra Button
 *
 * Variants: primary | secondary | ghost | accent
 * Sizes: sm | md | lg
 *
 * Renders an <a> when href is provided, otherwise a <button>.
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      className,
      href,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const baseClasses = cn(
      // Reset
      "inline-flex items-center justify-center gap-2",
      // Shape
      "rounded-btn",
      // Font
      "font-body font-medium leading-none whitespace-nowrap",
      // Transition
      "transition-all duration-normal ease-smooth",
      // Focus
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2",
      // Disabled
      disabled && "opacity-50 pointer-events-none cursor-not-allowed",
      // Variant + size
      variantClasses[variant],
      sizeClasses[size],
      className
    );

    if (href) {
      return (
        <a href={href} className={baseClasses}>
          {children}
        </a>
      );
    }

    return (
      <button ref={ref} className={baseClasses} disabled={disabled} {...props}>
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
