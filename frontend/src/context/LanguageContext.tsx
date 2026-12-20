"use client";

import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  type ReactNode,
} from "react";

export type Language = "en" | "ml";

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  isML: boolean;
  /** Inline translation helper — returns the correct string for the active language. */
  t: (en: string, ml: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = "nm-language";

function isValidLanguage(value: unknown): value is Language {
  return value === "en" || value === "ml";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  // Initialise from localStorage if available; default to "en".
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (isValidLanguage(stored)) return stored;
    }
    return "en";
  });

  // On mount, sync from localStorage in case the initialiser ran during SSR.
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (isValidLanguage(stored) && stored !== language) {
      setLanguageState(stored);
    }
    // Run only once on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem(STORAGE_KEY, lang);
  }, []);

  const t = useCallback(
    (en: string, ml: string) => (language === "ml" ? ml : en),
    [language]
  );

  const isML = language === "ml";

  return (
    <LanguageContext.Provider value={{ language, setLanguage, isML, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used inside <LanguageProvider>");
  }
  return ctx;
}
