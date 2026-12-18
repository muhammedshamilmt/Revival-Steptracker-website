"use client";

import { useState } from "react";
import { TextReveal } from "@/components/TextReveal";

interface TestimonialItem {
  quote: string;
  name: string;
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      '"Hosting our church prayer-walk event brought youth and families together across our whole neighborhood."',
    name: "Pastor Samuel · London, UK",
  },
  {
    quote:
      '"I love that my exact walking route and prayer notes stay private while we still celebrate combined city totals."',
    name: "Hannah Mercer · Austin, USA",
  },
  {
    quote:
      '"Daily Bible verses and shared prayer topics give our local prayer network a clear rhythm every morning."',
    name: "Priya Nair · Bengaluru, India",
  },
  {
    quote:
      '"Reading testimonies of answered prayer from nearby churches has encouraged our entire group to keep walking."',
    name: "Lukas Weber · Berlin, Europe",
  },
  {
    quote:
      '"Simple, respectful moderation on shared prayer requests builds real trust across our congregation."',
    name: "Rachel Thomas · Manchester, UK",
  },
  {
    quote:
      '"Prayer walking used to feel occasional—now it is a shared weekly habit across our campus."',
    name: "David Kim · Toronto, Canada",
  },
];

export function TestimonialsSection() {
  const [startIndex, setStartIndex] = useState(0);

  const visibleTestimonials = [0, 1, 2].map(
    (offset) => TESTIMONIALS[(startIndex + offset) % TESTIMONIALS.length]
  );

  const handlePrev = () => {
    setStartIndex(
      (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
    );
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <section
      id="testimonials"
      className="mx-auto w-full max-w-5xl bg-black px-5 py-24 sm:px-8 sm:py-32"
    >
      {/* Centered Header */}
      <div className="mx-auto max-w-xl text-center">
        <TextReveal delay={0}>
          <p className="text-xs font-medium tracking-wide text-blue-400">
            Hear from the people
          </p>
        </TextReveal>
        <TextReveal delay={100}>
          <h2 className="heading-spotlight mt-2.5 font-display text-3xl font-medium tracking-[-0.03em] sm:text-4xl">
            Loved by thousands of users
          </h2>
        </TextReveal>
      </div>

      {/* 3-Column Testimonial Cards */}
      <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
        {visibleTestimonials.map((item) => (
          <article
            key={item.name}
            className="flex min-h-[280px] flex-col items-center justify-between rounded-[24px] bg-[#121214] px-7 py-10 text-center"
          >
            {/* 5 Theme-Blue Stars */}
            <div
              aria-label="5 out of 5 stars"
              className="flex items-center justify-center gap-1 text-[#2563eb]"
            >
              {Array.from({ length: 5 }).map((_, idx) => (
                <svg
                  key={idx}
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  className="h-4 w-4"
                  fill="currentColor"
                >
                  <path d="M9.05 2.93c.3-.92 1.6-.92 1.9 0l1.29 3.96a1 1 0 0 0 .95.69h4.17c.97 0 1.37 1.24.59 1.81l-3.37 2.45a1 1 0 0 0-.36 1.12l1.29 3.96c.3.92-.76 1.69-1.54 1.12l-3.38-2.45a1 1 0 0 0-1.18 0l-3.38 2.45c-.78.57-1.84-.2-1.54-1.12l1.29-3.96a1 1 0 0 0-.36-1.12L2.05 9.39c-.78-.57-.38-1.81.59-1.81h4.17a1 1 0 0 0 .95-.69l1.29-3.96Z" />
                </svg>
              ))}
            </div>

            <p className="my-6 max-w-[26ch] text-sm leading-relaxed text-zinc-200 sm:text-[15px]">
              {item.quote}
            </p>

            <p className="text-xs font-medium text-zinc-500">{item.name}</p>
          </article>
        ))}
      </div>

      {/* Bottom Prev / Next Buttons */}
      <div className="mt-10 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous testimonial"
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#18181b] text-zinc-300 transition-colors hover:bg-[#0015ff] hover:text-white"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <path
              d="M10 12 6 8l4-4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next testimonial"
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#18181b] text-zinc-300 transition-colors hover:bg-[#0015ff] hover:text-white"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <path
              d="m6 12 4-4-4-4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </section>
  );
}
