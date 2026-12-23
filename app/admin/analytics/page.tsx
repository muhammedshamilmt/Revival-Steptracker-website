"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Activity,
  CheckCircle2,
  Clock,
  Download,
  FileSpreadsheet,
  Footprints,
  Info,
  MapPin,
  MessageSquare,
  Plus,
  Sparkles,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import {
  AnalyticsWidgetCard,
  WIDGET_CATALOG,
  type AnalyticsWidgetId,
} from "@/components/admin/analytics/AnalyticsWidgets";
import { WidgetLibraryDrawer } from "@/components/admin/analytics/WidgetLibraryDrawer";
import { AttendanceForecastSection } from "@/components/admin/attendance/AttendanceForecastSection";
import {
  AttendanceSegmentsCard,
  type GroupBreakdownItem,
  type StatusFilter,
} from "@/components/admin/attendance/AttendanceSegmentsCard";
import {
  AttendanceTrendCard,
  type WalkSessionPoint,
} from "@/components/admin/attendance/AttendanceTrendCard";
import { CustomSelect } from "@/components/admin/shared/CustomSelect";

type AnalyticsRange = "7d" | "30d" | "cycle";

const WALK_SESSIONS_BY_RANGE: Record<AnalyticsRange, WalkSessionPoint[]> = {
  "7d": [
    { id: "d1", title: "London Dawn Walk", dateShort: "Dec 16", attended: 118, total: 140, pct: 84 },
    { id: "d2", title: "Kochi Harbor Walk", dateShort: "Dec 17", attended: 121, total: 140, pct: 86 },
    { id: "d3", title: "Austin Unity Mile", dateShort: "Dec 18", attended: 116, total: 140, pct: 83 },
    { id: "d4", title: "Berlin Prayer Walk", dateShort: "Dec 19", attended: 124, total: 140, pct: 89 },
    { id: "d5", title: "London Dawn Walk", dateShort: "Dec 20", attended: 122, total: 140, pct: 87 },
    { id: "d6", title: "Kochi Harbor Walk", dateShort: "Dec 21", attended: 127, total: 140, pct: 91 },
    { id: "d7", title: "Global Prayer Day", dateShort: "Dec 22", attended: 131, total: 140, pct: 94 },
    { id: "d8", title: "Advent Street Walk", dateShort: "Dec 23", attended: 126, total: 140, pct: 90 },
  ],
  "30d": [
    { id: "m1", title: "London Dawn Walk", dateShort: "Nov 03", attended: 108, total: 140, pct: 77 },
    { id: "m2", title: "Kochi Harbor Walk", dateShort: "Nov 10", attended: 115, total: 140, pct: 82 },
    { id: "m3", title: "Austin Unity Mile", dateShort: "Nov 17", attended: 111, total: 140, pct: 79 },
    { id: "m4", title: "Berlin Prayer Walk", dateShort: "Nov 24", attended: 120, total: 140, pct: 86 },
    { id: "m5", title: "London Dawn Walk", dateShort: "Dec 01", attended: 118, total: 140, pct: 84 },
    { id: "m6", title: "Kochi Harbor Walk", dateShort: "Dec 08", attended: 124, total: 140, pct: 89 },
    { id: "m7", title: "Global Prayer Day", dateShort: "Dec 15", attended: 129, total: 140, pct: 92 },
    { id: "m8", title: "Advent Street Walk", dateShort: "Dec 22", attended: 126, total: 140, pct: 90 },
  ],
  cycle: [
    { id: "c1", title: "Pilot Kickoff", dateShort: "Oct 06", attended: 96, total: 140, pct: 69 },
    { id: "c2", title: "London Dawn Walk", dateShort: "Oct 20", attended: 104, total: 140, pct: 74 },
    { id: "c3", title: "Kochi Harbor Walk", dateShort: "Nov 03", attended: 108, total: 140, pct: 77 },
    { id: "c4", title: "Austin Unity Mile", dateShort: "Nov 17", attended: 114, total: 140, pct: 81 },
    { id: "c5", title: "Berlin Prayer Walk", dateShort: "Dec 01", attended: 121, total: 140, pct: 86 },
    { id: "c6", title: "Global Prayer Day", dateShort: "Dec 15", attended: 129, total: 140, pct: 92 },
    { id: "c7", title: "Advent Street Walk", dateShort: "Dec 22", attended: 126, total: 140, pct: 90 },
    { id: "c8", title: "Christmas Eve Watch", dateShort: "Dec 23", attended: 132, total: 140, pct: 94 },
  ],
};

const GROUP_BREAKDOWN: GroupBreakdownItem[] = [
  {
    group: "Grace City Church",
    attended: 44,
    total: 48,
    pct: 92,
    dotClass: "bg-emerald-400",
    barClass: "bg-emerald-400",
  },
  {
    group: "New Hope Fellowship",
    attended: 38,
    total: 42,
    pct: 90,
    dotClass: "bg-sky-400",
    barClass: "bg-sky-400",
  },
  {
    group: "Hill Country Chapel",
    attended: 26,
    total: 30,
    pct: 87,
    dotClass: "bg-indigo-400",
    barClass: "bg-indigo-400",
  },
  {
    group: "Mitte Prayer Network",
    attended: 18,
    total: 20,
    pct: 90,
    dotClass: "bg-amber-400",
    barClass: "bg-amber-400",
  },
];

const RECENT_ACTIVITY_ROWS = [
  {
    id: "act-1",
    actor: "Daniel Mathews",
    group: "All Groups · Pilot 1",
    action: "Published weekly step goal target",
    target: "8,000 steps / day",
    time: "12 min ago",
    status: "Completed",
  },
  {
    id: "act-2",
    actor: "Sarah Thomas",
    group: "New Hope Fellowship",
    action: "Synced Kochi Harbor Walk QR check-ins",
    target: "38 / 42 walkers",
    time: "34 min ago",
    status: "Verified",
  },
  {
    id: "act-3",
    actor: "Hannah George",
    group: "Grace City Church",
    action: "Updated East London Dawn Walk checkpoints",
    target: "Stratford -> Hackney",
    time: "1 hr ago",
    status: "Completed",
  },
  {
    id: "act-4",
    actor: "Marcus Reed",
    group: "Hill Country Chapel",
    action: "Requested group capacity increase",
    target: "120 -> 150 walkers",
    time: "3 hrs ago",
    status: "In Review",
  },
  {
    id: "act-5",
    actor: "Lukas Weber",
    group: "Mitte Prayer Network",
    action: "Exported Berlin street coverage digest",
    target: "Week 51 Summary",
    time: "5 hrs ago",
    status: "Completed",
  },
];

const REQUEST_MESSAGE_ROWS = [
  {
    id: "req-1",
    sender: "Grace City Church",
    email: "team@gracecity.uk",
    subject: "East London Dawn Walk steward route map & check-in window",
    category: "Route Update",
    status: "Pending",
    received: "17:35",
  },
  {
    id: "req-2",
    sender: "New Hope Fellowship",
    email: "coordinators@newhopekochi.org",
    subject: "Kochi Evening Prayer Walk privacy confirmation & schedule",
    category: "Pilot 1",
    status: "Replied",
    received: "16:05",
  },
  {
    id: "req-3",
    sender: "Hill Country Chapel",
    email: "walks@hillcountryaustin.org",
    subject: "Austin Unity Mile registration nearing 120-walker cap",
    category: "Capacity",
    status: "Pending",
    received: "12:45",
  },
  {
    id: "req-4",
    sender: "Empowerment Team",
    email: "prayer@revivalsteps.com",
    subject: "New university campus prayer walk onboarding in Manchester",
    category: "Onboarding",
    status: "Resolved",
    received: "Yesterday",
  },
];

const ANALYTICS_REPORT_ROWS = [
  {
    id: "rep-1",
    name: "Pilot 1 Weekly Attendance & Check-In Summary",
    scope: "All Groups · Last 30 Days",
    format: "CSV",
    size: "140 rows · 42 KB",
    generatedBy: "Daniel Mathews",
    generatedAt: "Dec 23, 2026 · 10:15",
  },
  {
    id: "rep-2",
    name: "Street Coverage & Encrypted Trail Aggregate",
    scope: "London, Kochi, Austin, Berlin",
    format: "CSV",
    size: "4 cities · 18 KB",
    generatedBy: "Sarah Thomas",
    generatedAt: "Dec 22, 2026 · 18:40",
  },
  {
    id: "rep-3",
    name: "Church Pilot Retention & Step Benchmark",
    scope: "Full Pilot 1 Cycle",
    format: "CSV",
    size: "312 rows · 96 KB",
    generatedBy: "Hannah George",
    generatedAt: "Dec 21, 2026 · 09:20",
  },
  {
    id: "rep-4",
    name: "GDPR & Private Prayer Note Isolation Audit",
    scope: "Security & Compliance",
    format: "PDF",
    size: "14 pages · 410 KB",
    generatedBy: "RevivalStep Privacy",
    generatedAt: "Dec 20, 2026 · 14:05",
  },
];

const RANGE_METRICS: Record<
  AnalyticsRange,
  {
    coverageRate: string;
    coverageDelta: string;
    coveragePct: number;
    avgSteps: string;
    stepsDelta: string;
    stepsSplit: [number, number, number];
    avgDuration: string;
    durationDelta: string;
    durationRows: {
      label: string;
      delta: string;
      positive: boolean;
      value: string;
      dotClass: string;
      barWidth: string;
      barClass: string;
    }[];
  }
> = {
  "7d": {
    coverageRate: "86.4%",
    coverageDelta: "+6.8% vs. last week",
    coveragePct: 86,
    avgSteps: "8,120",
    stepsDelta: "+24.2% vs. forecast",
    stepsSplit: [52, 28, 20],
    avgDuration: "32' 18\"",
    durationDelta: "-3' vs. last week (faster)",
    durationRows: [
      {
        label: "Solo Walk",
        delta: "-2'",
        positive: true,
        value: "27' 10\"",
        dotClass: "bg-indigo-500",
        barWidth: "44%",
        barClass: "bg-indigo-500",
      },
      {
        label: "Church Pilot",
        delta: "-3'",
        positive: true,
        value: "38' 40\"",
        dotClass: "bg-indigo-400/80",
        barWidth: "31%",
        barClass: "bg-indigo-400/65",
      },
      {
        label: "Night Watch",
        delta: "+1'",
        positive: false,
        value: "29' 55\"",
        dotClass: "bg-indigo-300/60",
        barWidth: "25%",
        barClass: "bg-indigo-300/35",
      },
    ],
  },
  "30d": {
    coverageRate: "84.2%",
    coverageDelta: "+12.4% vs. forecast",
    coveragePct: 84,
    avgSteps: "7,840",
    stepsDelta: "+28.84% vs. forecast",
    stepsSplit: [48, 30, 22],
    avgDuration: "34' 27\"",
    durationDelta: "-3' vs. last month (steady)",
    durationRows: [
      {
        label: "Solo Walk",
        delta: "-2'",
        positive: true,
        value: "28' 19\"",
        dotClass: "bg-indigo-500",
        barWidth: "42%",
        barClass: "bg-indigo-500",
      },
      {
        label: "Church Pilot",
        delta: "-3'",
        positive: true,
        value: "41' 20\"",
        dotClass: "bg-indigo-400/80",
        barWidth: "33%",
        barClass: "bg-indigo-400/65",
      },
      {
        label: "Night Watch",
        delta: "+1'",
        positive: false,
        value: "31' 17\"",
        dotClass: "bg-indigo-300/60",
        barWidth: "25%",
        barClass: "bg-indigo-300/35",
      },
    ],
  },
  cycle: {
    coverageRate: "88.9%",
    coverageDelta: "+18.1% vs. Pilot start",
    coveragePct: 89,
    avgSteps: "8,490",
    stepsDelta: "+31.4% vs. forecast",
    stepsSplit: [45, 34, 21],
    avgDuration: "36' 05\"",
    durationDelta: "-4' vs. Q3 baseline",
    durationRows: [
      {
        label: "Solo Walk",
        delta: "-3'",
        positive: true,
        value: "29' 45\"",
        dotClass: "bg-indigo-500",
        barWidth: "40%",
        barClass: "bg-indigo-500",
      },
      {
        label: "Church Pilot",
        delta: "-4'",
        positive: true,
        value: "43' 12\"",
        dotClass: "bg-indigo-400/80",
        barWidth: "36%",
        barClass: "bg-indigo-400/65",
      },
      {
        label: "Night Watch",
        delta: "+1'",
        positive: false,
        value: "33' 08\"",
        dotClass: "bg-indigo-300/60",
        barWidth: "24%",
        barClass: "bg-indigo-300/35",
      },
    ],
  },
};

export default function AdminAnalyticsPage() {
  const [range, setRange] = useState<AnalyticsRange>("30d");
  const [selectedSessionId, setSelectedSessionId] = useState("m8");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [groupFilter, setGroupFilter] = useState("all");
  const [widgetDrawerOpen, setWidgetDrawerOpen] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);
  const [activeWidgetIds, setActiveWidgetIds] = useState<AnalyticsWidgetId[]>([]);
  const [toast, setToast] = useState<string | null>(null);

  const handleAddWidget = (id: AnalyticsWidgetId) => {
    setActiveWidgetIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    const found = WIDGET_CATALOG.find((w) => w.id === id);
    if (found) showToast(`Added "${found.title}" widget`);
  };

  const handleRemoveWidget = (id: AnalyticsWidgetId) => {
    setActiveWidgetIds((prev) => prev.filter((item) => item !== id));
    const found = WIDGET_CATALOG.find((w) => w.id === id);
    if (found) showToast(`Removed "${found.title}" widget`);
  };

  const handleCanvasDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const id = e.dataTransfer.getData("text/plain") as AnalyticsWidgetId;
    if (WIDGET_CATALOG.some((w) => w.id === id)) {
      handleAddWidget(id);
    }
  };

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  const sessions = WALK_SESSIONS_BY_RANGE[range];
  const metrics = RANGE_METRICS[range];

  const activeBreakdown = useMemo(() => {
    if (groupFilter === "all") return GROUP_BREAKDOWN;
    return GROUP_BREAKDOWN.filter((g) => g.group === groupFilter);
  }, [groupFilter]);

  const handleRangeChange = (val: string) => {
    const next = val as AnalyticsRange;
    setRange(next);
    const list = WALK_SESSIONS_BY_RANGE[next];
    setSelectedSessionId(list[list.length - 1]?.id ?? "");
  };

  const handleExportReport = () => {
    const header = "Date,Walk Session,Attended,Total,Rate %";
    const rows = sessions.map(
      (s) => `"${s.dateShort}","${s.title}",${s.attended},${s.total},${s.pct}%`
    );
    const blob = new Blob([[header, ...rows].join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `revivalstep-analytics-${range}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`Exported ${sessions.length} analytics session(s)`);
  };

  return (
    <AdminShell
      title="Analytics & Reports"
      subtitle="Street coverage telemetry, average walk metrics, attendance trends, and Pilot 1 forecasts"
      titleActions={
        <div className="flex flex-wrap items-center gap-2">
          <CustomSelect
            ariaLabel="Select analytics timeframe"
            size="sm"
            rounded="xl"
            value={range}
            onChange={handleRangeChange}
            className="w-40"
            options={[
              { value: "7d", label: "Last 7 Days" },
              { value: "30d", label: "Last 30 Days" },
              { value: "cycle", label: "Full Pilot 1" },
            ]}
          />
          <button
            type="button"
            onClick={() => setWidgetDrawerOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#121217] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#1e1e26]"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            Add Widget
          </button>
          <button
            type="button"
            onClick={handleExportReport}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#1e1e26] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#2a2a36]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Export Report
          </button>
        </div>
      }
    >
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2.5 rounded-full bg-[#16161c] px-4 py-2.5 text-[13px] font-medium text-white shadow-2xl"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
          <span>{toast}</span>
        </div>
      )}

      {/* Row 1: 3 Nested Borderless Metric Cards (Modeled on Reference) */}
      <section
        aria-label="Key analytics metrics"
        className="grid grid-cols-1 gap-5 lg:grid-cols-3"
      >
        {/* Card 1: Street Coverage Rate */}
        <article className="rounded-[24px] bg-[#08080b] p-2">
          <div className="flex items-center justify-between px-3 py-2">
            <div className="flex items-center gap-2 text-[11px] font-semibold tracking-wider text-zinc-400 uppercase">
              <MapPin className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
              <span>Street Coverage Rate</span>
            </div>
            <button
              type="button"
              onClick={() =>
                showToast("Aggregated street blocks prayed across Pilot 1")
              }
              aria-label="Street coverage metric info"
              className="rounded-full p-1 text-zinc-500 transition hover:bg-[#16161c] hover:text-zinc-200"
            >
              <Info className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="rounded-[18px] bg-[#101015] p-5">
            <p className="text-[28px] font-semibold tracking-tight text-white tabular-nums">
              {metrics.coverageRate}
            </p>
            <p className="mt-1 text-xs font-medium text-zinc-400">
              <span className="font-semibold text-emerald-400">
                {metrics.coverageDelta.split(" ")[0]}
              </span>{" "}
              {metrics.coverageDelta.split(" ").slice(1).join(" ")}
            </p>

            {/* Clean Progress Bar */}
            <div className="mt-6">
              <div className="flex items-center justify-between text-[11px] text-zinc-500">
                <span>Active city blocks</span>
                <span className="font-medium text-zinc-300 tabular-nums">
                  {metrics.coveragePct}% target
                </span>
              </div>
              <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-[#1a1a22]">
                <div
                  className="h-full rounded-full bg-sky-400 transition-all duration-300"
                  style={{ width: `${metrics.coveragePct}%` }}
                />
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between gap-2 pt-2 text-[11px]">
              <span className="inline-flex items-center gap-1.5 text-zinc-400">
                <Sparkles className="h-3 w-3 text-zinc-500" aria-hidden="true" />
                Private GPS trails stay encrypted
              </span>
              <Link
                href="/admin/attendance"
                className="font-medium text-zinc-200 underline decoration-zinc-600 underline-offset-4 transition hover:text-white"
              >
                View report
              </Link>
            </div>
          </div>
        </article>

        {/* Card 2: Avg. Steps Per Walk (Segmented Bar with Vertical Tick Dividers) */}
        <article className="rounded-[24px] bg-[#08080b] p-2">
          <div className="flex items-center justify-between px-3 py-2">
            <div className="flex items-center gap-2 text-[11px] font-semibold tracking-wider text-zinc-400 uppercase">
              <Footprints
                className="h-3.5 w-3.5 text-zinc-400"
                aria-hidden="true"
              />
              <span>Avg. Steps Per Walk</span>
            </div>
            <button
              type="button"
              onClick={() =>
                showToast("Average steps logged per completed prayer walk")
              }
              aria-label="Average steps metric info"
              className="rounded-full p-1 text-zinc-500 transition hover:bg-[#16161c] hover:text-zinc-200"
            >
              <Info className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="rounded-[18px] bg-[#101015] p-5">
            <p className="text-[28px] font-semibold tracking-tight text-white tabular-nums">
              {metrics.avgSteps}
            </p>
            <p className="mt-1 text-xs font-medium text-zinc-400">
              <span className="font-semibold text-emerald-400">
                {metrics.stepsDelta.split(" ")[0]}
              </span>{" "}
              {metrics.stepsDelta.split(" ").slice(1).join(" ")}
            </p>

            {/* 3-Column Segmented Bar with Vertical Dividers */}
            <div className="mt-5 grid grid-cols-3 gap-1.5">
              {[
                {
                  label: "% Solo Walk",
                  pct: metrics.stepsSplit[0],
                  barClass: "bg-orange-500",
                  dividerClass: "bg-orange-500/40",
                },
                {
                  label: "% Church Pilot",
                  pct: metrics.stepsSplit[1],
                  barClass: "bg-orange-400/75",
                  dividerClass: "bg-orange-400/35",
                },
                {
                  label: "% Prayer Group",
                  pct: metrics.stepsSplit[2],
                  barClass: "bg-orange-300/40",
                  dividerClass: "bg-orange-300/25",
                },
              ].map((seg) => (
                <div key={seg.label} className="flex flex-col">
                  <div className="flex items-start gap-1.5">
                    <span
                      className={`h-8 w-[1.5px] shrink-0 rounded-full ${seg.dividerClass}`}
                    />
                    <span className="text-[10px] leading-tight text-zinc-400">
                      {seg.label}
                    </span>
                  </div>
                  <div
                    className={`mt-1.5 h-2.5 w-full rounded-[4px] ${seg.barClass}`}
                  />
                </div>
              ))}
            </div>

            <div className="mt-5 flex items-center justify-between gap-2 pt-2 text-[11px]">
              <span className="inline-flex items-center gap-1.5 truncate text-zinc-400">
                <Sparkles className="h-3 w-3 shrink-0 text-zinc-500" aria-hidden="true" />
                Full report about avg. steps this cycle
              </span>
              <Link
                href="/admin/subscribers"
                className="shrink-0 font-medium text-zinc-200 underline decoration-zinc-600 underline-offset-4 transition hover:text-white"
              >
                View report
              </Link>
            </div>
          </div>
        </article>

        {/* Card 3: Avg. Walk Duration (Segmented Pill Bar + Breakdown Rows) */}
        <article className="rounded-[24px] bg-[#08080b] p-2">
          <div className="flex items-center justify-between px-3 py-2">
            <div className="flex items-center gap-2 text-[11px] font-semibold tracking-wider text-zinc-400 uppercase">
              <Clock className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
              <span>Avg. Walk Duration</span>
            </div>
            <button
              type="button"
              onClick={() =>
                showToast("Average active prayer walk time across walk types")
              }
              aria-label="Average walk duration info"
              className="rounded-full p-1 text-zinc-500 transition hover:bg-[#16161c] hover:text-zinc-200"
            >
              <Info className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="rounded-[18px] bg-[#101015] p-5">
            <p className="text-[28px] font-semibold tracking-tight text-white tabular-nums">
              {metrics.avgDuration}
            </p>
            <p className="mt-1 text-xs font-medium text-zinc-400">
              <span className="font-semibold text-emerald-400">
                {metrics.durationDelta.split(" ")[0]}
              </span>{" "}
              {metrics.durationDelta.split(" ").slice(1).join(" ")}
            </p>

            {/* Segmented Pill Bar */}
            <div className="mt-4 flex h-2.5 w-full overflow-hidden rounded-full bg-[#1a1a22]">
              {metrics.durationRows.map((row) => (
                <div
                  key={row.label}
                  className={`h-full ${row.barClass}`}
                  style={{ width: row.barWidth }}
                />
              ))}
            </div>

            {/* 3-Row Dot Legend Breakdown */}
            <div className="mt-4 space-y-2 text-xs">
              {metrics.durationRows.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-[1fr_auto_auto] items-center gap-4"
                >
                  <span className="inline-flex items-center gap-2 text-zinc-300">
                    <span
                      className={`h-2 w-2 shrink-0 rounded-full ${row.dotClass}`}
                    />
                    {row.label}
                  </span>
                  <span
                    className={`font-medium tabular-nums ${
                      row.positive ? "text-emerald-400" : "text-rose-400"
                    }`}
                  >
                    {row.delta}
                  </span>
                  <span className="font-medium text-white tabular-nums">
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </article>
      </section>

      {/* Custom Draggable Analytics Widgets Canvas (shown when widgets added or dragging) */}
      <section
        aria-label="Custom analytics widgets"
        onDragOver={(e) => {
          e.preventDefault();
          e.dataTransfer.dropEffect = "copy";
          setIsDragOver(true);
        }}
        onDragLeave={() => setIsDragOver(false)}
        onDrop={handleCanvasDrop}
        className={`transition-all duration-200 ${
          activeWidgetIds.length > 0 || isDragOver ? "mt-6" : ""
        } ${
          isDragOver
            ? "rounded-[24px] bg-[#12121c] p-4"
            : ""
        }`}
      >
        {isDragOver && activeWidgetIds.length === 0 && (
          <div className="flex items-center justify-center rounded-2xl bg-[#08080b] py-10 text-xs font-medium text-zinc-300">
            Drop widget here to add to Analytics
          </div>
        )}

        {activeWidgetIds.length > 0 && (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {activeWidgetIds.map((id) => {
              const item = WIDGET_CATALOG.find((w) => w.id === id);
              if (!item) return null;
              return (
                <AnalyticsWidgetCard
                  key={id}
                  widget={item}
                  onRemove={handleRemoveWidget}
                  onNotify={showToast}
                />
              );
            })}
          </div>
        )}
      </section>

      {/* Row 2: Walk Attendance Report + Pilot Check-in Breakdown */}
      <section className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-12">
        <AttendanceTrendCard
          sessions={sessions}
          selectedSessionId={selectedSessionId}
          onSelectSession={setSelectedSessionId}
        />
        <AttendanceSegmentsCard
          totalWalkers={140}
          attendedCount={126}
          counts={{ present: 120, late: 6, excused: 8, absent: 6 }}
          groupBreakdown={activeBreakdown}
          statusFilter={statusFilter}
          groupFilter={groupFilter}
          onSelectStatus={setStatusFilter}
          onSelectGroup={setGroupFilter}
          onResetFilters={() => {
            setStatusFilter("all");
            setGroupFilter("all");
          }}
        />
      </section>

      {/* Row 3: Prayer Walk & Attendance Forecast */}
      <AttendanceForecastSection />

      {/* Row 4: 3 Analytics Tables (Recent Activity, Requests & Messages, Reports) */}
      <section className="mt-6 space-y-6">
        {/* Table 1: Recent Activity */}
        <article className="overflow-hidden rounded-[24px] bg-[#08080b] p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#14141a] text-zinc-300">
                <Activity className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-sm font-semibold text-white">
                  Recent Activity
                </h2>
                <p className="text-[11px] text-zinc-500">
                  Latest walk telemetry syncs, group updates, and coordinator actions
                </p>
              </div>
            </div>
            <span className="rounded-lg bg-[#14141a] px-2.5 py-1 text-[11px] font-medium text-zinc-400 tabular-nums">
              {RECENT_ACTIVITY_ROWS.length} events
            </span>
          </div>

          <div className="overflow-x-auto rounded-2xl bg-[#0c0c10]">
            <table className="w-full min-w-[720px] border-collapse text-left text-xs">
              <thead>
                <tr className="bg-[#111116] text-[11px] font-semibold text-zinc-400">
                  <th className="px-4 py-3">User / Actor</th>
                  <th className="px-4 py-3">Church Group</th>
                  <th className="px-4 py-3">Action</th>
                  <th className="px-4 py-3">Target</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Time</th>
                </tr>
              </thead>
              <tbody>
                {RECENT_ACTIVITY_ROWS.map((row) => (
                  <tr
                    key={row.id}
                    className="transition hover:bg-[#121218]"
                  >
                    <td className="px-4 py-3.5 font-semibold text-white">
                      {row.actor}
                    </td>
                    <td className="px-4 py-3.5 text-zinc-300">{row.group}</td>
                    <td className="px-4 py-3.5 text-zinc-300">{row.action}</td>
                    <td className="px-4 py-3.5 font-mono text-[11px] text-zinc-400">
                      {row.target}
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                          row.status === "In Review"
                            ? "bg-amber-500/10 text-amber-400"
                            : "bg-emerald-500/10 text-emerald-400"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            row.status === "In Review"
                              ? "bg-amber-400"
                              : "bg-emerald-400"
                          }`}
                        />
                        {row.status}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-right text-zinc-500 tabular-nums">
                      {row.time}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>

        {/* Table 2: Requests & Messages */}
        <article className="overflow-hidden rounded-[24px] bg-[#08080b] p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#14141a] text-zinc-300">
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-sm font-semibold text-white">
                  Requests &amp; Messages
                </h2>
                <p className="text-[11px] text-zinc-500">
                  Incoming church pilot requests, capacity alerts, and prayer walk messages
                </p>
              </div>
            </div>
            <Link
              href="/admin/contact"
              className="rounded-xl bg-[#1e1e26] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#2a2a36]"
            >
              Open Contact Inbox
            </Link>
          </div>

          <div className="overflow-x-auto rounded-2xl bg-[#0c0c10]">
            <table className="w-full min-w-[720px] border-collapse text-left text-xs">
              <thead>
                <tr className="bg-[#111116] text-[11px] font-semibold text-zinc-400">
                  <th className="px-4 py-3">From</th>
                  <th className="px-4 py-3">Subject / Request</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Received</th>
                </tr>
              </thead>
              <tbody>
                {REQUEST_MESSAGE_ROWS.map((row) => (
                  <tr
                    key={row.id}
                    className="transition hover:bg-[#121218]"
                  >
                    <td className="px-4 py-3.5">
                      <p className="font-semibold text-white">{row.sender}</p>
                      <p className="text-[11px] text-zinc-500">{row.email}</p>
                    </td>
                    <td className="max-w-md px-4 py-3.5 text-zinc-200">
                      {row.subject}
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="rounded-lg bg-[#16161e] px-2.5 py-1 text-[11px] font-medium text-zinc-300">
                        {row.category}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                          row.status === "Pending"
                            ? "bg-amber-500/10 text-amber-400"
                            : row.status === "Replied"
                              ? "bg-sky-500/10 text-sky-400"
                              : "bg-emerald-500/10 text-emerald-400"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            row.status === "Pending"
                              ? "bg-amber-400"
                              : row.status === "Replied"
                                ? "bg-sky-400"
                                : "bg-emerald-400"
                          }`}
                        />
                        {row.status}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-right text-zinc-500 tabular-nums">
                      {row.received}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>

        {/* Table 3: Generated Reports */}
        <article className="overflow-hidden rounded-[24px] bg-[#08080b] p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#14141a] text-zinc-300">
                <FileSpreadsheet className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-sm font-semibold text-white">
                  Reports
                </h2>
                <p className="text-[11px] text-zinc-500">
                  Exportable Pilot 1 attendance, street coverage, and privacy audit reports
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleExportReport}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#1e1e26] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#2a2a36]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Generate New CSV
            </button>
          </div>

          <div className="overflow-x-auto rounded-2xl bg-[#0c0c10]">
            <table className="w-full min-w-[720px] border-collapse text-left text-xs">
              <thead>
                <tr className="bg-[#111116] text-[11px] font-semibold text-zinc-400">
                  <th className="px-4 py-3">Report Name</th>
                  <th className="px-4 py-3">Scope</th>
                  <th className="px-4 py-3">Format</th>
                  <th className="px-4 py-3">Size</th>
                  <th className="px-4 py-3">Generated By</th>
                  <th className="px-4 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {ANALYTICS_REPORT_ROWS.map((row) => (
                  <tr
                    key={row.id}
                    className="transition hover:bg-[#121218]"
                  >
                    <td className="px-4 py-3.5">
                      <p className="font-semibold text-white">{row.name}</p>
                      <p className="text-[11px] text-zinc-500">
                        {row.generatedAt}
                      </p>
                    </td>
                    <td className="px-4 py-3.5 text-zinc-300">{row.scope}</td>
                    <td className="px-4 py-3.5">
                      <span className="rounded-lg bg-[#16161e] px-2.5 py-1 font-mono text-[11px] font-medium text-zinc-300">
                        {row.format}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-zinc-400 tabular-nums">
                      {row.size}
                    </td>
                    <td className="px-4 py-3.5 text-zinc-300">
                      {row.generatedBy}
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <button
                        type="button"
                        onClick={() =>
                          showToast(`Downloading ${row.name} (${row.format})`)
                        }
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#1e1e26] px-3 py-1.5 text-[11px] font-semibold text-white transition hover:bg-[#2a2a36]"
                      >
                        <Download className="h-3 w-3" aria-hidden="true" />
                        Download
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>
      </section>
      {/* Right-Side Animated Widget Library Sidebar */}
      <WidgetLibraryDrawer
        open={widgetDrawerOpen}
        onClose={() => setWidgetDrawerOpen(false)}
        activeWidgetIds={activeWidgetIds}
        onAddWidget={handleAddWidget}
        onRemoveWidget={handleRemoveWidget}
      />
    </AdminShell>
  );
}
