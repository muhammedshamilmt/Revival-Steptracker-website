import { TextReveal } from "@/components/TextReveal";

export function AboutStatementSection() {
  return (
    <section
      id="about"
      className="mx-auto w-full max-w-6xl bg-black px-5 py-24 sm:px-8 sm:py-36"
    >
      {/* Top Meta Row */}
      <TextReveal delay={0}>
        <div className="mb-6 flex items-end justify-between gap-4 text-xs leading-snug text-zinc-400">
          <div>
            <p>Global prayer walk companion.</p>
            <p>Private routes. Shared impact.</p>
          </div>
          <p className="text-right">UK, Europe, America, India &amp; beyond</p>
        </div>
      </TextReveal>

      {/* Swiss-Editorial Indented Statement */}
      <TextReveal delay={120}>
        <h2 className="font-display text-3xl font-normal tracking-[-0.025em] leading-[1.18] text-white indent-12 sm:text-4xl sm:indent-24 md:text-[2.85rem]">
          We connect believers around the cities to make prayer walking a regular
          shared activity—combining private coverage maps, daily Bible verses,
          and church-led events while keeping your exact routes and prayer notes
          completely private.
        </h2>
      </TextReveal>
    </section>
  );
}
