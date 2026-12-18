"use client";

import { useState } from "react";
import { TextReveal } from "@/components/TextReveal";

interface FaqItem {
  question: string;
  answer: string;
}

const FAQS: FaqItem[] = [
  {
    question: "Are my exact routes and personal prayer notes kept private?",
    answer:
      "Yes. Your exact walking routes and personal prayer notes remain private to you. Public pages and group summaries only display combined totals—like total walks, distance, and participation—without revealing individual details.",
  },
  {
    question: "How can churches and pastors use RevivalStep?",
    answer:
      "Churches can create dedicated prayer-walk events, invite members, organise groups by church, city, or country, and encourage youth groups and prayer networks to pray together regularly.",
  },
  {
    question: "How are shared prayer requests and testimonies handled?",
    answer:
      "Prayer requests go through appropriate review and privacy controls before being shared, and members have a dedicated space to record and celebrate testimonies of answered prayer.",
  },
  {
    question: "Which regions and languages are supported?",
    answer:
      "We are starting with a local church pilot in English, then expanding to churches and Christian communities across the UK, Europe, America, India, and beyond with multi-language support.",
  },
  {
    question: "How can our church or community join the early pilot?",
    answer:
      "Enter your email in the waitlist form above or below. We are onboarding initial pilot churches and prayer networks first to gather feedback and shape the experience together.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="mx-auto w-full max-w-3xl bg-black px-5 py-16 "
    >
      {/* Centered Header */}
      <div className="mx-auto max-w-xl text-center">
        <TextReveal delay={0}>
          <p className="text-xs font-medium tracking-wide text-blue-400">FAQ</p>
        </TextReveal>
        <TextReveal delay={100}>
          <h2 className="heading-spotlight mt-2.5 font-display text-3xl font-medium tracking-[-0.03em] sm:text-4xl">
            Frequently asked questions
          </h2>
        </TextReveal>
      </div>

      {/* Accordion List */}
      <div className="mt-12 space-y-3">
        {FAQS.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={item.question}
              className="rounded-[20px] bg-[#121214] transition-colors"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left"
              >
                <span className="font-display text-sm font-medium text-white sm:text-base">
                  {item.question}
                </span>
                <span
                  aria-hidden="true"
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors ${isOpen
                    ? "bg-[#0015ff] text-white"
                    : "bg-white/[0.06] text-zinc-400"
                    }`}
                >
                  <svg
                    viewBox="0 0 16 16"
                    className={`h-3.5 w-3.5 transition-transform duration-300 ${isOpen ? "rotate-45" : ""
                      }`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <path d="M8 3v10M3 8h10" strokeLinecap="round" />
                  </svg>
                </span>
              </button>

              {isOpen && (
                <div className="px-6 pb-5 text-sm leading-relaxed text-zinc-400">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
