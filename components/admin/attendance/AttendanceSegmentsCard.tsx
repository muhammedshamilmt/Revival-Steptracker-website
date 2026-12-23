"use client";

import { useState } from "react";
import { RotateCcw, Users } from "lucide-react";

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
    sub: string;
    count: number;
    dotClass: string;
    barClass: string;
  }[] = [
    {
      id: "present",
      label: "Present",
      sub: "Checked in on time",
      count: counts.present,
      dotClass: "bg-emerald-500",
      barClass: "bg-emerald-500",
    },
    {
      id: "late",
      label: "Late",
      sub: "Joined after start",
      count: counts.late,
      dotClass: "bg-amber-500",
      barClass: "bg-amber-500",
    },
    {
      id: "excused",
      label: "Excused",
      sub: "Notified leader",
      count: counts.excused,
      dotClass: "bg-blue-400",
      barClass: "bg-blue-400",
    },
    {
      id: "absent",
      label: "Absent",
      sub: "No check-in",
      count: counts.absent,
      dotClass: "bg-rose-500",
      barClass: "bg-rose-500",
    },
  ];

  const denom = Math.max(1, totalWalkers);

  return (
    <article className="flex flex-col justify-between rounded-[24px] bg-[#101013] p-6 lg:col-span-5">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-sm font-medium text-zinc-400">
              Attendance Breakdown
            </h2>
            <p className="mt-1 font-display text-[30px] font-semibold tracking-tight text-white tabular-nums">
              {attendedCount}{" "}
              <span className="text-lg font-normal text-zinc-500">
                / {totalWalkers}
              </span>
            </p>
          </div>

          <div className="flex items-center gap-1.5">
            <div className="inline-flex rounded-full bg-[#08080b] p-1">
              {(["status", "groups"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setMode(tab)}
                  className={`cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-medium capitalize transition ${
                    mode === tab
                      ? "bg-[#0015ff] text-white"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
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

        {/* Segmented Progress Bar */}
        <div className="mt-4 flex h-2 w-full overflow-hidden rounded-full bg-[#08080b]">
          {statusRows.map((row) => {
            const widthPct = (row.count / denom) * 100;
            if (widthPct <= 0) return null;
            return (
              <div
                key={row.id}
                style={{ width: `${widthPct}%` }}
                className={`${row.barClass} h-full transition-all duration-300`}
              />
            );
          })}
        </div>

        {/* Filter Rows */}
        <div className="mt-5 space-y-2">
          {mode === "status"
            ? statusRows.map((row) => {
                const active = statusFilter === row.id;
                const pct = Math.round((row.count / denom) * 100);
                return (
                  <button
                    key={row.id}
                    type="button"
                    onClick={() =>
                      onSelectStatus(active ? "all" : row.id)
                    }
                    className={`flex w-full cursor-pointer items-center justify-between rounded-2xl px-3.5 py-2.5 text-left transition ${
                      active
                        ? "bg-[#0015ff]/15"
                        : "bg-[#08080b] hover:bg-[#14141a]"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`h-2.5 w-2.5 rounded-full ${row.dotClass}`}
                      />
                      <div>
                        <p className="text-xs font-medium text-white">
                          {row.label}
                        </p>
                        <p className="text-[11px] text-zinc-500">{row.sub}</p>
                      </div>
                    </div>
                    <div className="text-right tabular-nums">
                      <p className="text-xs font-semibold text-white">
                        {row.count}
                      </p>
                      <p className="text-[10px] text-zinc-500">{pct}%</p>
                    </div>
                  </button>
                );
              })
            : groupBreakdown.map((g) => {
                const active = groupFilter === g.group;
                return (
                  <button
                    key={g.group}
                    type="button"
                    onClick={() =>
                      onSelectGroup(active ? "all" : g.group)
                    }
                    className={`flex w-full cursor-pointer items-center justify-between rounded-2xl px-3.5 py-2.5 text-left transition ${
                      active
                        ? "bg-[#0015ff]/15"
                        : "bg-[#08080b] hover:bg-[#14141a]"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`h-2.5 w-2.5 rounded-full ${g.dotClass}`}
                      />
                      <div>
                        <p className="text-xs font-medium text-white">
                          {g.group}
                        </p>
                        <p className="text-[11px] text-zinc-500">
                          {g.attended} / {g.total} walkers
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-white tabular-nums">
                      {g.pct}%
                    </span>
                  </button>
                );
              })}
        </div>
      </div>

      <p className="mt-4 flex items-center gap-1.5 text-[11px] text-zinc-500">
        <Users className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
        Click any row above to filter the check-in sheet below.
      </p>
    </article>
  );
}
