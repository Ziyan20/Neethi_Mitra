import React from "react";
import { cn } from "@/lib/utils";
import { Container } from "./Container";

export interface SectionLayoutProps
  extends React.HTMLAttributes<HTMLElement> {
  /** Use a semantic <section> (default) or <div> */
  as?: "section" | "div" | "article";
  /** Apply standard vertical section padding */
  padded?: boolean;
  /** Smaller vertical padding */
  paddedSm?: boolean;
  /** Use prose (narrow) container */
  prose?: boolean;
  /** aria-labelledby id */
  labelledBy?: string;
}

/**
 * Neethi Mitra SectionLayout
 *
 * Wraps content in a full-width outer element + a max-width Container.
 * Handles vertical section spacing and semantic HTML.
 */
export function SectionLayout({
  as: Tag = "section",
  padded = true,
  paddedSm = false,
  prose = false,
  labelledBy,
  className,
  children,
  ...props
}: SectionLayoutProps) {
  return (
    <Tag
      aria-labelledby={labelledBy}
      className={cn(
        padded && "section-spacing",
        paddedSm && "section-spacing-sm",
        className
      )}
      {...props}
    >
      <Container prose={prose}>{children}</Container>
    </Tag>
  );
}
