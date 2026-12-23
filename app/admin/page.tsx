"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  Activity,
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  Download,
  Footprints,
  MapPin,
  PlusCircle,
  TrendingUp,
  Users,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { AttendanceForecastSection } from "@/components/admin/attendance/AttendanceForecastSection";
import { CustomSelect } from "@/components/admin/shared/CustomSelect";
import {
  OVERVIEW_STATS,
  RECENT_ACTIVITIES,
  UPCOMING_WALK_EVENTS,
} from "@/lib/admin-demo-data";

interface WeeklyBarPoint {
  id: string;
  dateLabel: string;
  event: string;
  walkers: number;
  total: number;
  pct: number;
}

const PILOT_BARS: WeeklyBarPoint[] = [
  { id: "w1", dateLabel: "Nov 03", event: "London Dawn Walk", walkers: 1420, total: 2200, pct: 65 },
  { id: "w2", dateLabel: "Nov 10", event: "Kochi Harbor Walk", walkers: 1580, total: 2200, pct: 72 },
  { id: "w3", dateLabel: "Nov 17", event: "Austin Unity Mile", walkers: 1510, total: 2200, pct: 69 },
  { id: "w4", dateLabel: "Nov 24", event: "Berlin Prayer Walk", walkers: 1740, total: 2200, pct: 79 },
  { id: "w5", dateLabel: "Dec 01", event: "London Dawn Walk", walkers: 1690, total: 2200, pct: 77 },
  { id: "w6", dateLabel: "Dec 08", event: "Kochi Harbor Walk", walkers: 1890, total: 2200, pct: 86 },
  { id: "w7", dateLabel: "Dec 15", event: "Global Prayer Day", walkers: 2045, total: 2200, pct: 93 },
  { id: "w8", dateLabel: "Dec 22", event: "Advent Street Walk", walkers: 1942, total: 2200, pct: 88 },
];

const YEARLY_BARS: WeeklyBarPoint[] = [
  { id: "y1", dateLabel: "Jan", event: "Winter Prayer", walkers: 980, total: 2200, pct: 45 },
  { id: "y2", dateLabel: "Feb", event: "City Watch", walkers: 1120, total: 2200, pct: 51 },
  { id: "y3", dateLabel: "Mar", event: "Lent Walk", walkers: 1290, total: 2200, pct: 59 },
  { id: "y4", dateLabel: "Apr", event: "Easter Dawn", walkers: 1460, total: 2200, pct: 66 },
  { id: "y5", dateLabel: "May", event: "Pentecost Mile", walkers: 1380, total: 2200, pct: 63 },
  { id: "y6", dateLabel: "Jun", event: "Summer Outreach", walkers: 1540, total: 2200, pct: 70 },
  { id: "y7", dateLabel: "Jul", event: "Youth Walk", walkers: 1610, total: 2200, pct: 73 },
  { id: "y8", dateLabel: "Aug", event: "Neighborhood Loop", walkers: 1590, total: 2200, pct: 72 },
  { id: "y9", dateLabel: "Sep", event: "Autumn Pilot", walkers: 1720, total: 2200, pct: 78 },
  { id: "y10", dateLabel: "Oct", event: "Church Launch", walkers: 1840, total: 2200, pct: 84 },
  { id: "y11", dateLabel: "Nov", event: "Pilot Expansion", walkers: 1910, total: 2200, pct: 87 },
  { id: "y12", dateLabel: "Dec", event: "Advent Street Walk", walkers: 2045, total: 2200, pct: 93 },
];

export default function AdminOverviewPage() {
  const [timeframe, setTimeframe] = useState<"yearly" | "pilot1">("pilot1");
  const [selectedBarIdx, setSelectedBarIdx] = useState<number>(
    PILOT_BARS.length - 1,
  );
  const [cursorPct, setCursorPct] = useState<number | null>(null);

  const bars = timeframe === "yearly" ? YEARLY_BARS : PILOT_BARS;
  const safeSelectedIdx = Math.min(selectedBarIdx, Math.max(0, bars.length - 1));
  const activeBar = bars[safeSelectedIdx];

  const avgPct = useMemo(() => {
    const sum = bars.reduce((acc, b) => acc + b.pct, 0);
    return Math.round(sum / bars.length);
  }, [bars]);

  const yAxisMax = 2400;
  const barPct =
    bars.length > 1 ? (safeSelectedIdx / (bars.length - 1)) * 100 : 50;
  const clampedLeftPct = Math.max(10, Math.min(90, cursorPct ?? barPct));

  function handleChartMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width <= 0) return;
    const ratio = Math.max(
      0,
      Math.min(1, (e.clientX - rect.left) / rect.width),
    );
    setCursorPct(ratio * 100);
    if (bars.length > 1) {
      const nearest = Math.round(ratio * (bars.length - 1));
      setSelectedBarIdx(nearest);
    }
  }

  const xLabels =
    bars.length <= 8
      ? bars.map((b) => b.dateLabel)
      : [bars[0].dateLabel, bars[3].dateLabel, bars[7].dateLabel, bars[11].dateLabel];

  function handleExportCsv() {
    const header = ["Date", "Event", "Walkers", "Capacity", "Participation %"];
    const rows = bars.map((b) => [
      b.dateLabel,
      b.event,
      String(b.walkers),
      String(b.total),
      `${b.pct}%`,
    ]);
    const csv = [header, ...rows]
      .map((line) => line.map((c) => `"${c}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `revivalstep-weekly-overview-${timeframe}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <AdminShell
      title="Overview"
      subtitle="Plan church prayer walks, monitor aggregated steps, and manage pilot subscribers"
    >
      {/* Cloned Samajam Hero Row: Headline + CTAs + 3-Layer Stacked Frosted Glass Card */}
      <section className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          <div className="space-y-2">
            <p className="text-sm text-zinc-400">
              Coordinate church prayer walks, track aggregated steps, and keep
              every route private
            </p>
            <h2 className="font-display text-3xl font-medium tracking-tight text-white sm:text-[42px] sm:leading-[1.12]">
              Lead a Stronger RevivalStep!
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/admin/attendance"
              className="inline-flex items-center gap-2 rounded-full bg-[#101013] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#17171d]"
            >
              <CalendarDays
                className="h-4 w-4 text-blue-400"
                aria-hidden="true"
              />
              Manage Attendance
            </Link>
            <Link
              href="/admin/subscribers"
              className="inline-flex items-center gap-2 rounded-full bg-[#0015ff] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#0004ff]"
            >
              <PlusCircle className="h-4 w-4" aria-hidden="true" />
              View Subscribers
            </Link>
          </div>
        </div>

        {/* Right Stacked 3-Layer Frosted Glass Hero Card */}
        <div className="flex lg:col-span-5 lg:justify-end">
          <div className="relative w-full max-w-[480px] pt-4 lg:ml-auto">
            <div
              aria-hidden="true"
              className="absolute inset-x-7 top-0 h-10 rounded-[22px] bg-white/[0.04]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-3.5 top-2 h-10 rounded-[23px] bg-white/[0.07]"
            />
            <div className="relative rounded-[24px] bg-gradient-to-br from-[#0015ff]/35 via-[#0004ff]/20 to-[#101013]/90 p-6 text-white shadow-[0_24px_60px_-12px_rgba(0,21,255,0.35)] backdrop-blur-xl">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  <span className="font-semibold tracking-wider text-white/95 uppercase">
                    PILOT CYCLE
                  </span>
                  <span className="font-medium tracking-wider text-white/55 uppercase">
                    24 WEEKS
                  </span>
                </div>
                <span className="font-mono text-base font-medium text-blue-300 tabular-nums">
                  88%
                </span>
              </div>

              <div className="my-5 text-center">
                <p className="font-display text-[32px] font-medium tracking-tight text-white tabular-nums sm:text-[36px]">
                  1,942 <span className="text-white/50">/ 2,200</span>
                </p>
              </div>

              <div className="flex items-center justify-center gap-1.5 text-xs font-medium text-zinc-200">
                <CheckCircle2
                  className="h-3.5 w-3.5 text-emerald-400"
                  aria-hidden="true"
                />
                <span>On track across active church pilots</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Bento Grid — Row 1 (Left 2x2 KPI Cards + Right Samajam Thin-Bar Graph) */}
      <section className="mt-7 grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
          {OVERVIEW_STATS.map((stat, idx) => (
            <article
              key={stat.label}
              className="flex flex-col justify-between rounded-[24px] bg-[#101013] p-5 transition hover:bg-[#141418]"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-sm font-medium leading-snug text-zinc-300">
                  {stat.label}
                </h3>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0015ff]/15 text-blue-400">
                  {idx === 0 ? (
                    <Users className="h-4 w-4" />
                  ) : idx === 1 ? (
                    <Activity className="h-4 w-4" />
                  ) : idx === 2 ? (
                    <Footprints className="h-4 w-4" />
                  ) : (
                    <TrendingUp className="h-4 w-4" />
                  )}
                </span>
              </div>

              <div className="mt-6">
                <p className="font-display text-2xl font-semibold tracking-tight text-white tabular-nums">
                  {timeframe === "yearly" && idx === 2 ? "196.4M" : stat.value}
                </p>
                <p
                  className={`mt-1 text-xs ${
                    stat.tone === "positive"
                      ? "text-emerald-400"
                      : stat.tone === "warning"
                        ? "text-amber-300"
                        : "text-zinc-400"
                  }`}
                >
                  {stat.delta}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Right Large Weekly Attendance / Participation Overview Card (Cloned from Samajam-Dashboard) */}
        <article className="flex flex-col justify-between rounded-[24px] bg-[#101013] p-6 lg:col-span-7">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-zinc-400">
                Weekly Attendance Overview
              </p>
              <p className="mt-1 font-display text-[30px] font-semibold tracking-tight text-white tabular-nums">
                {avgPct}% avg{" "}
                <span className="text-lg font-normal text-zinc-500">
                  this {timeframe === "yearly" ? "year" : "pilot"}
                </span>
              </p>
            </div>

            <div className="flex items-center gap-2">
              <CustomSelect
                ariaLabel="Select attendance timeframe"
                size="sm"
                rounded="full"
                value={timeframe}
                onChange={(val) => {
                  const next = val as "yearly" | "pilot1";
                  const nextBars = next === "yearly" ? YEARLY_BARS : PILOT_BARS;
                  setTimeframe(next);
                  setSelectedBarIdx(Math.max(0, nextBars.length - 1));
                }}
                className="w-28"
                options={[
                  { value: "yearly", label: "Yearly" },
                  { value: "pilot1", label: "Pilot 1" },
                ]}
              />

              <button
                type="button"
                onClick={handleExportCsv}
                aria-label="Export attendance overview CSV"
                title="Download CSV"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#16161c] text-zinc-300 transition hover:bg-[#1e1e26] hover:text-white"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Thin Vertical Bar Chart with Floating Speech-Bubble Tooltip */}
          <div className="relative mt-16 pt-6">
            {/* Chart Plot Area */}
            <div className="flex gap-3">
              {/* Y-axis scale */}
              <div className="flex h-40 flex-col justify-between pb-1 text-right font-mono text-[10px] text-zinc-500 tabular-nums">
                <span>{yAxisMax}</span>
                <span>{Math.round(yAxisMax * 0.75)}</span>
                <span>{Math.round(yAxisMax * 0.5)}</span>
                <span>{Math.round(yAxisMax * 0.25)}</span>
                <span>0</span>
              </div>

              {/* Subtle Horizontal Guides + Thin Vertical Bars + Mouse-Following Tooltip */}
              <div
                onMouseMove={handleChartMouseMove}
                onMouseLeave={() => setCursorPct(null)}
                className="relative flex-1"
              >
                {activeBar && (
                  <div
                    className={`pointer-events-none absolute -top-16 z-10 -translate-x-1/2 ${
                      cursorPct !== null
                        ? "transition-[left] duration-75 ease-out"
                        : "transition-[left] duration-200 ease-out"
                    }`}
                    style={{ left: `${clampedLeftPct}%` }}
                  >
                    <div className="relative rounded-2xl bg-[#181822] px-4 py-2.5 text-center text-white shadow-[0_16px_40px_rgba(0,0,0,0.85)]">
                      <span className="inline-block rounded-full bg-[#0015ff] px-2.5 py-0.5 text-[10px] font-semibold text-white tabular-nums">
                        {activeBar.pct}% Active
                      </span>
                      <p className="mt-1 whitespace-nowrap text-sm font-semibold tabular-nums">
                        {activeBar.walkers.toLocaleString()} walkers
                      </p>
                      <p className="whitespace-nowrap text-[10px] text-zinc-400">
                        {activeBar.dateLabel} · {activeBar.event}
                      </p>
                      <span
                        aria-hidden="true"
                        className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 bg-[#181822]"
                      />
                    </div>
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 flex flex-col justify-between pb-1"
                >
                  {[0, 1, 2, 3, 4].map((line) => (
                    <div
                      key={line}
                      className="h-px w-full bg-white/[0.05]"
                    />
                  ))}
                </div>

                <div className="relative flex h-40 items-end justify-between gap-[2px] px-1">
                  {bars.map((bar, idx) => {
                    const isCenter = idx === safeSelectedIdx;
                    const isFlank = Math.abs(idx - safeSelectedIdx) === 1;
                    const heightPct = Math.max(
                      18,
                      Math.min(100, Math.round((bar.walkers / yAxisMax) * 100)),
                    );

                    return (
                      <button
                        key={bar.id}
                        type="button"
                        onFocus={() => {
                          setCursorPct(null);
                          setSelectedBarIdx(idx);
                        }}
                        onClick={() => setSelectedBarIdx(idx)}
                        aria-label={`${bar.dateLabel}: ${bar.walkers} of ${bar.total} walkers (${bar.pct}%)`}
                        className="group relative flex h-full flex-1 cursor-pointer flex-col items-center justify-end focus:outline-none"
                      >
                        {isCenter && (
                          <span
                            aria-hidden="true"
                            className="mb-1 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400 transition-transform duration-150"
                          />
                        )}
                        <span
                          className={`w-[3px] rounded-full transition-all duration-150 ${
                            isCenter
                              ? "bg-[#0015ff]"
                              : isFlank
                                ? "bg-blue-400/75"
                                : "bg-zinc-700 group-hover:bg-zinc-500"
                          }`}
                          style={{ height: `${heightPct}%` }}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* X-axis Labels */}
            <div className="mt-2.5 flex justify-between pr-1 pl-8 text-[10px] font-medium text-zinc-500">
              {xLabels.map((m, i) => (
                <span key={`${m}-${i}`}>{m}</span>
              ))}
            </div>
          </div>
        </article>
      </section>

      {/* Samajam-Cloned Interactive 72x11 Dot-Matrix Forecast */}
      <AttendanceForecastSection />

      {/* Row 2: Upcoming Walks + Pilot Curve & Recent Activity */}
      <section className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-[24px] bg-[#101013] p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-base font-medium text-white">
                Upcoming Church Prayer Walks
              </h2>
              <p className="mt-0.5 text-xs text-zinc-400">
                Registration capacity and check-in readiness across pilot cities
              </p>
            </div>
            <Link
              href="/admin/attendance"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0015ff] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#0004ff]"
            >
              Open Attendance
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {UPCOMING_WALK_EVENTS.map((evt) => {
              const pct = Math.round((evt.registered / evt.capacity) * 100);
              return (
                <div
                  key={evt.id}
                  className="rounded-2xl bg-[#08080b] p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-medium text-white">
                        {evt.title}
                      </h3>
                      <p className="mt-1 flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5 text-blue-400" />
                          {evt.church}
                        </span>
                        <span className="text-zinc-500">· {evt.city}</span>
                      </p>
                      <p className="mt-1 flex items-center gap-1 text-[11px] text-zinc-500">
                        <CalendarDays className="h-3 w-3" />
                        {evt.dateLabel}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                        evt.status === "Published"
                          ? "bg-emerald-500/15 text-emerald-300"
                          : evt.status === "Pilot"
                            ? "bg-[#0015ff]/20 text-blue-300"
                            : "bg-zinc-800 text-zinc-300"
                      }`}
                    >
                      {evt.status}
                    </span>
                  </div>

                  <div className="mt-4">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-zinc-400">Registrations</span>
                      <span className="font-medium text-white tabular-nums">
                        {evt.registered} / {evt.capacity} ({pct}%)
                      </span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        style={{ width: `${pct}%` }}
                        className="h-full rounded-full bg-[#0015ff]"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Pilot Curve + Recent Activity */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-[24px] bg-[#101013] p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display text-base font-medium text-white">
                  Pilot Engagement Curve
                </h2>
                <p className="mt-0.5 text-xs text-zinc-400">
                  4 / 6 pilot milestones completed
                </p>
              </div>
              <span className="rounded-full bg-[#0015ff]/20 px-2.5 py-1 text-[11px] font-medium text-blue-300 tabular-nums">
                +14.2%
              </span>
            </div>

            <svg
              viewBox="0 0 220 90"
              className="mt-4 h-24 w-full overflow-visible"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="pilotAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0015ff" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#0015ff" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M 10 72 L 52 54 L 94 58 L 136 36 L 178 24 L 210 16 L 210 86 L 10 86 Z"
                fill="url(#pilotAreaGrad)"
              />
              <path
                d="M 10 72 L 52 54 L 94 58 L 136 36 L 178 24 L 210 16"
                fill="none"
                stroke="#3b82f6"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {[
                [10, 72],
                [52, 54],
                [94, 58],
                [136, 36],
                [178, 24],
                [210, 16],
              ].map(([cx, cy], i) => (
                <circle
                  key={i}
                  cx={cx}
                  cy={cy}
                  r="3.5"
                  fill="#0015ff"
                  stroke="#93c5fd"
                  strokeWidth="1.5"
                />
              ))}
            </svg>
          </div>

          <div className="rounded-[24px] bg-[#101013] p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base font-medium text-white">
                Recent Activity
              </h2>
              <Link
                href="/admin/settings"
                className="inline-flex items-center gap-1 text-xs font-medium text-blue-400 hover:text-blue-300"
              >
                Audit log
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-4 space-y-2.5">
              {RECENT_ACTIVITIES.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl bg-[#08080b] p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-white">
                      {item.actor}
                    </span>
                    <span className="rounded-full bg-white/[0.06] px-2 py-0.5 text-[10px] text-zinc-400">
                      {item.role}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-zinc-300">
                    {item.action}{" "}
                    <span className="text-blue-400">{item.target}</span>
                  </p>
                  <p className="mt-1 text-[11px] text-zinc-500">
                    {item.timestamp}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </AdminShell>
  );
}
