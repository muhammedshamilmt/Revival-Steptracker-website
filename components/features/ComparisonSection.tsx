import { TextReveal } from "@/components/TextReveal";

type SupportLevel = "yes" | "partial" | "no";

interface ComparisonRow {
  feature: string;
  detail: string;
  revivalStep: { status: SupportLevel; label: string };
  fitnessApps: { status: SupportLevel; label: string };
  prayerApps: { status: SupportLevel; label: string };
}

const COMPARISON_ROWS: ComparisonRow[] = [
  {
    feature: "Private prayer coverage map",
    detail: "Personal street coverage kept private from public view",
    revivalStep: { status: "yes", label: "Private by default" },
    fitnessApps: { status: "no", label: "Often public heatmaps" },
    prayerApps: { status: "no", label: "No mapping" },
  },
  {
    feature: "GPS walk & drive tracking",
    detail: "Log distance, active minutes, and prayer-walk routes",
    revivalStep: { status: "yes", label: "Walk & Drive modes" },
    fitnessApps: { status: "yes", label: "Fitness GPS only" },
    prayerApps: { status: "no", label: "Not supported" },
  },
  {
    feature: "Bible verses & daily prayer topics",
    detail: "Scripture and guided topics for every neighborhood walk",
    revivalStep: { status: "yes", label: "Built-in daily" },
    fitnessApps: { status: "no", label: "None" },
    prayerApps: { status: "yes", label: "Audio & reading" },
  },
  {
    feature: "Church, city & country groups",
    detail: "Unite believers across local churches and regions",
    revivalStep: { status: "yes", label: "Multi-level groups" },
    fitnessApps: { status: "partial", label: "Sports clubs only" },
    prayerApps: { status: "partial", label: "Basic groups" },
  },
  {
    feature: "Church prayer-walk event tools",
    detail: "Create local events and invite congregation members",
    revivalStep: { status: "yes", label: "Host & invite" },
    fitnessApps: { status: "no", label: "Races only" },
    prayerApps: { status: "no", label: "None" },
  },
  {
    feature: "Combined public totals (no route leak)",
    detail: "Show shared walks & distance without exposing user paths",
    revivalStep: { status: "yes", label: "Aggregated only" },
    fitnessApps: { status: "no", label: "Exposes segments" },
    prayerApps: { status: "no", label: "None" },
  },
  {
    feature: "Moderated requests & testimonies",
    detail: "Share prayer requests with review and answered-prayer stories",
    revivalStep: { status: "yes", label: "Reviewed & safe" },
    fitnessApps: { status: "no", label: "None" },
    prayerApps: { status: "partial", label: "Unfiltered feeds" },
  },
  {
    feature: "Multi-language global roadmap",
    detail: "Starting in English, expanding across UK, Europe, US & India",
    revivalStep: { status: "yes", label: "Pilot + Global" },
    fitnessApps: { status: "yes", label: "Multiple" },
    prayerApps: { status: "yes", label: "Multiple" },
  },
];

function StatusBadge({
  status,
  label,
  highlight = false,
}: {
  status: SupportLevel;
  label: string;
  highlight?: boolean;
}) {
  if (status === "yes") {
    return (
      <span
        className={`inline-flex items-center gap-2 text-xs font-medium sm:text-sm ${
          highlight ? "text-white" : "text-emerald-400"
        }`}
      >
        <span
          aria-hidden="true"
          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
            highlight
              ? "bg-[#0015ff] text-white"
              : "bg-emerald-500/15 text-emerald-400"
          }`}
        >
          <svg
            viewBox="0 0 12 12"
            className="h-3 w-3"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              d="m2.5 6 2.2 2.2L9.5 3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <span>{label}</span>
      </span>
    );
  }

  if (status === "partial") {
    return (
      <span className="inline-flex items-center gap-2 text-xs text-amber-300 sm:text-sm">
        <span
          aria-hidden="true"
          className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-400/15 text-amber-300"
        >
          ~
        </span>
        <span>{label}</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-2 text-xs text-zinc-500 sm:text-sm">
      <span
        aria-hidden="true"
        className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/[0.06] text-zinc-500"
      >
        ✕
      </span>
      <span>{label}</span>
    </span>
  );
}

export function ComparisonSection() {
  return (
    <section
      id="comparison"
      className="mx-auto w-full max-w-6xl bg-black px-5 py-24 sm:px-8 sm:py-32"
    >
      {/* Centered Header */}
      <div className="mx-auto max-w-2xl text-center">
        <TextReveal delay={0}>
          <p className="text-xs font-medium tracking-wide text-blue-400">
            Comparison
          </p>
        </TextReveal>
        <TextReveal delay={100}>
          <h2 className="heading-spotlight mt-2.5 font-display text-3xl font-medium tracking-[-0.03em] sm:text-4xl md:text-[2.75rem] md:leading-[1.15]">
            Built specifically for
            <br />
            shared prayer walks
          </h2>
        </TextReveal>
        <TextReveal delay={180}>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-zinc-400 sm:text-[15px]">
            See how RevivalStep compares to standard fitness step trackers and
            general audio prayer apps.
          </p>
        </TextReveal>
      </div>

      {/* Responsive Comparison Table */}
      <div className="mt-14 overflow-x-auto rounded-[28px] border border-white/10 bg-[#0b0b0e]">
        <table className="w-full min-w-[720px] border-collapse text-left">
          <thead>
            <tr className="border-b border-white/10">
              <th
                scope="col"
                className="w-[34%] px-6 py-6 text-xs font-medium uppercase tracking-[0.12em] text-zinc-400"
              >
                Capability
              </th>
              <th
                scope="col"
                className="w-[24%] bg-[#0015ff]/15 px-6 py-6 text-left"
              >
                <div className="flex items-center gap-2">
                  <span className="font-display text-base font-semibold text-white">
                    RevivalStep
                  </span>
                  <span className="rounded-full bg-[#0015ff] px-2.5 py-0.5 text-[10px] font-medium text-white">
                    Purpose-built
                  </span>
                </div>
              </th>
              <th
                scope="col"
                className="w-[21%] px-6 py-6 text-sm font-medium text-zinc-300"
              >
                Fitness &amp; Step Apps
              </th>
              <th
                scope="col"
                className="w-[21%] px-6 py-6 text-sm font-medium text-zinc-300"
              >
                General Prayer Apps
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-white/[0.07]">
            {COMPARISON_ROWS.map((row) => (
              <tr
                key={row.feature}
                className="transition-colors hover:bg-white/[0.02]"
              >
                <th scope="row" className="px-6 py-5 font-normal">
                  <p className="font-display text-sm font-medium text-white">
                    {row.feature}
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-500">{row.detail}</p>
                </th>

                <td className="bg-[#0015ff]/[0.08] px-6 py-5">
                  <StatusBadge
                    status={row.revivalStep.status}
                    label={row.revivalStep.label}
                    highlight
                  />
                </td>

                <td className="px-6 py-5">
                  <StatusBadge
                    status={row.fitnessApps.status}
                    label={row.fitnessApps.label}
                  />
                </td>

                <td className="px-6 py-5">
                  <StatusBadge
                    status={row.prayerApps.status}
                    label={row.prayerApps.label}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
