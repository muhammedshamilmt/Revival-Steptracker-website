"use client";

import { useMemo, useState } from "react";
import { Radio } from "lucide-react";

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

const MIN_Y = 55;
const MAX_Y = 100;
const TARGET_PCT = 85;
const SVG_W = 560;
const SVG_H = 150;
const PAD_X = 12;
const PAD_Y = 14;

function yForPct(pct: number): number {
  const clamped = Math.max(MIN_Y, Math.min(MAX_Y, pct));
  const ratio = (MAX_Y - clamped) / (MAX_Y - MIN_Y);
  return PAD_Y + ratio * (SVG_H - PAD_Y * 2);
}

export function AttendanceTrendCard({
  sessions,
  selectedSessionId,
  onSelectSession,
}: AttendanceTrendCardProps) {
  const [range, setRange] = useState<"4w" | "8w">("8w");
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const visibleSessions = useMemo(
    () => (range === "4w" ? sessions.slice(-4) : sessions),
    [sessions, range],
  );

  const activeIdx = useMemo(() => {
    if (hoveredIdx !== null && visibleSessions[hoveredIdx]) return hoveredIdx;
    const sel = visibleSessions.findIndex((s) => s.id === selectedSessionId);
    return sel >= 0 ? sel : Math.max(0, visibleSessions.length - 1);
  }, [hoveredIdx, visibleSessions, selectedSessionId]);

  const activePoint = visibleSessions[activeIdx];
  const points = useMemo(() => {
    if (visibleSessions.length === 0) return [];
    return visibleSessions.map((s, idx) => {
      const x =
        visibleSessions.length === 1
          ? SVG_W / 2
          : PAD_X + (idx / (visibleSessions.length - 1)) * (SVG_W - PAD_X * 2);
      const y = yForPct(s.pct);
      return { ...s, x, y, idx };
    });
  }, [visibleSessions]);

  const linePath = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(" ");
  const areaPath =
    points.length > 0
      ? `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${SVG_H - PAD_Y} L ${points[0].x.toFixed(1)} ${SVG_H - PAD_Y} Z`
      : "";

  const targetY = yForPct(TARGET_PCT);
  const tooltipLeftPct =
    points.length > 1
      ? Math.max(14, Math.min(86, (activeIdx / (points.length - 1)) * 100))
      : 50;

  return (
    <article className="flex flex-col justify-between rounded-[24px] bg-[#101013] p-6 lg:col-span-7">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-medium text-zinc-400">
              Walk Attendance Trend
            </h2>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#0015ff]/20 px-2 py-0.5 text-[10px] font-medium text-blue-300">
              <Radio className="h-3 w-3" aria-hidden="true" />
              Pilot Live
            </span>
          </div>
          {activePoint && (
            <p className="mt-1 font-display text-[30px] font-semibold tracking-tight text-white tabular-nums">
              {activePoint.pct}%{" "}
              <span className="text-sm font-normal text-zinc-400">
                ({activePoint.attended}/{activePoint.total} walkers ·{" "}
                {activePoint.dateShort})
              </span>
            </p>
          )}
        </div>

        <div className="inline-flex items-center gap-1 rounded-full bg-[#08080b] p-1">
          {(["4w", "8w"] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRange(r)}
              className={`cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition ${
                range === r
                  ? "bg-[#0015ff] text-white"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              {r === "4w" ? "4 Walks" : "8 Walks"}
            </button>
          ))}
        </div>
      </div>

      {/* SVG Trend Chart */}
      <div className="relative mt-10 pt-4">
        {activePoint && (
          <div
            className="pointer-events-none absolute -top-4 z-10 -translate-x-1/2 transition-[left] duration-150 ease-out"
            style={{ left: `${tooltipLeftPct}%` }}
          >
            <div className="rounded-xl bg-[#181822] px-3 py-1.5 text-center shadow-[0_12px_32px_rgba(0,0,0,0.85)]">
              <p className="whitespace-nowrap text-[11px] font-semibold text-white tabular-nums">
                {activePoint.pct}% · {activePoint.title}
              </p>
            </div>
          </div>
        )}

        <svg
          viewBox={`0 0 ${SVG_W} ${SVG_H}`}
          className="h-40 w-full overflow-visible"
          role="img"
          aria-label="Prayer walk attendance trend"
          onMouseLeave={() => setHoveredIdx(null)}
        >
          <defs>
            <linearGradient id="attTrendGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0015ff" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#0015ff" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* 85% Target Dashed Line */}
          <line
            x1={PAD_X}
            y1={targetY}
            x2={SVG_W - PAD_X}
            y2={targetY}
            stroke="rgba(255,255,255,0.14)"
            strokeDasharray="4 4"
          />
          <text
            x={SVG_W - PAD_X}
            y={targetY - 5}
            textAnchor="end"
            className="fill-zinc-500 text-[10px]"
          >
            85% target
          </text>

          {areaPath && <path d={areaPath} fill="url(#attTrendGrad)" />}
          {linePath && (
            <path
              d={linePath}
              fill="none"
              stroke="#3b82f6"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}

          {points.map((p) => {
            const isActive = p.idx === activeIdx;
            return (
              <g
                key={p.id}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredIdx(p.idx)}
                onClick={() => onSelectSession(p.id)}
              >
                <rect
                  x={p.x - 24}
                  y={0}
                  width={48}
                  height={SVG_H}
                  fill="transparent"
                />
                {isActive && (
                  <line
                    x1={p.x}
                    y1={PAD_Y}
                    x2={p.x}
                    y2={SVG_H - PAD_Y}
                    stroke="rgba(59,130,246,0.45)"
                    strokeWidth="1.5"
                  />
                )}
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={isActive ? 5 : 3.5}
                  fill={isActive ? "#0015ff" : "#3b82f6"}
                  stroke="#dbeafe"
                  strokeWidth={isActive ? 2 : 1}
                />
              </g>
            );
          })}
        </svg>

        <div className="mt-2 flex items-center justify-between text-[11px] text-zinc-500">
          {visibleSessions.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => onSelectSession(s.id)}
              className={`cursor-pointer transition ${
                s.id === selectedSessionId
                  ? "font-semibold text-white"
                  : "hover:text-zinc-300"
              }`}
            >
              {s.dateShort}
            </button>
          ))}
        </div>
      </div>
    </article>
  );
}
