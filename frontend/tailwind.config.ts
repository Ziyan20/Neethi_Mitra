import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      /* ─── Colour tokens ─────────────────────────────────────────────── */
      colors: {
        // Light theme
        paper:    "#F5F4ED",
        ink:      "#161605",
        teal:     "#3ea094",
        "teal-dark": "#2d7a70",
        muted:    "#5d5d4c",
        border:   "#d9d7c9",
        card:     "#ebeadf",

        // Dark theme
        "dark-bg":     "#161605",
        "dark-text":   "#F5F4ED",
        "dark-muted":  "#a8a896",
        "dark-border": "#34341f",
        "dark-card":   "#222210",

        // Semantic aliases via CSS vars (used by components)
        background:  "var(--color-background)",
        foreground:  "var(--color-foreground)",
        "text-muted": "var(--color-muted)",
        "card-bg":   "var(--color-card)",
        accent:      "var(--color-accent)",
        "border-color": "var(--color-border)",
      },

      /* ─── Typography ────────────────────────────────────────────────── */
      fontFamily: {
        // Inter Tight for headlines
        heading: ["var(--font-inter-tight)", "Inter Tight", "sans-serif"],
        // Inter for body
        body:    ["var(--font-inter)", "Inter", "sans-serif"],
        // Noto Sans Malayalam for Malayalam text
        malayalam: ["var(--font-noto-malayalam)", "Noto Sans Malayalam", "sans-serif"],
      },
      fontSize: {
        // Hero uses CSS clamp in component; this is for other sizes
        "2xs": ["11px", { lineHeight: "1.4" }],
        xs:    ["13px", { lineHeight: "1.4" }],
        sm:    ["15px", { lineHeight: "1.5" }],
        base:  ["17px", { lineHeight: "1.55" }],
        lg:    ["19px", { lineHeight: "1.5" }],
        xl:    ["22px", { lineHeight: "1.4" }],
        "2xl": ["28px", { lineHeight: "1.25" }],
        "3xl": ["36px", { lineHeight: "1.1" }],
        "4xl": ["48px", { lineHeight: "1.0" }],
        "5xl": ["64px", { lineHeight: "0.95" }],
        "6xl": ["80px", { lineHeight: "0.92" }],
        "7xl": ["96px", { lineHeight: "0.90" }],
      },
      fontWeight: {
        normal: "400",
        medium: "500",
        semibold: "600",
        bold: "700",
        extrabold: "800",
      },
      letterSpacing: {
        tighter:  "-0.05em",
        headline: "-0.035em",   // brand headline tracking
        tight:    "-0.02em",
        normal:   "0em",
        wide:     "0.02em",
        widest:   "0.08em",
      },
      lineHeight: {
        none:     "1",
        display:  "0.9",        // editorial hero
        heading:  "1.05",
        snug:     "1.25",
        normal:   "1.55",       // body
        relaxed:  "1.65",
      },

      /* ─── Spacing ───────────────────────────────────────────────────── */
      spacing: {
        section: "88px",        // vertical section gap
        "section-sm": "56px",
      },
      maxWidth: {
        content: "1200px",
        prose:   "680px",
      },
      padding: {
        page: "24px",           // horizontal page padding
      },

      /* ─── Border radius ─────────────────────────────────────────────── */
      borderRadius: {
        btn:     "6px",
        card:    "12px",
        "card-lg": "14px",
        badge:   "4px",
      },

      /* ─── Transitions ───────────────────────────────────────────────── */
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.4, 0, 0.2, 1)",
      },
      transitionDuration: {
        fast:   "150ms",
        normal: "250ms",
        slow:   "400ms",
      },

      /* ─── Box shadow ────────────────────────────────────────────────── */
      boxShadow: {
        card:   "0 1px 4px 0 rgba(22,22,5,0.08)",
        "card-hover": "0 4px 16px 0 rgba(22,22,5,0.12)",
        btn:    "0 1px 2px 0 rgba(22,22,5,0.10)",
      },
    },
  },
  plugins: [],
};

export default config;
