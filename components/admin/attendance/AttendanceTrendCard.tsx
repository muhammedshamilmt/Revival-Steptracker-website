"use client";

import { useMemo } from "react";
import { BarChart3, Sparkles, TrendingUp } from "lucide-react";

export interface WalkSessionPoint {
  id: string;
  title: string;
  dateShort: string;
  attended: number;
  total: number;
  pct: number;
}

interface AttendanceTrendCardProps {
  sessions: WalkSessionPoint[];
  selectedSessionId: string;
  onSelectSession: (id: string) => void;
}

const OUTER_DOTS = 32;
const INNER_DOTS = 24;

export function AttendanceTrendCard({
  sessions,
  selectedSessionId,
  onSelectSession,
}: AttendanceTrendCardProps) {
  const activeSession = useMemo(
    () =>
      sessions.find((s) => s.id === selectedSessionId) ??
      sessions[sessions.length - 1],
    [sessions, selectedSessionId],
  );

  const pct = activeSession?.pct ?? 90;
  const activeOuterCount = Math.round((pct / 100) * OUTER_DOTS);
  const activeInnerCount = Math.round((pct / 100) * INNER_DOTS);

  const outerRingDots = useMemo(
    () =>
      Array.from({ length: OUTER_DOTS }, (_, i) => {
        const angle = (i / OUTER_DOTS) * Math.PI * 2 - Math.PI / 2;
        const r = 92;
        return {
          cx: Number((120 + Math.cos(angle) * r).toFixed(2)),
          cy: Number((120 + Math.sin(angle) * r).toFixed(2)),
          active: i < activeOuterCount,
        };
      }),
    [activeOuterCount],
  );

  const innerRingDots = useMemo(
    () =>
      Array.from({ length: INNER_DOTS }, (_, i) => {
        const angle = (i / INNER_DOTS) * Math.PI * 2 - Math.PI / 2;
        const r = 68;
        return {
          cx: Number((120 + Math.cos(angle) * r).toFixed(2)),
          cy: Number((120 + Math.sin(angle) * r).toFixed(2)),
          active: i < activeInnerCount,
        };
      }),
    [activeInnerCount],
  );

  return (
    <article className="flex flex-col justify-between rounded-[24px] bg-[#101013] p-6 lg:col-span-7">
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-lg font-semibold tracking-tight text-white">
            Walk Attendance Report
          </h2>
          <p className="text-xs text-zinc-400">
            {activeSession?.title ?? "Advent Street Walk"} ·{" "}
            {activeSession?.dateShort ?? "Dec 22"}
          </p>
        </div>

        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#16161c] text-emerald-400">
          <Sparkles className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>

      {/* 3-Column Cloned Radial Layout */}
      <div className="mt-6 grid grid-cols-1 items-center gap-6 sm:grid-cols-[1fr_240px_1fr]">
        {/* Left Metrics Column */}
        <div className="space-y-5">
          <div>
            <p className="flex items-center gap-1.5 text-xs text-zinc-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Weekly
            </p>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="font-display text-2xl font-semibold text-white tabular-nums">
                {activeSession?.attended.toLocaleString() ?? "126"}
              </span>
              <span className="text-xs font-semibold text-emerald-400 tabular-nums">
                ↑ {pct}%
              </span>
            </div>
            <p className="mt-0.5 text-[11px] text-zinc-500">
              Compared to 108 last week
            </p>
          </div>

          <ul className="space-y-1.5 text-xs text-zinc-300">
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
              United Kingdom
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              India
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
              United States
            </li>
          </ul>

          <div className="space-y-2.5 pt-1">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-500/25 text-indigo-300">
                <BarChart3 className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[11px] text-zinc-500">Total check-ins</p>
                <p className="text-xs font-semibold text-white tabular-nums">
                  12,480
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#16161c] text-zinc-300">
                <TrendingUp className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[11px] text-zinc-500">Active walks</p>
                <p className="text-xs font-semibold text-white tabular-nums">
                  214
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Center Dual-Ring Radial Dot Gauge */}
        <div className="relative mx-auto flex h-[240px] w-[240px] items-center justify-center">
          <svg
            viewBox="0 0 240 240"
            className="h-full w-full"
            role="img"
            aria-label={`Walk attendance at ${pct}%`}
          >
            <defs>
              <filter id="dotGlow" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="2.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Outer Purple Dot Ring */}
            {outerRingDots.map((dot, idx) => (
              <circle
                key={`o-${idx}`}
                cx={dot.cx}
                cy={dot.cy}
                r="5.2"
                fill={dot.active ? "#7c3aed" : "#221b38"}
                opacity={dot.active ? 0.95 : 0.45}
                filter={dot.active ? "url(#dotGlow)" : undefined}
              />
            ))}

            {/* Inner Emerald Dot Ring */}
            {innerRingDots.map((dot, idx) => (
              <circle
                key={`i-${idx}`}
                cx={dot.cx}
                cy={dot.cy}
                r="4.8"
                fill={dot.active ? "#10b981" : "#112b23"}
                opacity={dot.active ? 1 : 0.4}
                filter={dot.active ? "url(#dotGlow)" : undefined}
              />
            ))}
          </svg>

          {/* Center Summary Readout */}
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="mb-1 flex h-6 w-6 items-center justify-center rounded-lg bg-[#16161c] text-emerald-400">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <p className="font-display text-3xl font-semibold tracking-tight text-white tabular-nums">
              {pct}%
            </p>
            <p className="mt-0.5 text-[10px] font-semibold tracking-widest text-zinc-400 uppercase">
              SUMMARY
            </p>
          </div>
        </div>

        {/* Right Metrics Column */}
        <div className="space-y-5 sm:text-right">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs text-zinc-400">
              <span className="h-2 w-2 rounded-full bg-amber-400" />
              Monthly
            </p>
            <div className="mt-1 flex items-baseline gap-2 sm:justify-end">
              <span className="text-xs font-semibold text-emerald-400 tabular-nums">
                ↑ 12%
              </span>
              <span className="font-display text-2xl font-semibold text-white tabular-nums">
                7,840
              </span>
            </div>
            <p className="mt-0.5 text-[11px] text-zinc-500">
              Compared to 7,000 last month
            </p>
          </div>

          <div>
            <p className="inline-flex items-center gap-1.5 text-xs text-zinc-400">
              <span className="h-2 w-2 rounded-full bg-rose-400" />
              Annual
            </p>
            <div className="mt-1 flex items-baseline gap-2 sm:justify-end">
              <span className="text-xs font-semibold text-emerald-400 tabular-nums">
                ↑ 23%
              </span>
              <span className="font-display text-2xl font-semibold text-white tabular-nums">
                48.6M
              </span>
            </div>
            <p className="mt-0.5 text-[11px] text-zinc-500">
              Compared to 39.5M last year
            </p>
          </div>

          <div className="space-y-1.5 pt-2 text-xs">
            <div className="flex items-center justify-between gap-4 sm:justify-end">
              <span className="text-zinc-400">London</span>
              <span className="font-semibold text-white tabular-nums">
                4,820
              </span>
            </div>
            <div className="flex items-center justify-between gap-4 sm:justify-end">
              <span className="text-zinc-400">Kochi</span>
              <span className="font-semibold text-white tabular-nums">
                3,910
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Walk Session Selector Strip */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-1.5 rounded-2xl bg-[#08080b] p-1.5">
        {sessions.map((s) => {
          const active = s.id === activeSession?.id;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => onSelectSession(s.id)}
              className={`cursor-pointer rounded-xl px-2.5 py-1 text-[11px] font-medium transition ${
                active
                  ? "bg-[#1e1e26] text-white"
                  : "text-zinc-500 hover:text-zinc-200"
              }`}
            >
              {s.dateShort}
            </button>
          );
        })}
      </div>
    </article>
  );
}
