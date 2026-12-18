import Image from "next/image";
import { TextReveal } from "@/components/TextReveal";

export function HeroSection() {
  return (
    <section className="hero-atmosphere relative flex min-h-[960px] w-full flex-col overflow-hidden rounded-b-[36px] border-b border-white/10 pt-24 sm:min-h-[1080px] sm:rounded-b-[48px] sm:pt-28 lg:min-h-[1140px]">

      {/* Hero Content */}
      <div
        id="home"
        className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center px-5 pt-14 text-center sm:px-8 sm:pt-20"
      >
        {/* Eyebrow Pill with Flanking Gradient Lines */}
        <TextReveal delay={0}>
          <div className="mb-8 flex items-center justify-center gap-3">
            <div className="flex items-center">
              <span className="eyebrow-line-left h-px w-12 sm:w-24" />
              <span className="h-1.5 w-1.5 rotate-45 bg-white/85 shadow-[0_0_10px_rgba(59,130,246,0.95)]" />
            </div>

            <span className="glass-pill rounded-full px-4 py-1.5 text-xs font-medium tracking-wide text-slate-200 shadow-[0_0_20px_-6px_rgba(24,119,255,0.4)]">
              Prayer Walks, Shared
            </span>

            <div className="flex items-center">
              <span className="h-1.5 w-1.5 rotate-45 bg-white/85 shadow-[0_0_10px_rgba(59,130,246,0.95)]" />
              <span className="eyebrow-line-right h-px w-12 sm:w-24" />
            </div>
          </div>
        </TextReveal>

        {/* Display Headline */}
        <TextReveal delay={100}>
          <h1 className="heading-spotlight font-display text-4xl font-medium tracking-[-0.03em] sm:text-5xl md:text-[3.65rem] md:leading-[1.12]">
            Walk Every Street
            <br />
            With Purpose in Prayer
          </h1>
        </TextReveal>

        {/* Subheadline */}
        <TextReveal delay={200}>
          <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-muted sm:text-[15px]">
            Track personal prayer walks with a private coverage map, follow daily
            Bible verses, and join church and city groups worldwide.
          </p>
        </TextReveal>

        {/* Waitlist Form */}
        <form
          action="#"
          className="animate-hero-rise mx-auto mt-9 flex w-full max-w-md flex-col items-center justify-center gap-2 sm:flex-row"
        >
          <label htmlFor="waitlist-email" className="sr-only">
            Email address
          </label>
          <input
            id="waitlist-email"
            type="email"
            required
            autoComplete="email"
            placeholder="Enter your email"
            className="w-full flex-1 rounded-full border border-white/10 bg-[#0d0d10] px-5 py-2.5 text-sm text-white placeholder:text-zinc-400 transition-colors focus:border-[#0015ff] focus:outline-none sm:w-auto"
          />
          <button
            type="submit"
            className="w-full shrink-0 cursor-pointer rounded-full bg-[#0015ff] px-6 py-2.5 text-sm font-medium text-white  transition-all  active:scale-[0.98] sm:w-auto"
          >
            Join waitlist
          </button>
        </form>
      </div>

      {/* Bottom-Centered Hero Image + Floating Side Stats Cards */}
      <div className="relative z-10 mx-auto mt-auto flex w-full max-w-6xl flex-col items-center px-2 pt-8">
        {/* Left Floating Pill: Guided prayer walk */}
        <div className="animate-hero-rise-delayed pointer-events-none absolute top-24 left-6 z-20 hidden md:block lg:left-28">
          <div className="glass-pill inline-flex items-center gap-2 rounded-full border-white/15 bg-black/80 px-4 py-2 text-xs font-medium text-white shadow-[0_12px_32px_rgba(0,0,0,0.75)]">
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              className="h-3.5 w-3.5 text-blue-400"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <rect x="3.5" y="7" width="9" height="6.5" rx="1.5" />
              <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" strokeLinecap="round" />
            </svg>
            <span>Guided prayer walk</span>
          </div>
        </div>

        {/* Left Floating Stat Card */}
        <div className="animate-hero-rise-delayed pointer-events-none absolute bottom-44 left-4 z-20 hidden md:block lg:left-24">
          <div className="stat-card-glass w-60 rounded-[28px] p-5 text-left">
            <div className="relative mb-4 h-11 w-11">
              <span
                aria-hidden="true"
                className="absolute -top-1.5 inset-x-0.5 h-11 rounded-[14px] bg-[#0004ff]/45"
              />
              <span className="relative flex h-11 w-11 items-center justify-center rounded-[14px] bg-gradient-to-b from-[#0015ff] to-[#0004ff] text-white shadow-sm">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    d="m4 14 4-4 3 3 5-6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M13 7h3v3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </div>
            <p className="font-display text-xl font-medium tracking-tight text-white tabular-nums">
              5.21 km
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
              Weekly prayer walk distance, +7% from last week.
            </p>
          </div>
        </div>

        {/* Right Floating Stat Card */}
        <div className="animate-hero-rise-delayed pointer-events-none absolute top-20 right-4 z-20 hidden md:block lg:right-24">
          <div className="stat-card-glass w-60 rounded-[28px] p-5 text-left">
            <div className="relative mb-4 h-11 w-11">
              <span
                aria-hidden="true"
                className="absolute -top-1.5 inset-x-0.5 h-11 rounded-[14px] bg-[#0004ff]/45"
              />
              <span className="relative flex h-11 w-11 items-center justify-center rounded-[14px] bg-gradient-to-b from-[#0015ff] to-[#0004ff] text-white shadow-sm">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    d="M10 5v5l3.5 2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="10" cy="10" r="7" />
                </svg>
              </span>
            </div>
            <p className="font-display text-xl font-medium tracking-tight text-white tabular-nums">
              413 min
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
              Active prayer time logged, +12% this month.
            </p>
          </div>
        </div>

        {/* Right Floating Pill: Track effectively */}
        <div className="animate-hero-rise-delayed pointer-events-none absolute right-6 bottom-40 z-20 hidden md:block lg:right-28">
          <div className="glass-pill inline-flex items-center gap-2 rounded-full border-white/15 bg-black/80 px-4 py-2 text-xs font-medium text-white shadow-[0_12px_32px_rgba(0,0,0,0.75)]">
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              className="h-3.5 w-3.5 text-blue-400"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <path
                d="m2.5 11.5 4-4 2.5 2.5 4.5-5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M10.5 5h3v3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>Track effectively</span>
          </div>
        </div>

        {/* Centered Masked Hero Image */}
        <Image
          src="/images/herobg.png"
          alt="RevivalStep mobile app preview"
          width={1536}
          height={1024}
          priority
          className="herobg-mask animate-hero-rise h-auto w-full max-w-[820px] object-contain drop-shadow-[0_24px_70px_rgba(0,21,255,0.45)] sm:max-w-[960px] lg:max-w-[1080px]"
        />
      </div>
    </section>
  );
}
