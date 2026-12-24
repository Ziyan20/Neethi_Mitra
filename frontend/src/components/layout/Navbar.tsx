"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";
import { Container } from "./Container";

/* ── Module nav links ──────────────────────────────────────────────── */
interface NavLink {
  labelEn: string;
  labelMl: string;
  href: string;
  /** Routes that are not yet implemented get a coming-soon tooltip */
  comingSoon?: boolean;
}

const NAV_LINKS: NavLink[] = [
  {
    labelEn: "AI Assistant",
    labelMl: "AI സഹായി",
    href: "/assistant",
    comingSoon: false,   // Phase 4 Task 2 — page implemented
  },
  {
    labelEn: "Assess My Issue",
    labelMl: "പ്രശ്‌നം വിലയിരുത്തൂ",
    href: "/assess",
    comingSoon: false,
  },
  {
    labelEn: "Document Simplifier",
    labelMl: "രേഖ ലഘൂകരണം",
    href: "/simplify",
    comingSoon: true,
  },
  {
    labelEn: "Guidance",
    labelMl: "മാർഗനിർദ്ദേശം",
    href: "/guidance",
    comingSoon: true,
  },
];

/* ── SunIcon / MoonIcon ────────────────────────────────────────────── */
function SunIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

/* ── Navbar ────────────────────────────────────────────────────────── */
export function Navbar() {
  const { resolvedTheme, setTheme } = useTheme();
  const { language, setLanguage, isML, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Avoid hydration mismatch for theme icon
  useEffect(() => setMounted(true), []);

  const isDark = resolvedTheme === "dark";

  function toggleTheme() {
    setTheme(isDark ? "light" : "dark");
  }

  // Close mobile menu on route change (page navigation)
  useEffect(() => {
    setMobileOpen(false);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50",
        "border-b border-[var(--color-border)]",
        "bg-[var(--color-background)]",
        "transition-colors duration-200"
      )}
      role="banner"
    >
      <Container>
        <nav
          className="flex items-center justify-between h-16"
          aria-label={t("Main navigation", "പ്രധാന നാവിഗേഷൻ")}
        >
          {/* ── Logo ─────────────────────────────────────── */}
          <Link
            href="/"
            className="font-heading font-extrabold text-lg tracking-headline uppercase leading-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 rounded-sm"
            aria-label="Neethi Mitra — Home"
          >
            neethi<span className="text-teal">.</span>mitra
          </Link>

          {/* ── Desktop nav links ─────────────────────── */}
          <ul
            className="hidden md:flex items-center gap-1 list-none"
            role="list"
          >
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                {link.comingSoon ? (
                  <span
                    title={t("Coming soon", "ഉടൻ വരുന്നു")}
                    className={cn(
                      "px-3 py-2 rounded-btn text-sm font-medium",
                      "text-[var(--color-muted)] cursor-default",
                      "transition-colors duration-fast"
                    )}
                    aria-disabled="true"
                  >
                    {isML ? link.labelMl : link.labelEn}
                  </span>
                ) : (
                  <Link
                    href={link.href}
                    className={cn(
                      "px-3 py-2 rounded-btn text-sm font-medium",
                      "text-[var(--color-foreground)]",
                      "hover:bg-[var(--color-card)]",
                      "transition-colors duration-fast",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal"
                    )}
                  >
                    {isML ? link.labelMl : link.labelEn}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          {/* ── Controls ────────────────────────────────── */}
          <div className="flex items-center gap-2">
            {/* Language toggle */}
            <div
              role="group"
              aria-label={t("Language selector", "ഭാഷ തിരഞ്ഞെടുക്കൽ")}
              className={cn(
                "hidden sm:flex items-center",
                "rounded-btn border border-[var(--color-border)]",
                "overflow-hidden text-sm"
              )}
            >
              <button
                onClick={() => setLanguage("en")}
                aria-pressed={language === "en"}
                className={cn(
                  "px-3 py-1.5 font-medium transition-colors duration-fast",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal",
                  language === "en"
                    ? "bg-ink text-paper dark:bg-paper dark:text-ink"
                    : "text-[var(--color-muted)] hover:text-[var(--color-foreground)]"
                )}
              >
                EN
              </button>
              <button
                onClick={() => setLanguage("ml")}
                aria-pressed={language === "ml"}
                className={cn(
                  "px-3 py-1.5 font-ml font-medium transition-colors duration-fast",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal",
                  language === "ml"
                    ? "bg-ink text-paper dark:bg-paper dark:text-ink"
                    : "text-[var(--color-muted)] hover:text-[var(--color-foreground)]"
                )}
              >
                മലയാളം
              </button>
            </div>

            {/* Theme toggle */}
            {mounted && (
              <button
                onClick={toggleTheme}
                aria-label={
                  isDark
                    ? t("Switch to light theme", "ലൈറ്റ് തീം ഉപയോഗിക്കൂ")
                    : t("Switch to dark theme", "ഡാർക്ക് തീം ഉപയോഗിക്കൂ")
                }
                className={cn(
                  "p-2 rounded-btn",
                  "border border-[var(--color-border)]",
                  "text-[var(--color-foreground)]",
                  "hover:bg-[var(--color-card)]",
                  "transition-colors duration-fast",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal"
                )}
              >
                {isDark ? <SunIcon /> : <MoonIcon />}
              </button>
            )}

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileOpen((o) => !o)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={
                mobileOpen
                  ? t("Close menu", "മെനു അടയ്ക്കൂ")
                  : t("Open menu", "മെനു തുറക്കൂ")
              }
              className={cn(
                "md:hidden p-2 rounded-btn",
                "border border-[var(--color-border)]",
                "text-[var(--color-foreground)]",
                "hover:bg-[var(--color-card)]",
                "transition-colors duration-fast",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal"
              )}
            >
              {mobileOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </nav>
      </Container>

      {/* ── Mobile drawer ──────────────────────────────────────────── */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className={cn(
            "md:hidden border-t border-[var(--color-border)]",
            "bg-[var(--color-background)]"
          )}
        >
          <Container>
            <div className="py-4 flex flex-col gap-1">
              {/* Language toggle — mobile */}
              <div
                role="group"
                aria-label={t("Language selector", "ഭാഷ തിരഞ്ഞെടുക്കൽ")}
                className="flex items-center rounded-btn border border-[var(--color-border)] overflow-hidden text-sm w-fit mb-3"
              >
                <button
                  onClick={() => setLanguage("en")}
                  aria-pressed={language === "en"}
                  className={cn(
                    "px-4 py-2 font-medium transition-colors duration-fast",
                    language === "en"
                      ? "bg-ink text-paper dark:bg-paper dark:text-ink"
                      : "text-[var(--color-muted)]"
                  )}
                >
                  EN
                </button>
                <button
                  onClick={() => setLanguage("ml")}
                  aria-pressed={language === "ml"}
                  className={cn(
                    "px-4 py-2 font-ml font-medium transition-colors duration-fast",
                    language === "ml"
                      ? "bg-ink text-paper dark:bg-paper dark:text-ink"
                      : "text-[var(--color-muted)]"
                  )}
                >
                  മലയാളം
                </button>
              </div>

              {/* Nav links — mobile */}
              {NAV_LINKS.map((link) => (
                <div key={link.href}>
                  {link.comingSoon ? (
                    <span
                      className="block px-3 py-2.5 rounded-btn text-sm font-medium text-[var(--color-muted)] cursor-default"
                      aria-disabled="true"
                    >
                      {isML ? link.labelMl : link.labelEn}
                      <span className="ml-2 text-xs opacity-60">
                        {t("(coming soon)", "(ഉടൻ)")}
                      </span>
                    </span>
                  ) : (
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="block px-3 py-2.5 rounded-btn text-sm font-medium text-[var(--color-foreground)] hover:bg-[var(--color-card)] transition-colors duration-fast"
                    >
                      {isML ? link.labelMl : link.labelEn}
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
