"use client";

import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

/* ══════════════════════════════════════════════════════════════════════
   DATA
   ══════════════════════════════════════════════════════════════════════ */

const MODULES = [
  {
    id: "assistant",
    number: "01",
    titleEn: "Legal Knowledge Base & AI Assistant",
    titleMl: "നിയമ അറിവ് കേന്ദ്രവും AI സഹായിയും",
    descEn:
      "Ask questions about consumer rights, complaint procedures, and Indian consumer protection law. Answers are grounded in reviewed legal sources and cited transparently.",
    descMl:
      "ഉപഭോക്തൃ അവകാശങ്ങൾ, പരാതി നടപടിക്രമങ്ങൾ, ഇന്ത്യൻ ഉപഭോക്തൃ സംരക്ഷണ നിയമം എന്നിവയെക്കുറിച്ച് ചോദ്യങ്ങൾ ചോദിക്കൂ.",
    statusEn: "Early Preview",
    statusMl: "ആദ്യ പ്രിവ്യൂ",
    href: "/assistant",
  },
  {
    id: "assess",
    number: "02",
    titleEn: "Situation Assessment",
    titleMl: "സ്ഥിതി വിലയിരുത്തൽ",
    descEn:
      "Describe your consumer problem in plain language. The system identifies relevant facts, asks targeted questions, and explains which consumer rights may apply to your situation.",
    descMl:
      "നിങ്ങളുടെ ഉപഭോക്തൃ പ്രശ്‌നം ലളിതമായ ഭാഷയിൽ വിവരിക്കൂ. ബന്ധപ്പെട്ട വസ്തുതകൾ തിരിച്ചറിഞ്ഞ് ഏത് അവകാശങ്ങൾ ബാധകമാകുമെന്ന് വ്യക്തമാക്കുന്നു.",
    statusEn: "Beta",
    statusMl: "ബീറ്റ",
    href: "/assess",
  },
  {
    id: "simplify",
    number: "03",
    titleEn: "Document Simplifier",
    titleMl: "രേഖ ലഘൂകരണം",
    descEn:
      "Upload a consumer-related legal document and receive a plain-language explanation of its key terms, obligations, and implications — in English or Malayalam.",
    descMl:
      "ഒരു ഉപഭോക്തൃ നിയമ രേഖ അപ്‌ലോഡ് ചെയ്യൂ. പ്രധാന നിബന്ധനകൾ, ബാദ്ധ്യതകൾ, പ്രത്യാഘാതങ്ങൾ എന്നിവ ലളിതമായ ഭാഷയിൽ മനസ്സിലാക്കൂ.",
    statusEn: "Coming Soon",
    statusMl: "ഉടൻ വരുന്നു",
  },
  {
    id: "guidance",
    number: "04",
    titleEn: "Action & Procedure Guidance",
    titleMl: "നടപടി & നടപടിക്രമ മാർഗദർശനം",
    descEn:
      "Understand the steps involved in filing a consumer complaint — from gathering evidence to approaching the right Consumer Disputes Redressal Commission.",
    descMl:
      "ഒരു ഉപഭോക്തൃ പരാതി ഫയൽ ചെയ്യുന്നതിനുള്ള നടപടിക്രമങ്ങൾ — തെളിവ് ശേഖരണം മുതൽ ഉചിതമായ ജില്ലാ കമ്മീഷനിൽ എത്തുന്നതുവരെ.",
    statusEn: "Coming Soon",
    statusMl: "ഉടൻ വരുന്നു",
  },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    titleEn: "Describe Your Problem",
    titleMl: "നിങ്ങളുടെ പ്രശ്‌നം വിവരിക്കൂ",
    descEn:
      "Tell Neethi Mitra about your consumer issue in plain language — a defective product, a refused refund, or a service that wasn't delivered.",
    descMl:
      "നിങ്ങളുടെ ഉപഭോക്തൃ പ്രശ്‌നം ലളിതമായ ഭാഷയിൽ Neethi Mitra-യോട് പറയൂ — ഒരു ത്രുടിയുള്ള ഉൽപ്പന്നം, നിരസിക്കപ്പെട്ട റീഫണ്ട്, അല്ലെങ്കിൽ ലഭിക്കാത്ത സേവനം.",
  },
  {
    step: "02",
    titleEn: "Understand Your Rights",
    titleMl: "നിങ്ങളുടെ അവകാശങ്ങൾ മനസ്സിലാക്കൂ",
    descEn:
      "Learn which sections of the Consumer Protection Act, 2019 apply to your situation. Sources are cited so you can verify the information directly.",
    descMl:
      "ഉപഭോക്തൃ സംരക്ഷണ നിയമം, 2019-ന്റെ ഏതൊക്കെ വകുപ്പുകൾ നിങ്ങളുടെ സ്ഥിതിക്ക് ബാധകമാണെന്ന് മനസ്സിലാക്കൂ.",
  },
  {
    step: "03",
    titleEn: "Explore Possible Next Steps",
    titleMl: "അടുത്ത നടപടികൾ പര്യവേക്ഷണം ചെയ്യൂ",
    descEn:
      "Review what evidence to collect, which authority to approach, and what timelines and limits typically apply.",
    descMl:
      "ഏത് തെളിവ് ശേഖരിക്കണം, ഏത് അധികാരിയെ സമീപിക്കണം, ഏത് സമയ പരിധികൾ ബാധകമാണ് എന്ന് മനസ്സിലാക്കൂ.",
  },
  {
    step: "04",
    titleEn: "Access Official Resources",
    titleMl: "ഔദ്യോഗിക വിഭവങ്ങൾ ആക്സസ് ചെയ്യൂ",
    descEn:
      "Connect directly to official government complaint portals — NCH, e-Jagriti, and the Kerala State Consumer Disputes Redressal Commission.",
    descMl:
      "NCH, e-Jagriti, കേരള സംസ്ഥാന ഉപഭോക്തൃ തർക്ക പരിഹാര കമ്മീഷൻ എന്നിവ ഉൾപ്പെടെ ഔദ്യോഗിക സർക്കാർ പോർട്ടലുകളിലേക്ക് നേരിട്ട് കണക്ട് ചെയ്യൂ.",
  },
];

/* ══════════════════════════════════════════════════════════════════════
   SECTION COMPONENTS
   ══════════════════════════════════════════════════════════════════════ */

/* ── Section wrapper ─────────────────────────────────────────────── */
function Section({
  id,
  className,
  children,
  tight = false,
}: {
  id?: string;
  className?: string;
  children: React.ReactNode;
  tight?: boolean;
}) {
  return (
    <section
      id={id}
      className={cn(
        tight ? "section-spacing-sm" : "section-spacing",
        className
      )}
    >
      <Container>{children}</Container>
    </section>
  );
}

/* ── Section label ───────────────────────────────────────────────── */
function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-medium tracking-widest uppercase text-[var(--color-muted)] mb-4">
      {children}
    </p>
  );
}

/* ── Divider ─────────────────────────────────────────────────────── */
function Divider() {
  return <hr className="border-t border-[var(--color-border)]" />;
}

/* ══════════════════════════════════════════════════════════════════════
   PAGE
   ══════════════════════════════════════════════════════════════════════ */

export default function HomePage() {
  const { t, isML } = useLanguage();

  return (
    <>
      {/* ── Navigation ───────────────────────────────────────────── */}
      <Navbar />

      {/* ══════════════════════════════════════════════════════════
          HERO
          ══════════════════════════════════════════════════════════ */}
      <Section id="hero" className="pt-20 pb-24 md:pt-28 md:pb-32" tight>
        <div className="max-w-4xl">
          {/* Eyebrow */}
          <div className="flex items-center gap-3 mb-8">
            <Badge variant="accent">
              {t("Consumer Protection Act, 2019", "ഉപഭോക്തൃ സംരക്ഷണ നിയമം, 2019")}
            </Badge>
            <span className="text-xs text-[var(--color-muted)]">
              {t("India", "ഇന്ത്യ")}
            </span>
          </div>

          {/* Headline */}
          <h1
            className={cn(
              "heading-editorial text-hero mb-6",
              isML && "font-ml tracking-normal leading-snug"
            )}
          >
            {t(
              "KNOW YOUR RIGHTS. TAKE ACTION.",
              "നിങ്ങളുടെ അവകാശങ്ങൾ അറിയൂ. നടപടിയെടുക്കൂ."
            )}
          </h1>

          {/* Sub-headline */}
          <p
            className={cn(
              "text-lg md:text-xl text-[var(--color-muted)] max-w-2xl mb-10 leading-relaxed",
              isML && "font-ml"
            )}
          >
            {t(
              "Understand your consumer rights, make informed decisions, and discover the right steps when something goes wrong — grounded in Indian law.",
              "നിങ്ങളുടെ ഉപഭോക്തൃ അവകാശങ്ങൾ മനസ്സിലാക്കൂ, അറിഞ്ഞ് തീരുമാനങ്ങൾ എടുക്കൂ, കാര്യങ്ങൾ തെറ്റായി പോകുമ്പോൾ ശരിയായ നടപടികൾ കണ്ടെത്തൂ."
            )}
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-3">
            <Button
              variant="primary"
              size="lg"
              href="#modules"
              aria-label={t(
                "Explore the platform modules",
                "പ്ലാറ്റ്ഫോം മൊഡ്യൂളുകൾ പര്യവേക്ഷണം ചെയ്യൂ"
              )}
            >
              {t("Explore Your Rights", "നിങ്ങളുടെ അവകാശങ്ങൾ അന്വേഷിക്കൂ")}
            </Button>
            <Button
              variant="secondary"
              size="lg"
              href="#how-it-works"
              aria-label={t("Learn how Neethi Mitra works", "Neethi Mitra എങ്ങനെ പ്രവർത്തിക്കുന്നു")}
            >
              {t("How It Works", "എങ്ങനെ പ്രവർത്തിക്കുന്നു")}
            </Button>
          </div>
        </div>

        {/* Stat strip */}
        <div className="mt-16 pt-10 border-t border-[var(--color-border)] grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { numEn: "6", numMl: "6", labelEn: "Consumer Rights", labelMl: "ഉപഭോക്തൃ അവകാശങ്ങൾ" },
            { numEn: "2019", numMl: "2019", labelEn: "Act in Force", labelMl: "നിലവിലുള്ള നിയമം" },
            { numEn: "2", numMl: "2", labelEn: "Languages Supported", labelMl: "ഭാഷകൾ" },
            { numEn: "Free", numMl: "സൗജന്യം", labelEn: "To Access", labelMl: "ആക്സസ്" },
          ].map((stat) => (
            <div key={stat.labelEn}>
              <div
                className={cn(
                  "font-heading font-extrabold text-3xl tracking-headline text-[var(--color-foreground)]",
                  isML && "font-ml font-bold tracking-normal"
                )}
              >
                {isML ? stat.numMl : stat.numEn}
              </div>
              <div
                className={cn(
                  "text-sm text-[var(--color-muted)] mt-1",
                  isML && "font-ml"
                )}
              >
                {isML ? stat.labelMl : stat.labelEn}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Divider />

      {/* ══════════════════════════════════════════════════════════
          PLATFORM INTRODUCTION
          ══════════════════════════════════════════════════════════ */}
      <Section id="about">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left — text */}
          <div>
            <SectionLabel>{t("About Neethi Mitra", "Neethi Mitra-യെ കുറിച്ച്")}</SectionLabel>
            <h2
              className={cn(
                "heading-editorial text-section mb-6",
                isML && "font-ml tracking-normal leading-snug"
              )}
            >
              {t("LEGAL INFORMATION FOR EVERY CONSUMER.", "എല്ലാ ഉപഭോക്താവിനും നിയമ വിവരം.")}
            </h2>
            <div
              className={cn(
                "space-y-4 text-base text-[var(--color-muted)] leading-relaxed",
                isML && "font-ml"
              )}
            >
              <p>
                {t(
                  "Neethi Mitra is an AI-powered legal information platform focused exclusively on consumer rights and complaints in India. It is designed to make the Consumer Protection Act, 2019 and related regulations accessible to ordinary people.",
                  "Neethi Mitra ഇന്ത്യയിലെ ഉപഭോക്തൃ അവകാശങ്ങളിലും പരാതികളിലും ശ്രദ്ധ കേന്ദ്രീകരിക്കുന്ന ഒരു AI-ശക്തിയുള്ള നിയമ വിവര പ്ലാറ്റ്ഫോം ആണ്."
                )}
              </p>
              <p>
                {t(
                  "Every piece of information is grounded in reviewed legal sources. The platform helps you understand what the law says — it does not replace a qualified lawyer.",
                  "ഓരോ വിവരവും അവലോകനം ചെയ്ത നിയമ ഉറവിടങ്ങളെ അടിസ്ഥാനമാക്കിയുള്ളതാണ്. ഈ പ്ലാറ്റ്ഫോം ഒരു യോഗ്യതയുള്ള അഭിഭാഷകന്റെ സ്ഥാനം ഏറ്റെടുക്കുന്നില്ല."
                )}
              </p>
              <p>
                {t(
                  "Available in English and Malayalam, it is built to serve consumers across India — with a particular focus on Kerala.",
                  "ഇംഗ്ലീഷിലും മലയാളത്തിലും ലഭ്യമാണ്, ഇന്ത്യയിലുടനീളമുള്ള ഉപഭോക്താക്കൾക്ക് — പ്രത്യേകിച്ച് കേരളത്തിൽ — സേവനം നൽകാൻ നിർമ്മിച്ചിരിക്കുന്നു."
                )}
              </p>
            </div>
          </div>

          {/* Right — what it is / isn't */}
          <div className="space-y-4">
            <SectionLabel>{t("What This Platform Does", "ഈ പ്ലാറ്റ്ഫോം ചെയ്യുന്നത്")}</SectionLabel>
            {[
              {
                icon: "✓",
                accent: true,
                en: "Explains consumer rights under Indian law in plain language",
                ml: "ഇന്ത്യൻ നിയമത്തിന് കീഴിലുള്ള ഉപഭോക്തൃ അവകാശങ്ങൾ ലളിതമായ ഭാഷയിൽ വിശദീകരിക്കുന്നു",
              },
              {
                icon: "✓",
                accent: true,
                en: "Cites the specific legal sections that apply to your query",
                ml: "നിങ്ങളുടെ ചോദ്യത്തിന് ബാധകമായ നിർദ്ദിഷ്ട നിയമ വകുപ്പുകൾ ഉദ്ധരിക്കുന്നു",
              },
              {
                icon: "✓",
                accent: true,
                en: "Guides you through complaint procedures and official channels",
                ml: "പരാതി നടപടിക്രമങ്ങളിലൂടെയും ഔദ്യോഗിക ചാനലുകളിലൂടെയും നിങ്ങളെ നയിക്കുന്നു",
              },
              {
                icon: "✗",
                accent: false,
                en: "Does not provide personal legal advice or represent you",
                ml: "വ്യക്തിഗത നിയമ ഉപദേശം നൽകുകയോ നിങ്ങളെ പ്രതിനിധീകരിക്കുകയോ ചെയ്യുന്നില്ല",
              },
              {
                icon: "✗",
                accent: false,
                en: "Does not guarantee any legal outcome or complaint resolution",
                ml: "ഒരു നിയമ ഫലത്തിനോ പരാതി പരിഹാരത്തിനോ ഗ്യാരൻറി നൽകുന്നില്ല",
              },
              {
                icon: "✗",
                accent: false,
                en: "Does not automatically file complaints on your behalf",
                ml: "നിങ്ങളുടെ പേരിൽ സ്വയമേ പരാതി ഫയൽ ചെയ്യുന്നില്ല",
              },
            ].map((item) => (
              <div
                key={item.en}
                className="flex items-start gap-3 p-4 rounded-card bg-[var(--color-card)] border border-[var(--color-border)]"
              >
                <span
                  className={cn(
                    "text-sm font-bold mt-0.5 shrink-0 w-5 text-center",
                    item.accent ? "text-teal" : "text-[var(--color-muted)]"
                  )}
                  aria-hidden="true"
                >
                  {item.icon}
                </span>
                <span
                  className={cn(
                    "text-sm text-[var(--color-foreground)] leading-relaxed",
                    isML && "font-ml"
                  )}
                >
                  {isML ? item.ml : item.en}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Divider />

      {/* ══════════════════════════════════════════════════════════
          DARK SHOWCASE BAND
          ══════════════════════════════════════════════════════════ */}
      <div className="section-spacing-sm px-6">
        <Container>
          <div className="showcase-band px-8 py-16 md:px-20 md:py-24 text-center">
            <p className="text-xs font-medium tracking-widest uppercase text-[#a8a896] mb-6">
              {t("Consumer Rights Platform", "ഉപഭോക്തൃ അവകാശ പ്ലാറ്റ്ഫോം")}
            </p>
            <h2
              className={cn(
                "heading-editorial text-section text-[#F5F4ED] mb-6 max-w-3xl mx-auto",
                isML && "font-ml tracking-normal leading-snug text-[#F5F4ED]"
              )}
            >
              {t(
                "YOUR RIGHTS. YOUR VOICE. YOUR NEXT STEP.",
                "നിങ്ങളുടെ അവകാശങ്ങൾ. നിങ്ങളുടെ ശബ്ദം. അടുത്ത നടപടി."
              )}
            </h2>
            <p
              className={cn(
                "text-base text-[#a8a896] max-w-xl mx-auto mb-10 leading-relaxed",
                isML && "font-ml"
              )}
            >
              {t(
                "Plain-language guidance for consumer complaints in India, with every answer traced back to an official source.",
                "ഇന്ത്യയിലെ ഉപഭോക്തൃ പരാതികൾക്ക് ലളിതമായ ഭാഷയിൽ മാർഗദർശനം — ഓരോ ഉത്തരവും ഔദ്യോഗിക ഉറവിടത്തിലേക്ക് തിരിച്ചുകൊണ്ടുപോകുന്നു."
              )}
            </p>
            <Button
              variant="accent"
              size="lg"
              href="#modules"
              aria-label={t("See all platform modules", "എല്ലാ മൊഡ്യൂളുകളും കാണൂ")}
            >
              {t("See How We Can Help", "ഞങ്ങൾ എങ്ങനെ സഹായിക്കുമെന്ന് കാണൂ")}
            </Button>
          </div>
        </Container>
      </div>

      <Divider />

      {/* ══════════════════════════════════════════════════════════
          FOUR MODULES
          ══════════════════════════════════════════════════════════ */}
      <Section id="modules">
        <SectionLabel>{t("Platform Modules", "പ്ലാറ്റ്ഫോം മൊഡ്യൂളുകൾ")}</SectionLabel>
        <h2
          className={cn(
            "heading-editorial text-section mb-4 max-w-2xl",
            isML && "font-ml tracking-normal leading-snug"
          )}
        >
          {t("FOUR WAYS TO HELP YOU.", "നിങ്ങളെ സഹായിക്കാൻ നാല് വഴികൾ.")}
        </h2>
        <p
          className={cn(
            "text-base text-[var(--color-muted)] max-w-2xl mb-12 leading-relaxed",
            isML && "font-ml"
          )}
        >
          {t(
            "Each module addresses a specific part of the consumer-rights journey — from understanding the law to taking action.",
            "ഓരോ മൊഡ്യൂളും ഉപഭോക്തൃ അവകാശ യാത്രയുടെ ഒരു നിർദ്ദിഷ്ട ഭാഗം കൈകാര്യം ചെയ്യുന്നു — നിയമം മനസ്സിലാക്കുന്നത് മുതൽ നടപടിയെടുക്കുന്നത് വരെ."
          )}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {MODULES.map((mod) => {
            const cardContent = (
              <>
                <CardHeader>
                  <div className="flex items-start justify-between mb-4">
                    <span
                      className="font-heading font-extrabold text-4xl tracking-headline text-[var(--color-border)] leading-none"
                      aria-hidden="true"
                    >
                      {mod.number}
                    </span>
                    <Badge variant={mod.href ? "accent" : "muted"}>
                      {isML ? mod.statusMl : mod.statusEn}
                    </Badge>
                  </div>
                  <h3
                    className={cn(
                      "font-heading font-extrabold text-xl tracking-headline uppercase leading-heading text-[var(--color-foreground)] mb-3",
                      isML && "font-ml font-bold tracking-normal leading-snug text-lg"
                    )}
                  >
                    {isML ? mod.titleMl : mod.titleEn}
                  </h3>
                </CardHeader>
                <CardBody>
                  <p
                    className={cn(
                      "text-sm text-[var(--color-muted)] leading-relaxed",
                      isML && "font-ml"
                    )}
                  >
                    {isML ? mod.descMl : mod.descEn}
                  </p>
                  {mod.href && (
                    <span
                      className={cn(
                        "inline-flex items-center gap-1 mt-3 text-sm font-medium text-teal",
                        isML && "font-ml"
                      )}
                      aria-hidden="true"
                    >
                      {t("Open →", "തുറക്കൂ →")}
                    </span>
                  )}
                </CardBody>
              </>
            );

            return mod.href ? (
              <Link
                key={mod.id}
                href={mod.href}
                className={cn(
                  "card-base rounded-card-lg block",
                  "hover:-translate-y-0.5 hover:shadow-card-hover",
                  "transition-all duration-normal",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2"
                )}
                aria-label={isML ? mod.titleMl : mod.titleEn}
              >
                {cardContent}
              </Link>
            ) : (
              <Card key={mod.id} hoverable large>
                {cardContent}
              </Card>
            );
          })}
        </div>

        {/* Coming-soon note */}
        <p
          className={cn(
            "mt-8 text-sm text-[var(--color-muted)] text-center",
            isML && "font-ml"
          )}
        >
          {t(
            "All modules are under active development. The platform will become available progressively.",
            "എല്ലാ മൊഡ്യൂളുകളും സജീവമായ വികസനത്തിലാണ്. പ്ലാറ്റ്ഫോം ക്രമേണ ലഭ്യമാകും."
          )}
        </p>
      </Section>

      <Divider />

      {/* ══════════════════════════════════════════════════════════
          HOW IT WORKS
          ══════════════════════════════════════════════════════════ */}
      <Section id="how-it-works">
        <SectionLabel>{t("How It Works", "എങ്ങനെ പ്രവർത്തിക്കുന്നു")}</SectionLabel>
        <h2
          className={cn(
            "heading-editorial text-section mb-4 max-w-2xl",
            isML && "font-ml tracking-normal leading-snug"
          )}
        >
          {t("FROM PROBLEM TO NEXT STEP.", "പ്രശ്‌നം മുതൽ അടുത്ത നടപടി വരെ.")}
        </h2>
        <p
          className={cn(
            "text-base text-[var(--color-muted)] max-w-xl mb-14 leading-relaxed",
            isML && "font-ml"
          )}
        >
          {t(
            "A simple four-step process to help you understand your situation and what you can do about it.",
            "നിങ്ങളുടെ സ്ഥിതി മനസ്സിലാക്കാനും അതേക്കുറിച്ച് എന്ത് ചെയ്യാമെന്ന് അറിയാനും ഒരു ലളിതമായ നാല്-ഘട്ട പ്രക്രിയ."
          )}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {HOW_IT_WORKS.map((step, idx) => (
            <div key={step.step} className="flex flex-col gap-4">
              {/* Step number + connector */}
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-card flex items-center justify-center shrink-0 font-heading font-extrabold text-sm tracking-headline bg-teal text-white"
                  aria-hidden="true"
                >
                  {step.step}
                </div>
                {idx < HOW_IT_WORKS.length - 1 && (
                  <div
                    className="hidden lg:block flex-1 h-px bg-[var(--color-border)]"
                    aria-hidden="true"
                  />
                )}
              </div>
              <div>
                <h3
                  className={cn(
                    "font-heading font-extrabold text-base tracking-headline uppercase leading-heading text-[var(--color-foreground)] mb-2",
                    isML && "font-ml font-bold tracking-normal leading-snug text-base"
                  )}
                >
                  {isML ? step.titleMl : step.titleEn}
                </h3>
                <p
                  className={cn(
                    "text-sm text-[var(--color-muted)] leading-relaxed",
                    isML && "font-ml"
                  )}
                >
                  {isML ? step.descMl : step.descEn}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Divider />

      {/* ══════════════════════════════════════════════════════════
          TRUST & DISCLAIMER
          ══════════════════════════════════════════════════════════ */}
      <Section id="trust" tight>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Trust signals */}
          <div>
            <SectionLabel>{t("Our Approach", "ഞങ്ങളുടെ സമീപനം")}</SectionLabel>
            <h2
              className={cn(
                "heading-editorial text-subsection mb-6",
                isML && "font-ml tracking-normal leading-snug"
              )}
            >
              {t("GROUNDED IN OFFICIAL SOURCES.", "ഔദ്യോഗിക ഉറവിടങ്ങളെ അടിസ്ഥാനമാക്കി.")}
            </h2>
            <div
              className={cn(
                "space-y-4 text-base text-[var(--color-muted)] leading-relaxed",
                isML && "font-ml"
              )}
            >
              <p>
                {t(
                  "Neethi Mitra draws on a curated collection of official legal documents — Acts, Rules, and Regulations published by the Government of India — that have been reviewed and registered for use in this platform.",
                  "Neethi Mitra ഇന്ത്യൻ കേന്ദ്ര സർക്കാർ പ്രസിദ്ധീകരിച്ച ഔദ്യോഗിക നിയമ രേഖകളുടെ — നിയമങ്ങൾ, ചട്ടങ്ങൾ, നിയന്ത്രണങ്ങൾ — ഒരു ക്യൂറേറ്റ് ചെയ്ത ശേഖരത്തെ ആശ്രയിക്കുന്നു."
                )}
              </p>
              <p>
                {t(
                  "Only documents that have been individually reviewed and approved are used to generate answers. The platform will indicate when retrieved source material is available and when it is not.",
                  "വ്യക്തിഗതമായി അവലോകനം ചെയ്ത് അംഗീകരിച്ച രേഖകൾ മാത്രമേ ഉത്തരങ്ങൾ ഉൽപ്പാദിപ്പിക്കാൻ ഉപയോഗിക്കൂ."
                )}
              </p>
              <p>
                {t(
                  "The knowledge base is being built progressively. Not all areas of consumer law are covered at this stage.",
                  "അറിവ് ശേഖരം ക്രമേണ നിർമ്മിക്കപ്പെടുകയാണ്. ഈ ഘട്ടത്തിൽ ഉപഭോക്തൃ നിയമത്തിന്റെ എല്ലാ മേഖലകളും ഉൾക്കൊള്ളിച്ചിട്ടില്ല."
                )}
              </p>
            </div>
          </div>

          {/* Disclaimer card */}
          <div
            className="p-6 md:p-8 rounded-card-lg border border-[var(--color-border)] bg-[var(--color-card)]"
            role="note"
            aria-label={t("Legal disclaimer", "നിയമ നിരാകരണം")}
          >
            <div className="flex items-center gap-2 mb-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-teal shrink-0"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              <span
                className={cn(
                  "text-sm font-semibold text-[var(--color-foreground)]",
                  isML && "font-ml"
                )}
              >
                {t("Important Disclaimer", "പ്രധാന നിരാകരണം")}
              </span>
            </div>
            <ul
              className={cn(
                "space-y-3 text-sm text-[var(--color-muted)] leading-relaxed list-none",
                isML && "font-ml"
              )}
            >
              {[
                {
                  en: "Information on this platform is provided for educational purposes only.",
                  ml: "ഈ പ്ലാറ്റ്ഫോമിലെ വിവരങ്ങൾ വിദ്യാഭ്യാസ ആവശ്യങ്ങൾക്ക് മാത്രമായി നൽകിയിരിക്കുന്നു.",
                },
                {
                  en: "It does not constitute legal advice and does not create a lawyer–client relationship.",
                  ml: "ഇത് നിയമ ഉപദേശം ഉൾക്കൊള്ളുന്നില്ല, അഭിഭാഷക–ക്ലയന്റ് ബന്ധം സൃഷ്ടിക്കുന്നില്ല.",
                },
                {
                  en: "Laws and procedures may change. Verify important procedural details through official sources.",
                  ml: "നിയമങ്ങളും നടപടിക്രമങ്ങളും മാറ്റമുണ്ടായേക്കാം. ഔദ്യോഗിക ഉറവിടങ്ങളിലൂടെ പ്രധാന വിവരങ്ങൾ സ്ഥിരീകരിക്കൂ.",
                },
                {
                  en: "Individual circumstances may require the assistance of a qualified legal professional.",
                  ml: "വ്യക്തിഗത സാഹചര്യങ്ങൾക്ക് ഒരു യോഗ്യതയുള്ള നിയമ വിദഗ്ദ്ധന്റെ സഹായം ആവശ്യമായേക്കാം.",
                },
                {
                  en: "This platform does not guarantee any legal outcome.",
                  ml: "ഈ പ്ലാറ്റ്ഫോം ഒരു നിയമ ഫലത്തിനും ഗ്യാരൻറി നൽകുന്നില്ല.",
                },
              ].map((item) => (
                <li key={item.en} className="flex items-start gap-2">
                  <span
                    className="text-teal mt-1 shrink-0 text-xs"
                    aria-hidden="true"
                  >
                    ◆
                  </span>
                  {isML ? item.ml : item.en}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Divider />

      {/* ══════════════════════════════════════════════════════════
          FOOTER
          ══════════════════════════════════════════════════════════ */}
      <footer
        className="section-spacing-sm"
        role="contentinfo"
      >
        <Container>
          {/* Top row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-[var(--color-border)]">
            {/* Brand */}
            <div>
              <Link
                href="/"
                className="font-heading font-extrabold text-lg tracking-headline uppercase text-[var(--color-foreground)] hover:text-teal transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal rounded-sm"
                aria-label="Neethi Mitra — Home"
              >
                neethi<span className="text-teal">.</span>mitra
              </Link>
              <p
                className={cn(
                  "mt-3 text-sm text-[var(--color-muted)] leading-relaxed max-w-xs",
                  isML && "font-ml"
                )}
              >
                {t(
                  "AI-powered consumer rights information platform for India.",
                  "ഇന്ത്യയ്ക്കുള്ള AI-ശക്തിയുള്ള ഉപഭോക്തൃ അവകാശ വിവര പ്ലാറ്റ്ഫോം."
                )}
              </p>
            </div>

            {/* Platform modules */}
            <div>
              <p
                className={cn(
                  "text-xs font-medium tracking-widest uppercase text-[var(--color-muted)] mb-4",
                  isML && "font-ml tracking-normal"
                )}
              >
                {t("Modules", "മൊഡ്യൂളുകൾ")}
              </p>
              <ul className="space-y-2 list-none">
                {MODULES.map((mod) => (
                  <li key={mod.id}>
                    <span
                      className={cn(
                        "text-sm text-[var(--color-muted)] cursor-default",
                        isML && "font-ml"
                      )}
                      title={t("Coming soon", "ഉടൻ വരുന്നു")}
                    >
                      {isML ? mod.titleMl : mod.titleEn}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Official resources */}
            <div>
              <p
                className={cn(
                  "text-xs font-medium tracking-widest uppercase text-[var(--color-muted)] mb-4",
                  isML && "font-ml tracking-normal"
                )}
              >
                {t("Official Resources", "ഔദ്യോഗിക വിഭവങ്ങൾ")}
              </p>
              <ul className="space-y-2 list-none">
                {[
                  {
                    en: "National Consumer Helpline",
                    ml: "ദേശീയ ഉപഭോക്തൃ സഹായ ലൈൻ",
                    href: "https://consumerhelpline.gov.in",
                  },
                  {
                    en: "e-Jagriti — Consumer Commission",
                    ml: "e-Jagriti — ഉപഭോക്തൃ കമ്മീഷൻ",
                    href: "https://edaakhil.nic.in",
                  },
                  {
                    en: "Department of Consumer Affairs",
                    ml: "ഉപഭോക്തൃ കാര്യ വകുപ്പ്",
                    href: "https://consumeraffairs.gov.in",
                  },
                ].map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        "text-sm text-[var(--color-muted)] hover:text-teal transition-colors duration-fast",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal rounded-sm",
                        isML && "font-ml"
                      )}
                    >
                      {isML ? link.ml : link.en}
                      <span className="sr-only">
                        {t("(opens in new tab)", "(പുതിയ ടാബിൽ തുറക്കുന്നു)")}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom row */}
          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p
              className={cn(
                "text-xs text-[var(--color-muted)]",
                isML && "font-ml"
              )}
            >
              {t(
                "© 2026 Neethi Mitra. For educational purposes only. Not legal advice.",
                "© 2026 Neethi Mitra. വിദ്യാഭ്യാസ ആവശ്യങ്ങൾക്ക് മാത്രം. നിയമ ഉപദേശമല്ല."
              )}
            </p>
            <p
              className={cn(
                "text-xs text-[var(--color-muted)]",
                isML && "font-ml"
              )}
            >
              {t(
                "Focused on Consumer Rights in India",
                "ഇന്ത്യയിലെ ഉപഭോക്തൃ അവകാശങ്ങളിൽ ശ്രദ്ധ കേന്ദ്രീകരിക്കുന്നു"
              )}
            </p>
          </div>
        </Container>
      </footer>
    </>
  );
}
