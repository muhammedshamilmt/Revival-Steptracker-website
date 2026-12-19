"use client";

import Image from "next/image";
import { useRef, useState } from "react";

const NAV_LINKS = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Features", href: "#features" },
  { label: "Inside App", href: "#screens" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];

const COMPANY_LINKS = [
  { label: "About", href: "#about" },
  { label: "Community", href: "#community" },
  { label: "Terms and Condition", href: "#terms" },
  { label: "Privacy Policy", href: "#privacy" },
];

export function FooterSection() {
  const watermarkRef = useRef<HTMLDivElement>(null);
  const [cursor, setCursor] = useState<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = watermarkRef.current?.getBoundingClientRect();
    if (!rect) return;
    setCursor({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setCursor((prev) => ({ ...prev, active: false }));
  };

  const spotlightMask = cursor.active
    ? `radial-gradient(260px circle at ${cursor.x}px ${cursor.y}px, rgba(0,0,0,1) 0%, rgba(0,0,0,0.45) 45%, transparent 78%)`
    : "radial-gradient(0px circle at 0px 0px, transparent 0%, transparent 100%)";

  return (
    <footer className="flex min-h-[78vh] w-full flex-col justify-between overflow-hidden bg-black px-2 pt-10 pb-4 sm:px-6 sm:pb-6">
      {/* Two-Card Bento Footer */}
      <div className="grid flex-1 grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Left Cobalt Brand Card */}
        <div className="flex min-h-[340px] flex-col justify-between rounded-[24px] bg-[linear-gradient(180deg,#020617_0%,#0004ff_52%,#1d6ef5_100%)] p-8 shadow-[0_24px_70px_-20px_rgba(0,21,255,0.45)] lg:col-span-4">
          <a
            href="#home"
            className="inline-flex items-center gap-2.5 text-white"
          >
            <Image
              src="/images/logo/logo.png"
              alt="Revival Steps logo"
              width={860}
              height={950}
              className="h-9 w-9 rounded-lg bg-white/95 object-contain p-1"
            />
            <span className="font-display text-lg font-semibold tracking-tight">
              RevivalStep
            </span>
          </a>

          <div className="mt-12">
            <p className="font-display text-base font-medium leading-snug text-white">
              Daily prayer walks,
              <br />
              <span className="text-blue-200/80">guided with purpose.</span>
            </p>

            <div className="mt-6 flex items-center justify-between gap-3">
              <span className="text-xs italic text-blue-100/80">
                Stay in touch!
              </span>

              <div className="flex items-center gap-1.5">
                <a
                  href="#instagram"
                  aria-label="Instagram"
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-black/85 text-white transition-colors hover:bg-black"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 16 16"
                    className="h-3.5 w-3.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <rect x="2.5" y="2.5" width="11" height="11" rx="3" />
                    <circle cx="8" cy="8" r="2.5" />
                  </svg>
                </a>
                <a
                  href="#x"
                  aria-label="X"
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-black/85 text-white transition-colors hover:bg-black"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 16 16"
                    className="h-3.5 w-3.5"
                    fill="currentColor"
                  >
                    <path d="M9.5 6.8 14 2h-1.1L9 6.2 5.9 2H2l4.7 6.8L2 14h1.1l4.1-4.5L10.5 14H14L9.5 6.8Z" />
                  </svg>
                </a>
                <a
                  href="#linkedin"
                  aria-label="LinkedIn"
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-black/85 text-white transition-colors hover:bg-black"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 16 16"
                    className="h-3.5 w-3.5"
                    fill="currentColor"
                  >
                    <path d="M3.5 5.8h2v7.2h-2V5.8Zm1-3.2a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3Zm2.8 3.2h1.9v1c.4-.7 1.2-1.2 2.2-1.2 1.8 0 2.6 1.1 2.6 3v4.4h-2V9.2c0-1-.4-1.6-1.3-1.6-.9 0-1.4.6-1.4 1.6V13h-2V5.8Z" />
                  </svg>
                </a>
                <a
                  href="#youtube"
                  aria-label="YouTube"
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-black/85 text-white transition-colors hover:bg-black"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 16 16"
                    className="h-3.5 w-3.5"
                    fill="currentColor"
                  >
                    <path d="M14.2 4.9a1.8 1.8 0 0 0-1.3-1.3C11.7 3.3 8 3.3 8 3.3s-3.7 0-4.9.3a1.8 1.8 0 0 0-1.3 1.3C1.5 6.1 1.5 8 1.5 8s0 1.9.3 3.1a1.8 1.8 0 0 0 1.3 1.3c1.2.3 4.9.3 4.9.3s3.7 0 4.9-.3a1.8 1.8 0 0 0 1.3-1.3c.3-1.2.3-3.1.3-3.1s0-1.9-.3-3.1ZM6.7 10V6l3.4 2-3.4 2Z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Links & Subscribe Card (No top-right app icon) */}
        <div className="flex min-h-[340px] flex-col justify-between rounded-[24px] bg-[#101013] p-8 sm:p-10 lg:col-span-8">
          <div className="grid grid-cols-2 gap-8 sm:max-w-md">
            <div>
              <p className="text-xs italic text-zinc-500">Navigation</p>
              <ul className="mt-3.5 space-y-2.5 text-sm text-zinc-200">
                {NAV_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="transition-colors hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-xs italic text-zinc-500">Company</p>
              <ul className="mt-3.5 space-y-2.5 text-sm text-zinc-200">
                {COMPANY_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="transition-colors hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom Copyright + Newsletter */}
          <div className="mt-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <p className="text-[11px] text-zinc-500">
              © 2026 RevivalStep. All rights reserved.
            </p>

            <div className="w-full sm:max-w-xs">
              <p className="text-xs text-zinc-400">Every step counts.</p>
              <p className="mt-0.5 font-display text-sm font-medium text-white">
                Stay ahead with RevivalStep.
              </p>

              <form
                action="#"
                className="mt-3 flex items-center rounded-full bg-[#07070a] p-1 pl-3.5 focus-within:border-[#0015ff]"
              >
                <label htmlFor="footer-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-email"
                  type="email"
                  required
                  placeholder="Enter email address"
                  className="min-w-0 flex-1 bg-transparent text-xs text-white placeholder:text-zinc-500 focus:outline-none"
                />
                <button
                  type="submit"
                  className="shrink-0 cursor-pointer rounded-full bg-[#0015ff] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#0004ff]"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Giant Interactive Cursor-Lit Watermark Wordmark */}
      <div
        ref={watermarkRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative mt-6 cursor-default select-none py-4 text-center sm:py-6"
      >
        {/* Ambient Cursor Point Light (dimmed) */}
        {cursor.active && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 h-56 w-56 rounded-full bg-[#0015ff]/12 blur-3xl transition-opacity duration-300"
            style={{ left: cursor.x, top: cursor.y }}
          />
        )}

        {/* Base Watermark */}
        <p
          aria-hidden="true"
          className="font-display text-[16.5vw] font-semibold tracking-[-0.04em] leading-[1.02] text-white/[0.045] sm:text-[15.5vw]"
        >
          RevivalSteps
        </p>

        {/* Cursor-Lit Gradient Overlay (dimmed) */}
        <p
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-4 bg-gradient-to-r from-[#0015ff]/75 via-blue-400/80 to-white/80 bg-clip-text font-display text-[16.5vw] font-semibold tracking-[-0.04em] leading-[1.02] text-transparent transition-opacity duration-200 sm:top-6 sm:text-[15.5vw]"
          style={{
            WebkitMaskImage: spotlightMask,
            maskImage: spotlightMask,
            opacity: cursor.active ? 0.55 : 0,
          }}
        >
          RevivalSteps
        </p>
      </div>
    </footer>
  );
}
