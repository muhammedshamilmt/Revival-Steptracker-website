import { TextReveal } from "@/components/TextReveal";

interface StatCardItem {
  eyebrow: string;
  value: string;
  description: string;
  dotColorClass: string;
  columns: number[];
}

const STAT_CARDS: StatCardItem[] = [
  {
    eyebrow: "PRIVATE BY DESIGN",
    value: "100%",
    description:
      "Exact routes and personal prayer notes remain private—public pages only show combined totals.",
    dotColorClass: "bg-amber-400",
    columns: [4, 2, 1, 3, 6, 3, 2, 5, 2, 1, 1, 2, 4, 7, 3, 4, 2, 3],
  },
  {
    eyebrow: "GLOBAL COMMUNITIES",
    value: "5+",
    description:
      "Launching with local church pilots and expanding across the UK, Europe, America, India, and beyond.",
    dotColorClass: "bg-[#2563eb]",
    columns: [6, 3, 4, 4, 2, 1, 2, 1, 2, 1, 2, 6, 3, 2, 4, 2, 1, 4],
  },
  {
    eyebrow: "SHARED RHYTHM",
    value: "Daily",
    description:
      "Bible verses, prayer topics, church events, and answered-prayer testimonies in one trusted place.",
    dotColorClass: "bg-emerald-400",
    columns: [2, 3, 1, 3, 4, 7, 5, 2, 1, 2, 4, 7, 4, 2, 3, 1, 2, 2],
  },
];

const MAX_ROWS = 7;

export function StatsMatrixSection() {
  return (
    <section
      id="stats"
      className="mx-auto w-full max-w-6xl px-5 pb-20 pt-32 sm:px-8 sm:pb-24"
    >
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {STAT_CARDS.map((card) => (
          <article
            key={card.eyebrow}
            className="flex flex-col justify-between rounded-[24px] bg-[#0b0b0d] p-7 sm:p-8"
          >
            <TextReveal delay={80}>
              <div>
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-zinc-400">
                  {card.eyebrow}
                </p>

                <p className="mt-5 font-display text-4xl font-semibold tracking-tight text-white tabular-nums sm:text-[2.65rem]">
                  {card.value}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                  {card.description}
                </p>
              </div>
            </TextReveal>

            {/* Dot-Matrix Equalizer Chart */}
            <div
              aria-hidden="true"
              className="mt-12 flex items-end justify-between gap-1"
            >
              {card.columns.map((height, colIdx) => (
                <div
                  key={colIdx}
                  className="flex flex-col-reverse gap-1"
                >
                  {Array.from({ length: MAX_ROWS }).map((_, rowIdx) => (
                    <span
                      key={rowIdx}
                      className={`h-1.5 w-1.5 rounded-[2px] ${rowIdx < height ? card.dotColorClass : "bg-transparent"
                        }`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
