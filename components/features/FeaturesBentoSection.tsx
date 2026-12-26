import Image from "next/image";
import { TextReveal } from "@/components/TextReveal";

export function FeaturesBentoSection() {
  return (
    <section
      id="bento"
      className="mx-auto w-full max-w-6xl bg-black px-5 py-24 sm:px-8 sm:py-32"
    >
      {/* Centered Header */}
      <div className="mx-auto max-w-2xl text-center">
        <TextReveal delay={0}>
          <p className="text-xs font-medium tracking-wide text-blue-400">
            At a Glance
          </p>
        </TextReveal>
        <TextReveal delay={100}>
          <h2 className="heading-spotlight mt-2.5 font-display text-3xl font-medium tracking-[-0.03em] sm:text-4xl md:text-[2.75rem] md:leading-[1.15]">
            Everything built for
            <br />
            private &amp; shared prayer
          </h2>
        </TextReveal>
      </div>

      {/* 3-Column Bento Grid */}
      <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
        {/* Card 1 (2 cols): Private Coverage Map */}
        <article className="grid grid-cols-1 items-center gap-6 overflow-hidden rounded-[28px] bg-[#101013] p-7 sm:grid-cols-[1fr_210px] md:col-span-2">
          <div className="flex h-full flex-col justify-between">
            <div>
              <span className="inline-block rounded-full border border-[#0015ff]/40 bg-[#0015ff]/15 px-3 py-1 text-[11px] font-medium text-blue-300">
                100% Private Routes
              </span>
              <TextReveal delay={60}>
                <h3 className="mt-4 font-display text-xl font-medium tracking-tight text-white">
                  Personal prayer walks &amp; private coverage map
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  See every street you have prayed over on your private map.
                  Your exact paths and personal notes never appear on public
                  pages.
                </p>
              </TextReveal>
            </div>

            <div className="mt-6 flex flex-wrap gap-2 text-[11px] text-zinc-400">
              <span className="rounded-lg bg-white/[0.04] px-3 py-1.5">
                Walk &amp; Drive modes
              </span>
              <span className="rounded-lg bg-white/[0.04] px-3 py-1.5">
                Zero public route leaks
              </span>
            </div>
          </div>

          <div className="h-64 w-full overflow-hidden rounded-2xl bg-[#050711] sm:h-[260px]">
            <Image
              src="/images/screens/screen-23.png"
              alt="RevivalStep private coverage map screenshot"
              width={1206}
              height={2622}
              className="h-full w-full object-cover object-top"
            />
          </div>
        </article>

        {/* Card 2 (1 col): Daily Rhythm & Streaks */}
        <article className="flex flex-col justify-between overflow-hidden rounded-[28px] bg-[#101013] p-7">
          <div>
            <TextReveal delay={60}>
              <h3 className="font-display text-xl font-medium tracking-tight text-white">
                Bible verses &amp; streaks
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Daily Scripture and prayer topics to anchor every walk.
              </p>
            </TextReveal>
          </div>

          <div className="mt-5 h-52 w-full overflow-hidden rounded-2xl bg-[#050711]">
            <Image
              src="/images/screens/screen-26.png"
              alt="RevivalStep daily streak screenshot"
              width={1206}
              height={2622}
              className="h-full w-full object-cover object-top"
            />
          </div>
        </article>

        {/* Card 3 (1 col): Combined Totals */}
        <article className="flex flex-col justify-between overflow-hidden rounded-[28px] bg-[#101013] p-7">
          <div>
            <TextReveal delay={60}>
              <h3 className="font-display text-xl font-medium tracking-tight text-white">
                Church, city &amp; country totals
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Combined walks, distance, and participation without leaking
                individual routes.
              </p>
            </TextReveal>
          </div>

          <div className="mt-5 h-52 w-full overflow-hidden rounded-2xl bg-[#050711]">
            <Image
              src="/images/screens/screen-25.png"
              alt="RevivalStep combined church and city totals screenshot"
              width={1206}
              height={2622}
              className="h-full w-full object-cover object-top"
            />
          </div>
        </article>

        {/* Card 4 (2 cols): Church Events, Requests & Testimonies */}
        <article className="grid grid-cols-1 items-center gap-6 overflow-hidden rounded-[28px] bg-[#101013] p-7 sm:grid-cols-[1fr_210px] md:col-span-2">
          <div className="flex h-full flex-col justify-between">
            <div>
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] text-zinc-300">
                  Church Events
                </span>
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] text-zinc-300">
                  Moderated Requests
                </span>
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] text-zinc-300">
                  English + Global
                </span>
              </div>
              <TextReveal delay={60}>
                <h3 className="mt-4 font-display text-xl font-medium tracking-tight text-white">
                  Events, prayer requests &amp; answered-prayer testimonies
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  Churches can host prayer-walk events and invite people,
                  review shared prayer requests, and celebrate answered prayers
                  across the UK, Europe, America, and India.
                </p>
              </TextReveal>
            </div>

            <div className="mt-6 flex flex-wrap gap-2 text-[11px] text-zinc-400">
              <span className="rounded-lg bg-white/[0.04] px-3 py-1.5">
                UK · Europe · America · India
              </span>
              <span className="rounded-lg bg-white/[0.04] px-3 py-1.5">
                Pastors &amp; youth groups
              </span>
            </div>
          </div>

          <div className="h-64 w-full overflow-hidden rounded-2xl bg-[#050711] sm:h-[260px]">
            <Image
              src="/images/screens/screen-16.png"
              alt="RevivalStep church events and invites screenshot"
              width={1206}
              height={2622}
              className="h-full w-full object-cover object-top"
            />
          </div>
        </article>
      </div>
    </section>
  );
}
