"use client";

import { useMemo, useState } from "react";
import { TrendingUp } from "lucide-react";
import { CustomSelect } from "@/components/admin/shared/CustomSelect";

export type ForecastPeriod = "term" | "month" | "quarter";

interface ForecastPeriodData {
 label: string;
 headline: string;
 denominator: string;
 deltaText: string;
 targetPill: string;
 projectedPill: string;
 splitCol: number;
 startLabel: string;
 midLabel: string;
 endLabel: string;
 columnHeights: number[];
}

const TOTAL_COLS = 72;
const TOTAL_ROWS = 11;

const FORECAST_DATA: Record<ForecastPeriod, ForecastPeriodData> = {
 term: {
 label: "Pilot Cycle",
 headline: "1,942",
 denominator: "/ 2,200",
 deltaText: "+7.8% vs last week",
 targetPill: "Pilot Target Achieved 88%",
 projectedPill: "+9.4% Walkers Projected",
 splitCol: 38,
 startLabel: "Nov 10",
 midLabel: "Dec 22 · Today",
 endLabel: "Jan 26",
 columnHeights: [
 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 10, 10, 10, 10, 10,
 10, 10, 10, 9, 9, 9, 9, 9, 9, 8, 8, 8, 8, 8, 8, 8, 7, 7, 7, 6, 6, 5, 4,
 ],
 },
 month: {
 label: "Month",
 headline: "2,018",
 denominator: "/ 2,200",
 deltaText: "+6.2% vs Nov avg",
 targetPill: "Monthly Target Achieved 92%",
 projectedPill: "+11.2% Walkers Projected",
 splitCol: 42,
 startLabel: "Dec 01",
 midLabel: "Dec 22 · Today",
 endLabel: "Dec 31",
 columnHeights: [
 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 10, 10, 10,
 10, 10, 10, 10, 10, 10, 9, 9, 9, 9, 9, 9, 9, 8, 8, 8, 8, 8, 7, 7, 7, 7,
 6, 6, 5, 4,
 ],
 },
 quarter: {
 label: "Quarter",
 headline: "1,860",
 denominator: "/ 2,200",
 deltaText: "+14.2% vs Q3",
 targetPill: "Quarter Target Achieved 85%",
 projectedPill: "+8.1% Walkers Projected",
 splitCol: 35,
 startLabel: "Oct 06",
 midLabel: "Dec 22 · Today",
 endLabel: "Feb 16",
 columnHeights: [
 11, 11, 11, 11, 11, 11, 11, 11, 11, 10, 10, 10, 10, 10, 10, 10, 9, 9, 9,
 9, 9, 9, 8, 8, 8, 8, 8, 8, 7, 7, 7, 7, 6, 6, 6, 5, 4,
 ],
 },
};

function getDotColor(rowIdx: number, activeRows: number): string {
 const distFromBottom = TOTAL_ROWS - 1 - rowIdx;
 if (activeRows === 0 || distFromBottom >= activeRows) {
 return "#1c1c24";
 }
 if (rowIdx <= 2) return "#10B981";
 if (rowIdx <= 6) return "#3B82F6";
 return "#F59E0B";
}

export function AttendanceForecastSection({
 title = "Prayer Walk & Attendance Forecast",
}: {
 title?: string;
}) {
 const [period, setPeriod] = useState<ForecastPeriod>("term");
 const [hoveredCol, setHoveredCol] = useState<number | null>(null);

 const data = FORECAST_DATA[period];
 const totalCount = 2200;

 const colSpacing = 12;
 const rowSpacing = 12;
 const padX = 8;
 const padTop = 34;
 const svgWidth = padX * 2 + (TOTAL_COLS - 1) * colSpacing;
 const svgHeight = padTop + (TOTAL_ROWS - 1) * rowSpacing + 16;

 const splitX = padX + data.splitCol * colSpacing;
 const splitPct = Math.round((data.splitCol / (TOTAL_COLS - 1)) * 100);

 const hoverSummary = useMemo(() => {
 if (hoveredCol === null) return null;
 const isProjected = hoveredCol > data.splitCol;
 const activeRows = data.columnHeights[hoveredCol] ?? 8;
 const simulatedCount = isProjected
 ? Math.min(
 2160,
 1910 +
 Math.round(
 ((hoveredCol - data.splitCol) / (TOTAL_COLS - data.splitCol)) *
 250,
 ),
 )
 : Math.round(1450 + (activeRows / TOTAL_ROWS) * 620);
 const pct = Math.round((simulatedCount / totalCount) * 100);
 return {
 label: isProjected
 ? `Projected Walk #${hoveredCol + 1} · ${simulatedCount.toLocaleString()}/${totalCount.toLocaleString()} (${pct}%)`
 : `Session #${hoveredCol + 1} · ${simulatedCount.toLocaleString()}/${totalCount.toLocaleString()} (${pct}%)`,
 };
 }, [hoveredCol, data]);

 return (
 <section
 aria-labelledby="forecast-heading"
 className="mt-6 rounded-[24px] bg-[#101013] p-6"
 >
 <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
 <div>
 <h2
 id="forecast-heading"
 className="text-sm font-medium text-zinc-300"
 >
 {title}
 </h2>
 <div className="mt-1.5 flex flex-wrap items-baseline gap-3">
 <p className="font-display text-3xl font-semibold tracking-tight text-white tabular-nums">
 {data.headline}{" "}
 <span className="text-lg font-medium text-zinc-500">
 {data.denominator}
 </span>
 </p>
 <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-400">
 <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
 {data.deltaText}
 </span>
 </div>
 </div>

 <div className="flex flex-col items-start gap-3 md:items-end">
 <div className="flex flex-wrap items-center gap-2">
 <span className="rounded-full bg-[#0015ff]/15 px-3 py-1 text-xs font-medium text-blue-300">
 {data.targetPill}
 </span>

 <CustomSelect
 ariaLabel="Select forecast period"
 size="sm"
 rounded="full"
 value={period}
 onChange={(val) => {
 setPeriod(val as ForecastPeriod);
 setHoveredCol(null);
 }}
 className="w-32"
 options={[
 { value: "term", label: "Pilot Cycle" },
 { value: "month", label: "Month" },
 { value: "quarter", label: "Quarter" },
 ]}
 />
 </div>

 <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-zinc-400">
 <span className="inline-flex items-center gap-1.5">
 <span className="h-2 w-2 rounded-full bg-emerald-500" />
 Above Target
 </span>
 <span className="inline-flex items-center gap-1.5">
 <span className="h-2 w-2 rounded-full bg-blue-500" />
 On Track
 </span>
 <span className="inline-flex items-center gap-1.5">
 <span className="h-2 w-2 rounded-full bg-amber-500" />
 Needs Focus
 </span>
 </div>
 </div>
 </div>

 {/* Dot-Matrix Chart */}
 <div className="relative mt-6">
 <div
 className="pointer-events-none hidden items-center rounded-full bg-[#08080b]/95 px-3 py-1 text-xs font-medium text-white shadow-sm backdrop-blur-xs sm:flex"
 style={{
 position: "absolute",
 top: "2px",
 left: `calc(${Math.min(68, splitPct + 2)}%)`,
 }}
 >
 {hoverSummary ? (
 <span>{hoverSummary.label}</span>
 ) : (
 <span>
 <span className="text-emerald-400">
 {data.projectedPill.split(" ")[0]}
 </span>{" "}
 {data.projectedPill.split(" ").slice(1).join(" ")}
 </span>
 )}
 </div>

 <div className="w-full overflow-x-auto">
 <svg
 viewBox={`0 0 ${svgWidth} ${svgHeight}`}
 className="h-auto w-full min-w-[640px]"
 role="img"
 aria-label="Prayer walk participation forecast dot matrix"
 onMouseLeave={() => setHoveredCol(null)}
 >
 {Array.from({ length: TOTAL_COLS }).map((_, colIdx) => {
 const cx = padX + colIdx * colSpacing;
 const activeRows = data.columnHeights[colIdx] ?? 0;
 const isHovered = hoveredCol === colIdx;

 return (
 <g
 key={colIdx}
 onMouseEnter={() => setHoveredCol(colIdx)}
 className="cursor-pointer"
 >
 <rect
 x={cx - colSpacing / 2}
 y={padTop - 8}
 width={colSpacing}
 height={TOTAL_ROWS * rowSpacing + 12}
 fill="transparent"
 />
 {Array.from({ length: TOTAL_ROWS }).map((__, rowIdx) => {
 const cy = padTop + rowIdx * rowSpacing;
 const fill = getDotColor(rowIdx, activeRows);
 return (
 <circle
 key={rowIdx}
 cx={cx}
 cy={cy}
 r={isHovered ? 3.5 : 3.0}
 fill={fill}
 opacity={
 hoveredCol !== null &&
 !isHovered &&
 fill === "#1c1c24"
 ? 0.55
 : 1
 }
 />
 );
 })}
 </g>
 );
 })}

 {/* Current Marker */}
 <g
 style={{
 transform: `translateX(${
 hoveredCol !== null
 ? (hoveredCol - data.splitCol) * colSpacing
 : 0
 }px)`,
 transition: "transform 90ms ease-out",
 pointerEvents: "none",
 }}
 >
 <line
 x1={splitX}
 y1={padTop - 16}
 x2={splitX}
 y2={padTop + (TOTAL_ROWS - 1) * rowSpacing + 8}
 stroke="#60a5fa"
 strokeWidth="1.5"
 />
 <circle cx={splitX} cy={padTop - 16} r="3.2" fill="#60a5fa" />
 </g>
 </svg>
 </div>

 <div className="mt-2 flex items-center justify-between text-xs text-zinc-500">
 <span>{data.startLabel}</span>
 <span className="font-semibold text-white">{data.midLabel}</span>
 <span>{data.endLabel}</span>
 </div>
 </div>
 </section>
 );
}
