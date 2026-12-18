import Image from "next/image";
import { TextReveal } from "@/components/TextReveal";

export function CtaSection() {
  return (
    <section
      id="cta"
      className="mx-auto w-full max-w-6xl bg-black px-5 pt-16 pb-24 sm:px-8 sm:pt-24 sm:pb-28"
    >
      <div className="relative rounded-[32px] bg-[#101013] px-7 py-12 sm:px-12 sm:py-16 md:px-16 md:py-20">
        {/* Left Content */}
        <div className="relative z-10 max-w-xl">
          <TextReveal delay={0}>
            <h2 className="font-display text-3xl font-medium tracking-[-0.03em] leading-[1.12] text-white sm:text-4xl md:text-[2.85rem]">
              Ready to walk
              <br />
              and pray together?
            </h2>
          </TextReveal>

          <TextReveal delay={100}>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-400 sm:text-[15px]">
              Join our early church pilot and help make shared prayer walks a
              regular rhythm across your city.
            </p>
          </TextReveal>

          {/* Waitlist UI */}
          <form
            action="#"
            className="mt-8 flex w-full max-w-md flex-col items-center gap-2.5 sm:flex-row"
          >
            <label htmlFor="cta-waitlist-email" className="sr-only">
              Email address
            </label>
            <input
              id="cta-waitlist-email"
              type="email"
              required
              autoComplete="email"
              placeholder="Enter your email"
              className="w-full flex-1 rounded-full border border-white/10 bg-[#08080b] px-5 py-3 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-[#0015ff] focus:outline-none sm:w-auto"
            />
            <button
              type="submit"
              className="w-full shrink-0 cursor-pointer rounded-full bg-[#0015ff] px-6 py-3 text-sm font-medium text-white shadow-[0_0_32px_-2px_rgba(0,21,255,0.75)] transition-all hover:bg-[#0004ff] active:scale-[0.98] sm:w-auto"
            >
              Join waitlist
            </button>
          </form>
        </div>

        {/* Right Model Image (rises above top card edge & fades at bottom) */}
        <div className="pointer-events-none mt-10 flex justify-center md:absolute md:right-6 md:bottom-0 md:mt-0 lg:right-14">
          <Image
            src="/images/ctamodel.png"
            alt="RevivalStep community member holding phone"
            width={1368}
            height={1920}
            className="herobg-mask h-[320px] w-auto object-contain brightness-90 sm:h-[380px] md:h-[430px] lg:h-[460px]"
          />
        </div>
      </div>
    </section>
  );
}
