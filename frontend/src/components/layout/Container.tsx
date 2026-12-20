import React from "react";
import { cn } from "@/lib/utils";

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Narrower prose width for text-heavy sections */
  prose?: boolean;
}

/**
 * Page-width container.
 * max-width: 1200px, horizontal padding: 24px, centred.
 */
export function Container({
  prose = false,
  className,
  children,
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn(
        "page-container",
        prose && "max-w-prose",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
