"use client";

import React, { useState } from "react";
import {
  Activity,
  BarChart3,
  CalendarDays,
  Filter,
  Gauge,
  Grid3X3,
  Hexagon,
  MoreHorizontal,
  PieChart,
  Settings,
  Share2,
  TrendingUp,
  X,
} from "lucide-react";

export type AnalyticsWidgetId =
  | "sources-breakdown"
  | "step-flow"
  | "walkers-gauge"
  | "consistency-heatmap"
  | "outreach-hex"
  | "walk-tracker"
  | "weekly-steps"
  | "annual-goal";

export interface WidgetCatalogItem {
  id: AnalyticsWidgetId;
  title: string;
  subtitle: string;
  category: "Charts" | "Gauges" | "Heatmaps";
  colSpan: 6 | 12;
  accentClass: string;
}

export const WIDGET_CATALOG: WidgetCatalogItem[] = [
  {
    id: "sources-breakdown",
    title: "Walker Sources Breakdown",
    subtitle: "Multi-segment donut chart with channel counts",
    category: "Charts",
    colSpan: 6,
    accentClass: "text-sky-400",
  },
  {
    id: "walkers-gauge",
    title: "Active Walkers Gauge",
    subtitle: "Segmented radial semi-circle progress gauge",
    category: "Gauges",
    colSpan: 6,
    accentClass: "text-emerald-400",
  },
  {
    id: "step-flow",
    title: "Step Volume Flow",
    subtitle: "12-month bar chart with interactive tooltip",
    category: "Charts",
    colSpan: 12,
    accentClass: "text-blue-400",
  },
  {
    id: "consistency-heatmap",
    title: "Prayer Walk Consistency",
    subtitle: "Yearly contribution matrix across days & months",
    category: "Heatmaps",
    colSpan: 6,
    accentClass: "text-emerald-400",
  },
  {
    id: "outreach-hex",
    title: "Outreach Performance",
    subtitle: "Hexagonal cluster heatmap & funnel breakdown",
    category: "Heatmaps",
    colSpan: 6,
    accentClass: "text-amber-400",
  },
  {
    id: "walk-tracker",
    title: "Solo vs Group Tracker",
    subtitle: "Dual S-curve trajectory over step scale ruler",
    category: "Charts",
    colSpan: 12,
    accentClass: "text-indigo-400",
  },
  {
    id: "weekly-steps",
    title: "Weekly Step Details",
    subtitle: "Hatched vertical bars with daily & skipped stats",
    category: "Charts",
    colSpan: 6,
    accentClass: "text-violet-400",
  },
  {
    id: "annual-goal",
    title: "Annual Step Target",
    subtitle: "Smooth area spline curve with milestone badge",
    category: "Charts",
    colSpan: 6,
    accentClass: "text-indigo-400",
  },
];

export function WidgetCatalogIcon({
  id,
  className = "h-4 w-4",
}: {
  id: AnalyticsWidgetId;
  className?: string;
}) {
  switch (id) {
    case "sources-breakdown":
      return <PieChart className={className} aria-hidden="true" />;
    case "step-flow":
      return <BarChart3 className={className} aria-hidden="true" />;
    case "walkers-gauge":
      return <Gauge className={className} aria-hidden="true" />;
    case "consistency-heatmap":
      return <Grid3X3 className={className} aria-hidden="true" />;
    case "outreach-hex":
      return <Hexagon className={className} aria-hidden="true" />;
    case "walk-tracker":
      return <Activity className={className} aria-hidden="true" />;
    case "weekly-steps":
      return <BarChart3 className={className} aria-hidden="true" />;
    case "annual-goal":
      return <TrendingUp className={className} aria-hidden="true" />;
  }
}

/* -------------------------------------------------------------------------- */
/* 1. Walker Sources Breakdown (Image 1 Clone)                                */
/* -------------------------------------------------------------------------- */
function SourcesBreakdownWidget({
  onNotify,
}: {
  onNotify: (msg: string) => void;
}) {
  const sources = [
    { label: "Website", value: "1,445", color: "#0ea5e9", barClass: "bg-sky-500" },
    { label: "Church Pilots", value: "903", color: "#3b82f6", barClass: "bg-blue-500" },
    { label: "Emails", value: "722", color: "#6366f1", barClass: "bg-indigo-500" },
    { label: "Referral", value: "451", color: "#10b981", barClass: "bg-emerald-500" },
  ];

  // Donut segments with small gaps
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const segments = [
    { pct: 0.34, offset: 0, color: "#6366f1" },
    { pct: 0.21, offset: 0.36, color: "#10b981" },
    { pct: 0.27, offset: 0.59, color: "#3b82f6" },
    { pct: 0.12, offset: 0.88, color: "#0ea5e9" },
  ];

  return (
    <div>
      <div className="flex items-center gap-2 text-xs font-semibold text-white">
        <PieChart className="h-4 w-4 text-zinc-400" aria-hidden="true" />
        <span>Walker Sources Breakdown</span>
      </div>

      <div className="mt-5 flex flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="relative flex h-36 w-36 shrink-0 items-center justify-center">
          <svg className="h-full w-full -rotate-90" viewBox="0 0 132 132">
            {segments.map((seg, i) => (
              <circle
                key={i}
                cx="66"
                cy="66"
                r={radius}
                fill="none"
                stroke={seg.color}
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={`${seg.pct * circumference} ${circumference}`}
                strokeDashoffset={-seg.offset * circumference}
              />
            ))}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="text-2xl font-semibold tracking-tight text-white tabular-nums">
              3,612
            </span>
            <span className="text-[11px] text-zinc-500">total walkers</span>
          </div>
        </div>

        <div className="w-full flex-1 space-y-3">
          {sources.map((s) => (
            <div
              key={s.label}
              className="flex items-center justify-between text-xs"
            >
              <span className="inline-flex items-center gap-2.5 text-zinc-300">
                <span className={`h-3.5 w-1 rounded-full ${s.barClass}`} />
                {s.label}
              </span>
              <span className="font-semibold text-white tabular-nums">
                {s.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={() => onNotify("Opened Walker Sources breakdown")}
        className="mt-5 w-full rounded-xl bg-[#14141b] py-2.5 text-xs font-medium text-zinc-300 transition hover:bg-[#1e1e26] hover:text-white"
      >
        More details
      </button>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Step Volume Flow (Image 2 Clone)                                        */
/* -------------------------------------------------------------------------- */
function StepFlowWidget() {
  const months = [
    { m: "Jan", val: 16400, h: 46 },
    { m: "Feb", val: 22100, h: 63 },
    { m: "Mar", val: 31500, h: 88 },
    { m: "Apr", val: 29800, h: 83 },
    { m: "May", val: 24200, h: 68 },
    { m: "Jun", val: 28712, h: 74 },
    { m: "Jul", val: 26900, h: 71 },
    { m: "Aug", val: 25100, h: 66 },
    { m: "Sep", val: 30400, h: 84 },
    { m: "Oct", val: 20500, h: 58 },
    { m: "Nov", val: 25900, h: 70 },
    { m: "Dec", val: 27400, h: 76 },
  ];
  const [activeIdx, setActiveIdx] = useState(5);
  const active = months[activeIdx];

  return (
    <div>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-white">
          <BarChart3 className="h-4 w-4 text-zinc-400" aria-hidden="true" />
          <span>Step Volume Flow</span>
        </div>
        <span className="text-[11px] font-medium text-sky-400 tabular-nums">
          {active.val.toLocaleString()} ({active.m})
        </span>
      </div>
      <p className="mt-3 text-2xl font-semibold tracking-tight text-white tabular-nums">
        284,000
      </p>
      <p className="mt-0.5 text-[11px] text-zinc-500">
        Total Steps · Best: March (51,500)
      </p>

      <div className="mt-6 grid h-36 grid-cols-12 items-end gap-1.5 pt-6">
        {months.map((item, idx) => {
          const isSel = idx === activeIdx;
          return (
            <button
              key={item.m}
              type="button"
              onClick={() => setActiveIdx(idx)}
              onMouseEnter={() => setActiveIdx(idx)}
              className="group relative flex h-full flex-col items-center justify-end focus:outline-none"
            >
              <div
                className={`w-full rounded-md transition-all ${
                  isSel
                    ? "bg-gradient-to-b from-sky-400 to-blue-600"
                    : "bg-[#16161e] group-hover:bg-[#22222e]"
                }`}
                style={{ height: `${item.h}%` }}
              />
              <span
                className={`mt-1.5 text-[9px] font-medium ${
                  isSel ? "text-white" : "text-zinc-500"
                }`}
              >
                {item.m[0]}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Walkers Status Gauge (Image 3 Clone)                                    */
/* -------------------------------------------------------------------------- */
function WalkersGaugeWidget() {
  const totalTicks = 20;
  const filledTicks = 13;

  return (
    <div>
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm font-semibold text-white">Active Walkers</span>
        <div className="flex items-center gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-lg bg-[#14141b] px-2.5 py-1 text-[11px] font-medium text-zinc-300">
            <Filter className="h-3 w-3 text-zinc-400" aria-hidden="true" />
            This week
          </span>
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#14141b] text-zinc-400">
            <MoreHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </div>
      </div>

      {/* Semi-circle Radial Ticks */}
      <div className="relative mx-auto mt-5 flex h-36 w-64 items-end justify-center">
        <svg viewBox="0 0 220 125" className="h-full w-full overflow-visible">
          {Array.from({ length: totalTicks }).map((_, idx) => {
            const angle = -180 + (idx / (totalTicks - 1)) * 180;
            const rad = (angle * Math.PI) / 180;
            const cx = Number((110 + Math.cos(rad) * 86).toFixed(2));
            const cy = Number((110 + Math.sin(rad) * 86).toFixed(2));
            const isActive = idx < filledTicks;
            const isSecondary = idx >= 17;
            return (
              <rect
                key={idx}
                x={Number((cx - 4).toFixed(2))}
                y={Number((cy - 12).toFixed(2))}
                width="8"
                height="22"
                rx="4"
                fill={
                  isActive
                    ? "#10b981"
                    : isSecondary
                      ? "#2a2a38"
                      : "#191922"
                }
                transform={`rotate(${Number((angle + 90).toFixed(2))} ${cx} ${cy})`}
              />
            );
          })}
        </svg>
        <div className="absolute bottom-2 text-center">
          <p className="text-3xl font-semibold tracking-tight text-white tabular-nums">
            87
          </p>
          <p className="mt-0.5 text-[11px] font-medium text-emerald-400">
            +12.22% <span className="text-zinc-500">in this month</span>
          </p>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-2">
        {[
          { label: "Completed - 75", dot: "bg-emerald-400" },
          { label: "Upcoming - 12", dot: "bg-zinc-500" },
          { label: "Cancelled - 5", dot: "bg-rose-400" },
        ].map((pill) => (
          <div
            key={pill.label}
            className="flex items-center justify-center gap-1.5 rounded-xl bg-[#121218] px-2 py-2 text-[11px] font-medium text-zinc-300"
          >
            <span className={`h-1.5 w-3 rounded-full ${pill.dot}`} />
            <span className="truncate">{pill.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Prayer Walk Consistency Heatmap (Image 4 Clone)                         */
/* -------------------------------------------------------------------------- */
function ConsistencyHeatmapWidget() {
  const cols = 20;
  const rows = 6;
  const levels = [
    "bg-[#14141b]",
    "bg-emerald-950/80",
    "bg-emerald-700/75",
    "bg-emerald-500/85",
    "bg-emerald-400",
  ];

  const getLevel = (r: number, c: number) => {
    if (r === 0 && c !== 5 && c !== 15) return 0;
    const hash = (r * 17 + c * 31) % 11;
    if (hash < 2) return 1;
    if (hash < 5) return 2;
    if (hash < 8) return 3;
    return 4;
  };

  return (
    <div>
      <p className="text-sm font-semibold text-white">
        1,967 prayer walks in this year
      </p>

      <div className="mt-4 flex gap-3 overflow-x-auto pb-1">
        <div className="flex flex-col justify-between pt-5 pb-1 text-[10px] text-zinc-500">
          <span>Mon</span>
          <span>Wed</span>
          <span>Fri</span>
        </div>

        <div className="min-w-[340px] flex-1">
          <div className="mb-1.5 flex justify-between px-2 text-[10px] text-zinc-500">
            <span>May</span>
            <span>Jun</span>
            <span>Jul</span>
            <span>Aug</span>
            <span>Sep</span>
          </div>
          <div className="grid grid-cols-20 gap-1">
            {Array.from({ length: rows }).map((_, r) =>
              Array.from({ length: cols }).map((__, c) => (
                <span
                  key={`${r}-${c}`}
                  className={`aspect-square w-full rounded-[3px] ${levels[getLevel(r, c)]}`}
                />
              ))
            )}
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-end gap-1.5 text-[10px] text-zinc-500">
        <span>Less</span>
        {levels.map((cls, i) => (
          <span key={i} className={`h-2.5 w-2.5 rounded-[2px] ${cls}`} />
        ))}
        <span>More</span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. Outreach Performance Hex Cluster (Image 5 Clone)                        */
/* -------------------------------------------------------------------------- */
function OutreachHexWidget({
  onNotify,
}: {
  onNotify: (msg: string) => void;
}) {
  // Concentric hex rings in axial coords converted to pixel offsets
  const hexes: { x: number; y: number; fill: string }[] = [];
  const size = 9;
  const maxR = 4;
  for (let q = -maxR; q <= maxR; q++) {
    for (let r = -maxR; r <= maxR; r++) {
      const s = -q - r;
      const dist = Math.max(Math.abs(q), Math.abs(r), Math.abs(s));
      if (dist > maxR) continue;
      const x = Number((90 + size * Math.sqrt(3) * (q + r / 2)).toFixed(2));
      const y = Number((84 + size * 1.5 * r).toFixed(2));
      let fill = "#232334";
      if (dist <= 1) fill = "#f59e0b";
      else if (dist === 2) fill = "#a855f7";
      else if (dist === 3) fill = "#6366f1";
      else fill = "#2e3148";
      hexes.push({ x, y, fill });
    }
  }

  return (
    <div>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-semibold text-white">Performance</p>
          <p className="mt-0.5 text-[11px] text-zinc-500">
            Email · From last 7 days
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNotify("Opened full outreach breakdown")}
          className="text-[11px] font-medium text-sky-400 transition hover:text-sky-300"
        >
          More analysis &gt;
        </button>
      </div>

      <div className="my-3 flex justify-center">
        <svg viewBox="0 0 180 168" className="h-40 w-44">
          {hexes.map((h, i) => {
            const pts = Array.from({ length: 6 })
              .map((_, k) => {
                const a = ((60 * k - 30) * Math.PI) / 180;
                return `${(h.x + 7.2 * Math.cos(a)).toFixed(2)},${(h.y + 7.2 * Math.sin(a)).toFixed(2)}`;
              })
              .join(" ");
            return <polygon key={i} points={pts} fill={h.fill} />;
          })}
        </svg>
      </div>

      <div className="grid grid-cols-3 gap-2 text-center">
        {[
          { pct: "24.1%", label: "Opened", bar: "bg-amber-400" },
          { pct: "16.1%", label: "Clicked", bar: "bg-purple-400" },
          { pct: "12.5%", label: "Joined", bar: "bg-indigo-400" },
        ].map((m) => (
          <div
            key={m.label}
            className="flex items-center gap-2 rounded-xl bg-[#121218] px-2.5 py-2 text-left"
          >
            <span className={`h-5 w-0.5 rounded-full ${m.bar}`} />
            <div>
              <p className="text-xs font-semibold text-white tabular-nums">
                {m.pct}
              </p>
              <p className="text-[10px] text-zinc-500">{m.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 space-y-1.5 text-[11px]">
        {[
          { label: "0.1% Sent", delta: "+0.3%", dot: "bg-purple-400" },
          { label: "0.2% Unsubscribed", delta: "+0.1%", dot: "bg-indigo-400" },
          { label: "0.3% Archived", delta: "+0.7%", dot: "bg-amber-400" },
          { label: "0.4% Bounced", delta: "+1.5%", dot: "bg-sky-400" },
        ].map((r) => (
          <div key={r.label} className="flex items-center justify-between">
            <span className="text-zinc-400">{r.label}</span>
            <span className="inline-flex items-center gap-1.5 font-medium text-zinc-200 tabular-nums">
              <span className={`h-2 w-2 rounded-full ${r.dot}`} />
              {r.delta}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. Solo vs Group Walk Tracker (Image 6 Clone)                              */
/* -------------------------------------------------------------------------- */
function WalkTrackerWidget() {
  const ticks = 76;
  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-base font-semibold text-white">Walk Tracker</p>
          <div className="mt-2 flex items-center gap-4 text-xs text-zinc-400">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-purple-400" />
              Solo Walk
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-sky-400" />
              Church Group Walk
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          {[Share2, CalendarDays, Settings].map((Icon, i) => (
            <span
              key={i}
              className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#14141b] text-zinc-400"
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>

      <div className="relative mt-6">
        <svg viewBox="0 0 720 120" className="h-32 w-full overflow-visible">
          <path
            d="M 20 112 C 130 112, 130 34, 230 34 L 310 34"
            fill="none"
            stroke="url(#soloGrad)"
            strokeWidth="2.5"
          />
          <circle cx="310" cy="34" r="5" fill="#a855f7" />
          <text x="324" y="28" fill="#71717a" fontSize="10">
            Solo Walk
          </text>
          <text x="324" y="45" fill="#ffffff" fontSize="15" fontWeight="600">
            5.203k
          </text>

          <path
            d="M 300 112 C 420 112, 420 34, 520 34 L 590 34"
            fill="none"
            stroke="url(#groupGrad)"
            strokeWidth="2.5"
          />
          <circle cx="590" cy="34" r="5" fill="#38bdf8" />
          <text x="604" y="28" fill="#71717a" fontSize="10">
            Church Group
          </text>
          <text x="604" y="45" fill="#ffffff" fontSize="15" fontWeight="600">
            10.203k
          </text>

          <defs>
            <linearGradient id="soloGrad" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#a855f7" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#a855f7" stopOpacity="1" />
            </linearGradient>
            <linearGradient id="groupGrad" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="1" />
            </linearGradient>
          </defs>
        </svg>

        <div className="mt-2 flex h-5 items-end justify-between gap-[2px]">
          {Array.from({ length: ticks }).map((_, i) => (
            <span
              key={i}
              className={`w-px bg-zinc-700 ${i % 5 === 0 ? "h-4 bg-zinc-500" : "h-2.5"}`}
            />
          ))}
        </div>
        <div className="mt-1.5 flex justify-between text-[10px] text-zinc-500 tabular-nums">
          {["0", "1k", "2k", "3k", "5k", "7k", "9k", "10k", "20k"].map((v) => (
            <span key={v}>{v}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 7. Weekly Step Details (Image 7 Left Clone)                                */
/* -------------------------------------------------------------------------- */
function WeeklyStepsWidget() {
  const days = [
    { d: "Mon", h: 58 },
    { d: "Tue", h: 72 },
    { d: "Wed", h: 84 },
    { d: "Thu", h: 42 },
    { d: "Fri", h: 96 },
    { d: "Sat", h: 70 },
    { d: "Sun", h: 82 },
  ];

  return (
    <div>
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-white">
          Weekly Step Details
        </span>
        <div className="flex items-center gap-1.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#14141b] text-zinc-400">
            <Filter className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#14141b] text-zinc-400">
            <Settings className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-[1fr_140px]">
        <div className="flex h-44 items-end justify-between gap-2">
          {days.map((day) => (
            <div
              key={day.d}
              className="flex h-full flex-1 flex-col items-center justify-end"
            >
              <div
                className="w-full rounded-t-md"
                style={{
                  height: `${day.h}%`,
                  backgroundImage:
                    "repeating-linear-gradient(90deg, rgba(139,92,246,0.75) 0px, rgba(139,92,246,0.75) 2px, transparent 2px, transparent 5px)",
                }}
              />
              <span className="mt-2 text-[10px] text-zinc-500">{day.d}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-col justify-between gap-3">
          <div>
            <p className="text-[11px] text-zinc-500">Total Walks</p>
            <p className="mt-0.5 text-2xl font-semibold text-white tabular-nums">
              40,256
            </p>
            <p className="text-[10px] text-emerald-400">Grow Everyday</p>
          </div>
          <div className="rounded-xl bg-[#121218] p-3">
            <p className="text-[10px] text-emerald-400">Daily Steps</p>
            <p className="mt-0.5 text-sm font-semibold text-white tabular-nums">
              90,326
            </p>
          </div>
          <div className="rounded-xl bg-[#121218] p-3">
            <p className="text-[10px] text-rose-400">Skipped Days</p>
            <p className="mt-0.5 text-sm font-semibold text-white tabular-nums">
              4,306
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 8. Annual Step Target (Image 7 Right Clone)                                */
/* -------------------------------------------------------------------------- */
function AnnualGoalWidget() {
  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-white">Annual Step Target</p>
          <p className="mt-0.5 text-[11px] text-zinc-500">This Year</p>
        </div>
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#14141b] text-zinc-400">
          <MoreHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </div>

      <p className="mt-2 text-2xl font-semibold tracking-tight text-white tabular-nums">
        20,000,000
      </p>

      <div className="relative mt-5">
        <svg viewBox="0 0 320 120" className="h-36 w-full overflow-visible">
          <defs>
            <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M 10 105 C 45 65, 85 55, 130 72 C 175 88, 210 78, 245 75 C 275 72, 295 44, 310 35 L 310 112 L 10 112 Z"
            fill="url(#areaFill)"
          />
          <path
            d="M 10 105 C 45 65, 85 55, 130 72 C 175 88, 210 78, 245 75 C 275 72, 295 44, 310 35"
            fill="none"
            stroke="#a78bfa"
            strokeWidth="2"
          />
          {[
            [10, 105],
            [82, 62],
            [155, 78],
            [245, 75],
            [310, 35],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="3" fill="#c4b5fd" />
          ))}

          {/* Floating Tooltip on May */}
          <rect
            x="218"
            y="42"
            width="54"
            height="20"
            rx="6"
            fill="#6366f1"
          />
          <text
            x="245"
            y="55"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="10"
            fontWeight="600"
          >
            13.00k
          </text>
        </svg>

        <div className="mt-1 flex justify-between text-[10px] text-zinc-500">
          {["Jan", "Feb", "Mar", "Apr", "May", "Jun"].map((m) => (
            <span key={m}>{m}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Live Widget Preview (Used directly inside the Right Sidebar)               */
/* -------------------------------------------------------------------------- */
export function AnalyticsWidgetPreview({
  id,
}: {
  id: AnalyticsWidgetId;
}) {
  const noop = () => undefined;
  return (
    <div className="pointer-events-none select-none overflow-hidden rounded-xl bg-[#08080b] p-3">
      <div className="origin-top-left scale-[0.86] w-[116%]">
        {id === "sources-breakdown" && (
          <SourcesBreakdownWidget onNotify={noop} />
        )}
        {id === "step-flow" && <StepFlowWidget />}
        {id === "walkers-gauge" && <WalkersGaugeWidget />}
        {id === "consistency-heatmap" && <ConsistencyHeatmapWidget />}
        {id === "outreach-hex" && <OutreachHexWidget onNotify={noop} />}
        {id === "walk-tracker" && <WalkTrackerWidget />}
        {id === "weekly-steps" && <WeeklyStepsWidget />}
        {id === "annual-goal" && <AnnualGoalWidget />}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Wrapper Card with Remove Control (3-Column Grid Card)                      */
/* -------------------------------------------------------------------------- */
export function AnalyticsWidgetCard({
  widget,
  onRemove,
  onNotify,
}: {
  widget: WidgetCatalogItem;
  onRemove: (id: AnalyticsWidgetId) => void;
  onNotify: (msg: string) => void;
}) {
  const spanClass =
    widget.id === "walk-tracker" ? "md:col-span-2 lg:col-span-2" : "";
  return (
    <article
      className={`group relative rounded-[24px] bg-[#08080b] p-5 transition-all duration-300 ${spanClass}`}
    >
      <button
        type="button"
        onClick={() => onRemove(widget.id)}
        title={`Remove ${widget.title}`}
        aria-label={`Remove ${widget.title}`}
        className="absolute right-4 top-4 z-20 flex h-7 w-7 items-center justify-center rounded-lg bg-[#14141b] text-zinc-500 opacity-0 transition group-hover:opacity-100 hover:bg-[#1e1e26] hover:text-white"
      >
        <X className="h-3.5 w-3.5" aria-hidden="true" />
      </button>

      {widget.id === "sources-breakdown" && (
        <SourcesBreakdownWidget onNotify={onNotify} />
      )}
      {widget.id === "step-flow" && <StepFlowWidget />}
      {widget.id === "walkers-gauge" && <WalkersGaugeWidget />}
      {widget.id === "consistency-heatmap" && <ConsistencyHeatmapWidget />}
      {widget.id === "outreach-hex" && (
        <OutreachHexWidget onNotify={onNotify} />
      )}
      {widget.id === "walk-tracker" && <WalkTrackerWidget />}
      {widget.id === "weekly-steps" && <WeeklyStepsWidget />}
      {widget.id === "annual-goal" && <AnnualGoalWidget />}
    </article>
  );
}
