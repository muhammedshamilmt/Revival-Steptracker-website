"use client";

import { useState } from "react";
import { Clock, RotateCcw } from "lucide-react";

export type AttendanceStatus = "present" | "late" | "excused" | "absent";
export type StatusFilter = "all" | AttendanceStatus;

export interface GroupBreakdownItem {
  group: string;
  attended: number;
  total: number;
  pct: number;
  dotClass: string;
  barClass: string;
}

interface AttendanceSegmentsCardProps {
  totalWalkers: number;
  attendedCount: number;
  counts: Record<AttendanceStatus, number>;
  groupBreakdown: GroupBreakdownItem[];
  statusFilter: StatusFilter;
  groupFilter: string;
  onSelectStatus: (status: StatusFilter) => void;
  onSelectGroup: (group: string) => void;
  onResetFilters: () => void;
}

// Symmetric beeswarm dot column heights (centered vertically)
const BEESWARM_COLS = [
  1, 0, 1, 1, 0, 2, 1, 3, 2, 4, 3, 5, 4, 3, 6, 5, 4, 5, 7, 6, 5, 6, 7, 5, 4,
  5, 6, 4, 3, 4, 3, 2, 3, 2, 1, 2, 1, 0, 1, 0, 1,
];

export function AttendanceSegmentsCard({
  totalWalkers,
  attendedCount,
  counts,
  groupBreakdown,
  statusFilter,
  groupFilter,
  onSelectStatus,
  onSelectGroup,
  onResetFilters,
}: AttendanceSegmentsCardProps) {
  const [mode, setMode] = useState<"status" | "groups">("status");

  const statusRows: {
    id: AttendanceStatus;
    label: string;
    count: number;
    dotClass: string;
    barClass: string;
  }[] = [
    {
      id: "present",
      label: "Present",
      count: counts.present,
      dotClass: "bg-blue-500",
      barClass: "bg-blue-500",
    },
    {
      id: "late",
      label: "Late",
      count: counts.late,
      dotClass: "bg-indigo-400",
      barClass: "bg-indigo-400",
    },
    {
      id: "excused",
      label: "Excused",
      count: counts.excused,
      dotClass: "bg-purple-400",
      barClass: "bg-purple-400",
    },
    {
      id: "absent",
      label: "Absent",
      count: counts.absent,
      dotClass: "bg-rose-500",
      barClass: "bg-rose-500",
    },
  ];

  const denom = Math.max(1, totalWalkers);
  const attendedPct = Math.round((attendedCount / denom) * 100);

  return (
    <article className="flex flex-col justify-between rounded-[24px] bg-[#101013] p-6 lg:col-span-5">
      {/* Top Header (Cloned from reference Offer card) */}
      <div>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-500/25 text-xs font-semibold text-indigo-200">
              RS
            </span>
            <div>
              <h2 className="text-sm font-semibold text-white">
                Pilot Check-in Breakdown
              </h2>
              <p className="text-xs text-zinc-400">
                Advent Street Walk · 4 Church Groups
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/15 px-2.5 py-1 text-[11px] font-medium text-rose-300">
              <Clock className="h-3 w-3" aria-hidden="true" />
              Check-in Live
            </span>
            {(statusFilter !== "all" || groupFilter !== "all") && (
              <button
                type="button"
                onClick={onResetFilters}
                aria-label="Reset breakdown filters"
                title="Reset filters"
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-[#16161c] text-zinc-300 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Big Headline + Percentile Pill */}
        <div className="mt-5">
          <p className="text-[11px] font-medium tracking-wider text-zinc-500 uppercase">
            Total Checked In
          </p>
          <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="font-display text-3xl font-semibold tracking-tight text-white tabular-nums">
                {attendedCount}{" "}
                <span className="text-lg font-normal text-zinc-500">
                  / {totalWalkers}
                </span>
              </span>
              <span className="rounded-full bg-indigo-500/20 px-2.5 py-0.5 text-[11px] font-medium text-indigo-200 tabular-nums">
                P{attendedPct} of pilot
              </span>
            </div>

            <div className="inline-flex rounded-full bg-[#08080b] p-0.5">
              {(["status", "groups"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setMode(tab)}
                  className={`cursor-pointer rounded-full px-2.5 py-1 text-[10.5px] font-medium capitalize transition ${
                    mode === tab
                      ? "bg-[#1e1e26] text-white"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Segmented Pill Bar with Gaps */}
        <div className="mt-4 flex h-2.5 w-full gap-1">
          {statusRows.map((row) => {
            const widthPct = (row.count / denom) * 100;
            if (widthPct <= 0) return null;
            return (
              <button
                key={row.id}
                type="button"
                onClick={() =>
                  onSelectStatus(statusFilter === row.id ? "all" : row.id)
                }
                title={`${row.label}: ${row.count}`}
                style={{ width: `${widthPct}%` }}
                className={`${row.barClass} h-full cursor-pointer rounded-full transition-opacity hover:opacity-85`}
              />
            );
          })}
        </div>

        {/* Inline Clickable Legend */}
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs">
          {mode === "status"
            ? statusRows.map((row) => {
                const active = statusFilter === row.id;
                return (
                  <button
                    key={row.id}
                    type="button"
                    onClick={() => onSelectStatus(active ? "all" : row.id)}
                    className={`inline-flex cursor-pointer items-center gap-1.5 transition ${
                      active ? "font-semibold text-white" : "text-zinc-300 hover:text-white"
                    }`}
                  >
                    <span className={`h-2 w-2 rounded-sm ${row.dotClass}`} />
                    <span>{row.label}</span>
                    <span className="font-semibold text-white tabular-nums">
                      {row.count}
                    </span>
                  </button>
                );
              })
            : groupBreakdown.map((g) => {
                const active = groupFilter === g.group;
                return (
                  <button
                    key={g.group}
                    type="button"
                    onClick={() => onSelectGroup(active ? "all" : g.group)}
                    className={`inline-flex cursor-pointer items-center gap-1.5 transition ${
                      active ? "font-semibold text-white" : "text-zinc-300 hover:text-white"
                    }`}
                  >
                    <span className={`h-2 w-2 rounded-sm ${g.dotClass}`} />
                    <span>{g.group.split(" ")[0]}</span>
                    <span className="font-semibold text-white tabular-nums">
                      {g.pct}%
                    </span>
                  </button>
                );
              })}
        </div>
      </div>

      {/* Bottom Beeswarm Step Distribution (Cloned from Base Salary · Market) */}
      <div className="mt-6 rounded-2xl bg-[#08080b] p-4">
        <div className="flex items-center justify-between text-[11px] text-zinc-400">
          <span className="font-medium tracking-wider uppercase">
            Step Distribution · Pilot
          </span>
          <span>245 walks · 4 groups</span>
        </div>

        <div className="relative mt-5">
          {/* Top Marker Labels */}
          <div className="mb-1 flex justify-center gap-6 text-[10.5px] font-medium">
            <span className="text-amber-300">Goal 8k</span>
            <span className="text-rose-300">Peak 11.2k</span>
          </div>

          {/* Symmetric Beeswarm SVG with P25-P75 Box */}
          <svg
            viewBox="0 0 360 74"
            className="h-20 w-full overflow-visible"
            role="img"
            aria-label="Walker step count distribution beeswarm"
          >
            {/* P25-P75 Shaded Band */}
            <rect
              x="110"
              y="4"
              width="145"
              height="66"
              rx="8"
              fill="rgba(255,255,255,0.04)"
            />

            {/* Dashed Goal & Peak Vertical Lines */}
            <line
              x1="176"
              y1="2"
              x2="176"
              y2="72"
              stroke="rgba(251,191,36,0.5)"
              strokeDasharray="3 3"
            />
            <line
              x1="232"
              y1="2"
              x2="232"
              y2="72"
              stroke="rgba(244,63,94,0.5)"
              strokeDasharray="3 3"
            />

            {BEESWARM_COLS.map((count, colIdx) => {
              const cx = 12 + colIdx * 8.3;
              const centerY = 37;
              const color =
                colIdx < 15
                  ? "#a855f7"
                  : colIdx < 27
                    ? "#6366f1"
                    : "#3b82f6";
              return Array.from({ length: count }).map((_, rowIdx) => {
                const offset = (rowIdx - (count - 1) / 2) * 7;
                return (
                  <circle
                    key={`${colIdx}-${rowIdx}`}
                    cx={cx}
                    cy={centerY + offset}
                    r="2.4"
                    fill={color}
                  />
                );
              });
            })}
          </svg>

          {/* Band Line + Floating Black Pill */}
          <div className="mt-1 flex items-center justify-between text-[10.5px] text-zinc-500 tabular-nums">
            <span>3.2k</span>
            <div className="mx-3 flex flex-1 items-center gap-2">
              <span className="text-[10px] text-zinc-400">Pilot band</span>
              <div className="relative h-px flex-1 bg-zinc-700">
                {[18, 36, 54, 72, 88].map((pos) => (
                  <span
                    key={pos}
                    style={{ left: `${pos}%` }}
                    className="absolute top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-[#08080b] ring-1 ring-zinc-400"
                  />
                ))}
              </div>
            </div>
            <span>14.8k</span>
          </div>

          <div className="mt-2.5 flex justify-center">
            <span className="rounded-full bg-[#16161c] px-3 py-1 text-[11px] font-semibold text-white tabular-nums">
              Avg 8,420 steps
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
