"use client";

import { ThemeProvider } from "next-themes";
import { LanguageProvider } from "./LanguageContext";
import type { ReactNode } from "react";

interface ProvidersProps {
  children: ReactNode;
}

/**
 * Root provider tree.
 * ThemeProvider (next-themes) manages light/dark via the "class" strategy,
 * which adds/removes the "dark" class on <html>.
 * LanguageProvider manages en/ml selection.
 */
export function Providers({ children }: ProvidersProps) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="light"
      enableSystem={false}
      disableTransitionOnChange={false}
    >
      <LanguageProvider>{children}</LanguageProvider>
    </ThemeProvider>
  );
}
