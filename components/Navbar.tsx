"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const NAV_LINKS = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Features", href: "/features" },
  { label: "Contact", href: "/contact" },
  { label: "FAQ", href: "/#faq" },
];

function MetaballBridge() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 22 36"
      className="-mx-[6px] h-9 w-[22px] shrink-0 text-[#121216]"
      fill="currentColor"
    >
      <path d="M0 0 C6 8, 16 8, 22 0 L22 36 C16 28, 6 28, 0 36 Z" />
    </svg>
  );
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 mx-auto flex w-full max-w-6xl flex-col items-center px-4 pt-5 sm:px-8 sm:pt-7">
      <nav
        aria-label="Primary"
        className="pointer-events-auto flex items-center justify-center"
      >
        {/* 1. Left Circular Logo Pill (no outline, real logo.png) */}
        <Link
          href="/#home"
          aria-label="RevivalStep Home"
          className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#121216] p-2 shadow-[0_12px_36px_-8px_rgba(0,0,0,0.9)] transition-transform hover:scale-[1.03]"
        >
          <Image
            src="/images/logo/logo.png"
            alt="Revival Steps logo"
            width={860}
            height={950}
            priority
            className="h-full w-full object-contain rounded-full"
          />
        </Link>

        {/* Desktop Center Links Pill (larger, no inner outline) */}
        <div className="hidden items-center md:flex">
          <MetaballBridge />

          <div className="relative z-10 flex h-14 items-center rounded-full bg-[#121216] px-8 text-sm font-medium text-zinc-300 shadow-[0_12px_36px_-8px_rgba(0,0,0,0.9)]">
            {NAV_LINKS.map((item, idx) => (
              <div key={item.label} className="flex items-center">
                {idx > 0 && (
                  <span
                    aria-hidden="true"
                    className="mx-6 h-4 w-px bg-white/15"
                  />
                )}
                <Link
                  href={item.href}
                  className="whitespace-nowrap transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Bridge to Right CTA Pill */}
        <MetaballBridge />

        {/* 3. Right Action Pill (larger, no outline) */}
        <Link
          href="/#cta"
          className="relative z-10 flex h-14 items-center rounded-full bg-[#121216] p-1.5 shadow-[0_12px_36px_-8px_rgba(0,0,0,0.9)]"
        >
          <span className="flex h-full items-center rounded-full bg-[#0015ff] px-7 text-sm font-medium whitespace-nowrap text-white  transition-colors hover:bg-[#0004ff]">
            Join Waitlist
          </span>
        </Link>

        {/* Mobile Menu Button Pill */}
        <div className="flex items-center md:hidden">
          <MetaballBridge />
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="relative z-10 flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-[#121216] text-white shadow-[0_12px_36px_-8px_rgba(0,0,0,0.9)]"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
            >
              {mobileOpen ? (
                <path d="M4 4l8 8M12 4l-8 8" strokeLinecap="round" />
              ) : (
                <path d="M3 5.5h10M3 10.5h10" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Menu */}
      {mobileOpen && (
        <div className="pointer-events-auto mt-3 w-full max-w-xs rounded-[28px] bg-[#0d0d12]/95 p-3 shadow-[0_24px_64px_-12px_rgba(0,0,0,0.95),0_0_40px_-16px_rgba(0,21,255,0.45)] backdrop-blur-2xl md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="group flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium text-zinc-200 transition-colors hover:bg-white/[0.06] hover:text-white"
              >
                <span>{item.label}</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  className="h-3.5 w-3.5 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:text-blue-400"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                >
                  <path
                    d="m6 4 4 4-4 4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            ))}
          </div>

          <Link
            href="/#cta"
            onClick={() => setMobileOpen(false)}
            className="mt-2.5 flex w-full items-center justify-center rounded-2xl bg-[#0015ff] py-3 text-sm font-medium text-white  transition-colors hover:bg-[#0004ff]"
          >
            Join Waitlist
          </Link>
        </div>
      )}
    </header>
  );
}
