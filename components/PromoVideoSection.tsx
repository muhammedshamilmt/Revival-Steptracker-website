"use client";

import Image from "next/image";
import { useState } from "react";
import { TextReveal } from "@/components/TextReveal";

const DRIVE_EMBED_URL =
  "https://drive.google.com/file/d/1Gnw9qe893ZrVQXZpP7W1IH3vXJN-QhAq/preview";

export function PromoVideoSection() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section
      id="promo-video"
      className="mx-auto w-full max-w-7xl bg-black px-5 py-20 sm:px-8 sm:py-28"
    >
      {/* Centered Header */}
      <div className="mx-auto max-w-xl text-center">
        <TextReveal delay={0}>
          <p className="text-xs font-medium tracking-wide text-blue-400">
            Watch the Film
          </p>
        </TextReveal>
        <TextReveal delay={100}>
          <h2 className="heading-spotlight mt-2.5 font-display text-3xl font-medium tracking-[-0.03em] sm:text-4xl">
            See RevivalStep in motion
          </h2>
        </TextReveal>
      </div>

      {/* 16:9 Video Frame */}
      <div className="relative mt-12 aspect-video w-full overflow-hidden rounded-[28px] border border-white/10 bg-[#070914]  sm:rounded-[32px]">
        {isPlaying ? (
          <iframe
            src={DRIVE_EMBED_URL}
            title="RevivalStep Promo Video"
            allow="autoplay; fullscreen; encrypted-media"
            allowFullScreen
            className="h-full w-full border-0"
          />
        ) : (
          <div className="relative h-full w-full">
            <Image
              src="/images/herobg.png"
              alt="RevivalStep promo video thumbnail"
              width={1536}
              height={1024}
              className="h-full w-full object-cover object-top"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black via-black/35 to-transparent"
            />

            {/* Centered Start Play Icon Only */}
            <button
              type="button"
              aria-label="Play promo video"
              onClick={() => setIsPlaying(true)}
              className="group absolute top-1/2 left-1/2 z-10 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#0015ff] text-white shadow-[0_0_40px_rgba(0,21,255,0.85)] transition-all duration-300 hover:scale-110 hover:bg-[#0004ff] active:scale-95 sm:h-20 sm:w-20"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                className="ml-1 h-6 w-6 transition-transform group-hover:scale-110 sm:h-7 sm:w-7"
                fill="currentColor"
              >
                <path d="M4.5 3.2a.7.7 0 0 1 1.05-.6l7.2 4.8a.7.7 0 0 1 0 1.2l-7.2 4.8a.7.7 0 0 1-1.05-.6V3.2Z" />
              </svg>
            </button>
          </div>
        )}
      </div>

      {/* Subtle External Fallback Link */}
      {/* <div className="mt-4 text-center">
        <a
          href={DRIVE_VIEW_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-zinc-500 transition-colors hover:text-zinc-300"
        >
          Open video in Google Drive ↗
        </a>
      </div> */}
    </section>
  );
}
