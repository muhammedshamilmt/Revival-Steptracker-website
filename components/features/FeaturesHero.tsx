import Image from "next/image";
import Link from "next/link";
import { TextReveal } from "@/components/TextReveal";

export function FeaturesHero() {
  return (
    <section className="hero-atmosphere relative flex w-full flex-col overflow-hidden rounded-b-[36px] border-b border-white/10 pt-32 pb-0 sm:rounded-b-[48px] sm:pt-40">
      <div className="mx-auto flex w-full max-w-4xl flex-col items-center px-5 text-center sm:px-8">
        {/* Flanked Eyebrow */}
        <TextReveal delay={0}>
          <div className="mb-7 flex items-center justify-center gap-3">
            <div className="flex items-center">
              <span className="eyebrow-line-left h-px w-10 sm:w-20" />
              <span className="h-1.5 w-1.5 rotate-45 bg-white/85 shadow-[0_0_10px_rgba(59,130,246,0.95)]" />
            </div>

            <span className="glass-pill rounded-full px-4 py-1.5 text-xs font-medium tracking-wide text-slate-200">
              Built for Prayer Walks
            </span>

            <div className="flex items-center">
              <span className="h-1.5 w-1.5 rotate-45 bg-white/85 shadow-[0_0_10px_rgba(59,130,246,0.95)]" />
              <span className="eyebrow-line-right h-px w-10 sm:w-20" />
            </div>
          </div>
        </TextReveal>

        <TextReveal delay={100}>
          <h1 className="heading-spotlight font-display text-4xl font-medium tracking-[-0.03em] sm:text-5xl md:text-[3.5rem] md:leading-[1.12]">
            Every Feature Designed
            <br />
            for Purposeful Prayer
          </h1>
        </TextReveal>

        <TextReveal delay={180}>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base">
            From private coverage maps and daily Bible verses to church-hosted
            walk events and moderated prayer requests—RevivalStep unites step
            tracking with global prayer while protecting your privacy.
          </p>
        </TextReveal>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#comparison"
            className="rounded-full bg-[#0015ff] px-6 py-2.5 text-sm font-medium text-white shadow-[0_0_28px_-4px_rgba(0,21,255,0.75)] transition-colors hover:bg-[#0004ff]"
          >
            Compare with other apps
          </a>
          <Link
            href="/#cta"
            className="rounded-full border border-white/15 bg-black/50 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:border-white/30 hover:bg-white/10"
          >
            Join waitlist
          </Link>
        </div>

        {/* Centered App Preview (85% visible, bottom 15% hidden by hero bottom edge) */}
        <div className="animate-hero-rise relative mt-14 -mb-16 w-full max-w-[320px] sm:-mb-20 sm:max-w-[360px]">
          <Image
            src="/images/mokup.png"
            alt="RevivalStep mobile app overview"
            width={1086}
            height={1448}
            priority
            className="h-auto w-full object-contain"
          />
        </div>
      </div>
    </section>
  );
}
