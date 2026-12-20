import type { Metadata, Viewport } from "next";
import {
  Inter,
  Inter_Tight,
  Noto_Sans_Malayalam,
} from "next/font/google";
import { Providers } from "@/context/Providers";
import "./globals.css";

/* ── Google Fonts ──────────────────────────────────────────────────── */

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
  weight: ["700", "800"],
});

const notoMalayalam = Noto_Sans_Malayalam({
  subsets: ["malayalam"],
  variable: "--font-noto-malayalam",
  display: "swap",
  weight: ["400", "500", "700"],
});

/* ── Metadata ──────────────────────────────────────────────────────── */

export const metadata: Metadata = {
  title: {
    default: "Neethi Mitra — Know Your Consumer Rights",
    template: "%s | Neethi Mitra",
  },
  description:
    "Understand your consumer rights in India. AI-powered legal information and guidance in English and Malayalam.",
  keywords: [
    "consumer rights India",
    "consumer protection act 2019",
    "legal information",
    "NCH",
    "consumer complaint",
    "Kerala consumer rights",
    "Malayalam legal help",
  ],
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName: "Neethi Mitra",
    title: "Neethi Mitra — Know Your Consumer Rights",
    description:
      "AI-powered consumer rights information platform for India, in English and Malayalam.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F5F4ED" },
    { media: "(prefers-color-scheme: dark)", color: "#161605" },
  ],
};

/* ── Root Layout ───────────────────────────────────────────────────── */

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      /* next-themes injects class="dark" or class="light" here */
      suppressHydrationWarning
    >
      <body
        className={[
          inter.variable,
          interTight.variable,
          notoMalayalam.variable,
          "font-body antialiased",
          "bg-[var(--color-background)] text-[var(--color-foreground)]",
        ].join(" ")}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
