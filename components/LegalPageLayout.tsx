import Link from "next/link";
import type { ReactNode } from "react";
import { FooterSection } from "@/components/FooterSection";
import { Navbar } from "@/components/Navbar";

export interface LegalSection {
  id: string;
  title: string;
  content: ReactNode;
}

interface LegalPageLayoutProps {
  eyebrow: string;
  title: string;
  description: string;
  lastUpdated: string;
  activePath: "/terms" | "/privacy" | "/return-policy";
  sections: LegalSection[];
}

const POLICY_TABS = [
  { label: "Terms & Conditions", href: "/terms" as const },
  { label: "Privacy Policy", href: "/privacy" as const },
  { label: "Return & Refund Policy", href: "/return-policy" as const },
];

export function LegalPageLayout({
  eyebrow,
  title,
  description,
  lastUpdated,
  activePath,
  sections,
}: LegalPageLayoutProps) {
  return (
    <div className="min-h-screen bg-black px-3 text-foreground">
      <Navbar />

      <main>
        {/* Top Hero Banner with Both-Side Blue Gradient */}
        <section className="hero-atmosphere relative flex w-full flex-col items-center overflow-hidden rounded-b-[36px] px-5 pt-32 pb-16 text-center sm:rounded-b-[48px] sm:px-8 sm:pt-40 sm:pb-20">
          <div className="mx-auto flex w-full max-w-4xl flex-col items-center">
            {/* Eyebrow Pill */}
            <div className="mb-6 flex items-center justify-center gap-3">
              <span
                aria-hidden="true"
                className="eyebrow-line-left h-px w-10 sm:w-16"
              />
              <span className="glass-pill rounded-full border-0 px-4 py-1.5 text-xs font-medium tracking-wide text-blue-200">
                {eyebrow}
              </span>
              <span
                aria-hidden="true"
                className="eyebrow-line-right h-px w-10 sm:w-16"
              />
            </div>

            <h1 className="heading-spotlight font-display text-4xl font-medium tracking-[-0.03em] leading-[1.08] sm:text-5xl md:text-6xl">
              {title}
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base">
              {description}
            </p>

            <p className="mt-4 text-xs font-medium text-zinc-400">
              Last updated: <span className="text-zinc-200">{lastUpdated}</span>
            </p>

            {/* Policy Switcher Pills */}
            <nav
              aria-label="Legal documents"
              className="mt-8 flex flex-wrap items-center justify-center gap-2.5"
            >
              {POLICY_TABS.map((tab) => {
                const isActive = tab.href === activePath;
                return (
                  <Link
                    key={tab.href}
                    href={tab.href}
                    className={`rounded-full px-4 py-2 text-xs font-medium transition-all ${isActive
                      ? "bg-[#0015ff] text-white "
                      : "bg-white/[0.06] text-zinc-300 hover:bg-white/[0.1] hover:text-white"
                      }`}
                  >
                    {tab.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        </section>

        {/* Detailed Policy Cards */}
        <section className="mx-auto w-full max-w-4xl px-4 py-16 sm:px-8 sm:py-24">
          <div className="space-y-6">
            {sections.map((section, idx) => (
              <article
                key={section.id}
                id={section.id}
                className="scroll-mt-28 rounded-[28px] bg-[#101013] p-6 sm:p-8"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0015ff]/15 text-xs font-semibold text-blue-400">
                    {idx + 1}
                  </span>
                  <h2 className="font-display text-xl font-medium tracking-[-0.02em] text-white sm:text-2xl">
                    {section.title}
                  </h2>
                </div>
                <div className="mt-4 space-y-3 text-sm leading-relaxed text-zinc-300 sm:text-[15px]">
                  {section.content}
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <FooterSection />
    </div>
  );
}
