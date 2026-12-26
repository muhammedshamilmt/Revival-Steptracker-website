"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Download,
  Eye,
  EyeOff,
  Flame,
  Footprints,
  MapPin,
  Route,
  Save,
  Search,
  ShieldAlert,
  ShieldCheck,
  UserCheck,
  UserX,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import {
  AttendanceSegmentsCard,
  type StatusFilter,
} from "@/components/admin/attendance/AttendanceSegmentsCard";
import {
  AttendanceTrendCard,
  type WalkSessionPoint,
} from "@/components/admin/attendance/AttendanceTrendCard";
import { CustomSelect } from "@/components/admin/shared/CustomSelect";
import { RoundCheckbox } from "@/components/admin/shared/RoundCheckbox";
import type {
  AdminUserRecord,
  UserRole,
  UserStatus,
} from "@/lib/users-demo-data";

type UserTab = "overview" | "walks" | "activity" | "analytics" | "settings";

const TABS: { id: UserTab; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "walks", label: "Walks & Routes" },
  { id: "activity", label: "Activity" },
  { id: "analytics", label: "Analytics" },
  { id: "settings", label: "Settings" },
];

const STATUS_DOT: Record<UserStatus, string> = {
  Active: "bg-emerald-400",
  Invited: "bg-amber-400",
  Suspended: "bg-rose-400",
};

function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");
}

export function UserDetailClient({
  initialUser,
}: {
  initialUser: AdminUserRecord;
}) {
  const [user, setUser] = useState<AdminUserRecord>(initialUser);
  const [draft, setDraft] = useState<AdminUserRecord>(initialUser);
  const [activeTab, setActiveTab] = useState<UserTab>("overview");
  const [walkSearch, setWalkSearch] = useState("");
  const [activityView, setActivityView] = useState<"workflow" | "summary">(
    "workflow"
  );
  const [expandedSteps, setExpandedSteps] = useState<Record<string, boolean>>({
    "wf-1": true,
    "wf-2": false,
  });
  const [selectedSessionId, setSelectedSessionId] = useState("uw-4");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [groupFilter, setGroupFilter] = useState("all");
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  const filteredWalks = useMemo(() => {
    const q = walkSearch.trim().toLowerCase();
    if (!q) return user.recentWalks;
    return user.recentWalks.filter((w) =>
      `${w.title} ${w.date} ${w.visibility}`.toLowerCase().includes(q)
    );
  }, [user.recentWalks, walkSearch]);

  const userSessions: WalkSessionPoint[] = useMemo(
    () => [
      {
        id: "uw-1",
        title: "Week 1 · Solo Walks",
        dateShort: "Dec 01",
        attended: Math.max(4, Math.round(user.walksCompleted * 0.2)),
        total: Math.max(10, user.walksCompleted),
        pct: 72,
      },
      {
        id: "uw-2",
        title: "Week 2 · Church Pilot",
        dateShort: "Dec 08",
        attended: Math.max(6, Math.round(user.walksCompleted * 0.45)),
        total: Math.max(10, user.walksCompleted),
        pct: 81,
      },
      {
        id: "uw-3",
        title: "Week 3 · Dawn Watch",
        dateShort: "Dec 15",
        attended: Math.max(8, Math.round(user.walksCompleted * 0.72)),
        total: Math.max(10, user.walksCompleted),
        pct: 88,
      },
      {
        id: "uw-4",
        title: "Week 4 · Current",
        dateShort: "Dec 22",
        attended: user.walksCompleted,
        total: Math.max(10, user.walksCompleted + 4),
        pct: 92,
      },
    ],
    [user.walksCompleted]
  );

  // Sample Geo Map route coordinates for the user's coverage map div
  const geoPoints = [
    { x: 32, y: 118, label: "Start" },
    { x: 96, y: 88 },
    { x: 162, y: 54 },
    { x: 224, y: 74 },
    { x: 288, y: 38, label: "End" },
  ];

  const handleToggleStatus = () => {
    const nextStatus: UserStatus =
      user.status === "Suspended" ? "Active" : "Suspended";
    setUser((prev) => ({ ...prev, status: nextStatus }));
    setDraft((prev) => ({ ...prev, status: nextStatus }));
    showToast(`${user.name} marked ${nextStatus}`);
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setUser(draft);
    showToast(`Saved profile updates for ${draft.name}`);
  };

  const handleExportWalks = () => {
    const header = "Walk Title,Date,Distance (km),Steps,Duration,Visibility";
    const rows = filteredWalks.map(
      (w) =>
        `"${w.title}","${w.date}",${w.distanceKm},${w.steps},"${w.duration}","${w.visibility}"`
    );
    const blob = new Blob([[header, ...rows].join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${user.id}-walks.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`Exported ${filteredWalks.length} walk(s)`);
  };

  const geoMapCard = (
    <article className="rounded-[24px] bg-[#08080b] p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="flex items-center gap-2 text-sm font-semibold text-white">
            <Route className="h-4 w-4 text-sky-400" aria-hidden="true" />
            Geo Map &amp; Street Coverage
          </h3>
          <p className="mt-0.5 text-[11px] text-zinc-500">
            {user.city} · {user.churchGroup} · Private trails encrypted
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#14141a] px-3 py-1 text-[11px] font-medium text-emerald-400">
          <Eye className="h-3 w-3" aria-hidden="true" />
          {user.coverageKm.toFixed(1)} km mapped
        </span>
      </div>

      <div className="mt-4 rounded-2xl bg-[#101015] p-4">
        <svg viewBox="0 0 320 148" className="h-40 w-full overflow-visible">
          {[32, 72, 112].map((y) => (
            <line
              key={y}
              x1="12"
              y1={y}
              x2="308"
              y2={y}
              stroke="rgba(255,255,255,0.05)"
              strokeDasharray="3 4"
            />
          ))}
          <polyline
            fill="none"
            stroke="#38bdf8"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={geoPoints.map((p) => `${p.x},${p.y}`).join(" ")}
          />
          {geoPoints.map((pt, idx) => (
            <g key={idx}>
              <circle
                cx={pt.x}
                cy={pt.y}
                r={pt.label ? 5.5 : 3.5}
                fill={
                  idx === 0
                    ? "#10b981"
                    : idx === geoPoints.length - 1
                      ? "#6366f1"
                      : "#38bdf8"
                }
              />
              {pt.label && (
                <text
                  x={pt.x}
                  y={pt.y - 10}
                  fill="#a1a1aa"
                  fontSize="9"
                  textAnchor="middle"
                >
                  {pt.label}
                </text>
              )}
            </g>
          ))}
        </svg>

        <div className="mt-3 grid grid-cols-3 gap-2.5 text-[11px]">
          <div className="rounded-xl bg-[#16161d] p-2.5">
            <p className="text-zinc-500">Total Coverage</p>
            <p className="mt-0.5 font-semibold text-white tabular-nums">
              {user.coverageKm.toFixed(1)} km
            </p>
          </div>
          <div className="rounded-xl bg-[#16161d] p-2.5">
            <p className="text-zinc-500">Completed Walks</p>
            <p className="mt-0.5 font-semibold text-emerald-400 tabular-nums">
              {user.walksCompleted}
            </p>
          </div>
          <div className="rounded-xl bg-[#16161d] p-2.5">
            <p className="text-zinc-500">Active Streak</p>
            <p className="mt-0.5 font-semibold text-white tabular-nums">
              {user.streakDays} days
            </p>
          </div>
        </div>
      </div>
    </article>
  );

  return (
    <AdminShell
      title={user.name}
      subtitle={`${user.role} · ${user.churchGroup} · ${user.city}`}
      titleActions={
        <div className="flex items-center gap-2">
          <Link
            href="/admin/users"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#121217] px-3.5 py-2 text-xs font-medium text-zinc-200 transition hover:bg-[#1e1e26] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All Users
          </Link>
          <button
            type="button"
            onClick={handleToggleStatus}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#1e1e26] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#2a2a36]"
          >
            {user.status === "Suspended" ? (
              <>
                <UserCheck
                  className="h-3.5 w-3.5 text-emerald-400"
                  aria-hidden="true"
                />
                Restore User
              </>
            ) : (
              <>
                <UserX
                  className="h-3.5 w-3.5 text-rose-400"
                  aria-hidden="true"
                />
                Suspend User
              </>
            )}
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

      {/* Unified Navigation Tab Dock */}
      <div className="mb-5 inline-flex flex-wrap items-center gap-1 rounded-2xl bg-[#0e0e13] p-1">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                isActive
                  ? "bg-[#1e1e26] text-white"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              {tab.label}
              {tab.id === "walks" && (
                <span className="ml-2 rounded-md bg-white/10 px-1.5 py-0.5 text-[10px] tabular-nums">
                  {user.recentWalks.length}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* ==================================================================== */}
      {/* TAB 1: OVERVIEW (KPIs + Geo Map + Personal Details + Security)       */}
      {/* ==================================================================== */}
      {activeTab === "overview" && (
        <div className="space-y-6">
          {/* Top 4 KPI Cards (Image 3 style) */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-[20px] bg-[#08080b] p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-zinc-400">
                  Walks Completed
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#14141a] text-sky-400">
                  <Footprints className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
              <p className="mt-3 text-2xl font-semibold text-white tabular-nums">
                {user.walksCompleted}
              </p>
              <p className="mt-1 text-[11px] text-zinc-500">
                Completed prayer walks
              </p>
            </div>

            <div className="rounded-[20px] bg-[#08080b] p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-zinc-400">
                  Total Steps
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#14141a] text-emerald-400">
                  <Activity className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
              <p className="mt-3 text-2xl font-semibold text-white tabular-nums">
                {user.totalSteps.toLocaleString()}
              </p>
              <p className="mt-1 text-[11px] text-zinc-500">
                Goal: {user.dailyStepGoal.toLocaleString()} / day
              </p>
            </div>

            <div className="rounded-[20px] bg-[#08080b] p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-zinc-400">
                  Active Streak
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#14141a] text-amber-400">
                  <Flame className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
              <p className="mt-3 text-2xl font-semibold text-white tabular-nums">
                {user.streakDays} days
              </p>
              <p className="mt-1 text-[11px] text-zinc-500">
                Consecutive prayer days
              </p>
            </div>

            <div className="rounded-[20px] bg-[#08080b] p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-zinc-400">
                  Street Coverage
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#14141a] text-indigo-400">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
              <p className="mt-3 text-2xl font-semibold text-white tabular-nums">
                {user.coverageKm.toFixed(1)} km
              </p>
              <p className="mt-1 text-[11px] text-zinc-500">
                Mapped city blocks
              </p>
            </div>
          </div>

          {/* Geo Map Div + Personal Details Card (Image 2 Clone) */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <div className="lg:col-span-6">{geoMapCard}</div>

            {/* Personal Details Key-Value Table (Image 2 Clone) */}
            <article className="rounded-[24px] bg-[#08080b] p-6 lg:col-span-6">
              <div className="flex items-center justify-between gap-3 pb-4">
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${user.avatarGradient} text-xs font-semibold text-white`}
                  >
                    {getInitials(user.name)}
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-white">
                      Personal details
                    </h3>
                    <p className="text-[11px] text-zinc-500">{user.bio}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab("settings")}
                  className="rounded-xl bg-[#16161d] px-3 py-1.5 text-[11px] font-semibold text-zinc-200 transition hover:bg-[#1e1e26] hover:text-white"
                >
                  Edit
                </button>
              </div>

              <div className="overflow-hidden rounded-2xl bg-[#0e0e13]">
                {[
                  { label: "Full name:", value: user.name },
                  { label: "User Tier:", value: user.role },
                  { label: "Church Group:", value: user.churchGroup },
                  { label: "Address:", value: user.city },
                  { label: "Phone Number:", value: user.phone },
                  { label: "Email:", value: user.email },
                  {
                    label: "Security Settings:",
                    value: user.twoFactor
                      ? "2FA Enabled · Active"
                      : "2FA Off · Standard",
                  },
                ].map((row, idx) => (
                  <div
                    key={row.label}
                    className={`grid grid-cols-[135px_1fr] items-center gap-3 px-4 py-3 text-xs ${
                      idx % 2 === 1 ? "bg-[#111117]" : ""
                    }`}
                  >
                    <span className="text-zinc-500">{row.label}</span>
                    <span className="font-medium text-white">{row.value}</span>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* TAB 2: WALKS & ROUTES (Geo Map + Walks Table)                        */}
      {/* ==================================================================== */}
      {activeTab === "walks" && (
        <div className="space-y-6">
          {geoMapCard}

          <section className="rounded-[24px] bg-[#08080b] p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
              <div className="relative min-w-[240px] flex-1 sm:max-w-xs">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={walkSearch}
                  onChange={(e) => setWalkSearch(e.target.value)}
                  placeholder="Search walks..."
                  className="w-full rounded-xl bg-[#121217] py-2 pl-9 pr-3 text-xs text-white placeholder:text-zinc-500 focus:bg-[#16161d] focus:outline-none"
                />
              </div>

              <button
                type="button"
                onClick={handleExportWalks}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#1e1e26] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#2a2a36]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Export CSV
              </button>
            </div>

            <div className="overflow-x-auto rounded-2xl bg-[#0c0c10]">
              <table className="w-full min-w-[680px] border-collapse text-left text-xs">
                <thead>
                  <tr className="bg-[#111116] text-[11px] font-semibold text-zinc-400">
                    <th className="px-4 py-3">Walk Title</th>
                    <th className="px-4 py-3">Date</th>
                    <th className="px-4 py-3 text-right">Distance</th>
                    <th className="px-4 py-3 text-right">Steps</th>
                    <th className="px-4 py-3">Duration</th>
                    <th className="px-4 py-3">Visibility</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredWalks.length === 0 ? (
                    <tr>
                      <td
                        colSpan={6}
                        className="px-4 py-12 text-center text-xs text-zinc-500"
                      >
                        No walk logs recorded for this user yet.
                      </td>
                    </tr>
                  ) : (
                    filteredWalks.map((w) => (
                      <tr key={w.id} className="transition hover:bg-[#121218]">
                        <td className="px-4 py-3.5 font-semibold text-white">
                          {w.title}
                        </td>
                        <td className="px-4 py-3.5 text-zinc-400">{w.date}</td>
                        <td className="px-4 py-3.5 text-right font-medium text-zinc-200 tabular-nums">
                          {w.distanceKm.toFixed(1)} km
                        </td>
                        <td className="px-4 py-3.5 text-right font-medium text-white tabular-nums">
                          {w.steps.toLocaleString()}
                        </td>
                        <td className="px-4 py-3.5 text-zinc-300">
                          {w.duration}
                        </td>
                        <td className="px-4 py-3.5">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#16161e] px-2.5 py-0.5 text-[11px] font-medium text-zinc-300">
                            {w.visibility === "community" ? (
                              <Eye className="h-3 w-3 text-emerald-400" />
                            ) : (
                              <EyeOff className="h-3 w-3 text-amber-400" />
                            )}
                            {w.visibility === "community"
                              ? "Community"
                              : "Private"}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {/* ==================================================================== */}
      {/* TAB 3: ACTIVITY (Image 1 Workflow Timeline Clone)                    */}
      {/* ==================================================================== */}
      {activeTab === "activity" && (
        <section className="mx-auto w-full max-w-3xl rounded-[24px] bg-[#08080b] p-5 sm:p-6">
          {/* Header Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-5">
            <div className="flex items-center gap-2.5">
              <h2 className="text-sm font-semibold text-white">
                Activity Details
              </h2>
              <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 text-[11px] font-semibold text-emerald-400">
                Success
              </span>
            </div>

            <div className="inline-flex items-center gap-1 rounded-xl bg-[#101015] p-1">
              {(["summary", "workflow"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setActivityView(mode)}
                  className={`rounded-lg px-3 py-1 text-[11px] font-semibold capitalize transition ${
                    activityView === mode
                      ? "bg-[#1e1e26] text-white"
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

          {activityView === "workflow" ? (
            <div className="relative space-y-4 pl-8">
              {/* Vertical Connector Line */}
              <div
                aria-hidden="true"
                className="absolute top-3 bottom-3 left-3 w-px bg-white/[0.08]"
              />

              {/* Step Group 1 (Expanded Workflow Card) */}
              <div className="relative">
                <span className="absolute -left-8 top-2.5 flex h-6 w-6 items-center justify-center rounded-full bg-[#16161e] text-[10px] font-bold text-white">
                  {getInitials(user.name)}
                </span>

                <div className="rounded-2xl bg-[#0e0e13] p-4">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedSteps((prev) => ({
                        ...prev,
                        "wf-1": !prev["wf-1"],
                      }))
                    }
                    className="flex w-full items-center justify-between gap-2 text-left"
                  >
                    <span className="text-xs font-semibold text-white">
                      Synced walk telemetry &ldquo;{user.churchGroup}&rdquo;
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[11px] text-zinc-500">
                      10m ago
                      {expandedSteps["wf-1"] ? (
                        <ChevronUp className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" />
                      )}
                    </span>
                  </button>

                  {expandedSteps["wf-1"] && (
                    <div className="mt-4 space-y-4 pl-2 text-xs">
                      {/* Substep 1 */}
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-2 font-medium text-zinc-200">
                            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                            Build coverage route
                          </span>
                          <span className="text-[11px] text-zinc-500 tabular-nums">
                            2.9s
                          </span>
                        </div>
                        <div className="mt-2 space-y-1.5 pl-5 text-[11px] text-zinc-400">
                          <p>
                            Route anchor:{" "}
                            <span className="rounded-md bg-[#16161e] px-2 py-0.5 font-mono text-zinc-200">
                              {user.city} · {user.coverageKm.toFixed(1)} km
                            </span>
                          </p>
                          <p>
                            Synced checkpoints:{" "}
                            <span className="rounded-md bg-[#16161e] px-2 py-0.5 font-mono text-zinc-200">
                              IDs: #23, #41, #56
                            </span>
                          </p>
                        </div>
                      </div>

                      {/* Substep 2 */}
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-2 font-medium text-zinc-200">
                            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                            Sync steps &amp; streak
                          </span>
                          <span className="text-[11px] text-zinc-500 tabular-nums">
                            0.1s
                          </span>
                        </div>
                        <div className="mt-2 space-y-1.5 pl-5 text-[11px] text-zinc-400">
                          <p>
                            Total steps:{" "}
                            <span className="rounded-md bg-[#16161e] px-2 py-0.5 font-mono text-zinc-200">
                              {user.totalSteps.toLocaleString()}
                            </span>
                          </p>
                          <p>
                            Active streak:{" "}
                            <span className="rounded-md bg-[#16161e] px-2 py-0.5 font-mono text-zinc-200">
                              {user.streakDays} days
                            </span>
                          </p>
                        </div>
                      </div>

                      {/* Substep 3 */}
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-2 font-medium text-zinc-200">
                            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                            Verify privacy isolation
                          </span>
                          <span className="text-[11px] text-zinc-500 tabular-nums">
                            1.6s
                          </span>
                        </div>
                        <div className="mt-1.5 space-y-1 pl-5 text-[11px] text-zinc-400">
                          <p>Encrypted personal prayer notes</p>
                          <p>Aggregated church pilot ring count</p>
                        </div>
                      </div>

                      {/* Substep 4 */}
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-2 font-medium text-zinc-200">
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                          Final walk log committed
                        </span>
                        <span className="text-[11px] text-zinc-500 tabular-nums">
                          0.3s
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Step Group 2 (Collapsed Bottom Row) */}
              <div className="relative">
                <span className="absolute -left-8 top-3 flex h-6 w-6 items-center justify-center rounded-full bg-[#16161e]">
                  <span className="h-2 w-2 rounded-full bg-zinc-400" />
                </span>

                <div className="rounded-2xl bg-[#0e0e13] px-4 py-3">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedSteps((prev) => ({
                        ...prev,
                        "wf-2": !prev["wf-2"],
                      }))
                    }
                    className="flex w-full items-center justify-between gap-2 text-left text-xs"
                  >
                    <span className="font-medium text-zinc-200">
                      Verified offline cache for 1 second
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[11px] text-zinc-500">
                      45m ago
                      {expandedSteps["wf-2"] ? (
                        <ChevronUp className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" />
                      )}
                    </span>
                  </button>
                  {expandedSteps["wf-2"] && (
                    <p className="mt-2 text-[11px] text-zinc-400">
                      All queued route coordinates were flushed cleanly to Supabase.
                    </p>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-2.5">
              {user.activityLogs.length === 0 ? (
                <p className="rounded-2xl bg-[#0e0e13] py-10 text-center text-xs text-zinc-500">
                  No summary entries for {user.name}.
                </p>
              ) : (
                user.activityLogs.map((log) => (
                  <div
                    key={log.id}
                    className="flex items-center justify-between gap-4 rounded-2xl bg-[#0e0e13] p-4"
                  >
                    <div>
                      <p className="text-xs font-semibold text-white">
                        {log.action}
                      </p>
                      <p className="mt-0.5 text-[11px] text-zinc-400">
                        {log.target}
                      </p>
                    </div>
                    <span className="text-[11px] text-zinc-500 tabular-nums">
                      {log.time}
                    </span>
                  </div>
                ))
              )}
            </div>
          )}
        </section>
      )}

      {/* ==================================================================== */}
      {/* TAB 4: ANALYTICS (Steps & Walk Attendance)                           */}
      {/* ==================================================================== */}
      {activeTab === "analytics" && (
        <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <AttendanceTrendCard
            sessions={userSessions}
            selectedSessionId={selectedSessionId}
            onSelectSession={setSelectedSessionId}
          />
          <AttendanceSegmentsCard
            totalWalkers={Math.max(10, user.walksCompleted + 4)}
            attendedCount={user.walksCompleted}
            counts={{
              present: user.walksCompleted,
              late: 2,
              excused: 1,
              absent: 1,
            }}
            groupBreakdown={[
              {
                group: user.churchGroup,
                attended: user.walksCompleted,
                total: Math.max(10, user.walksCompleted + 4),
                pct: 92,
                dotClass: "bg-emerald-400",
                barClass: "bg-emerald-400",
              },
            ]}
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
      )}

      {/* ==================================================================== */}
      {/* TAB 5: SETTINGS (Personal Details & Security Settings)               */}
      {/* ==================================================================== */}
      {activeTab === "settings" && (
        <form
          onSubmit={handleSaveSettings}
          className="space-y-4 rounded-[24px] bg-[#08080b] p-6"
        >
          <div>
            <h2 className="text-base font-semibold text-white">
              Personal Details &amp; Security Settings
            </h2>
            <p className="mt-0.5 text-xs text-zinc-500">
              Update user profile, church group, daily step goal, and 2FA enforcement.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-zinc-300">
                Full Name
              </label>
              <input
                type="text"
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                className="mt-1.5 w-full rounded-xl bg-[#121217] px-3.5 py-2.5 text-xs text-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-300">
                Email Address
              </label>
              <input
                type="email"
                value={draft.email}
                onChange={(e) => setDraft({ ...draft, email: e.target.value })}
                className="mt-1.5 w-full rounded-xl bg-[#121217] px-3.5 py-2.5 text-xs text-white focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <span className="block text-xs font-medium text-zinc-300">
                User Tier
              </span>
              <CustomSelect
                ariaLabel="User tier"
                value={draft.role}
                onChange={(val) =>
                  setDraft({ ...draft, role: val as UserRole })
                }
                className="mt-1.5"
                options={[
                  { value: "Pro Walker", label: "Pro Walker" },
                  { value: "Pilot Walker", label: "Pilot Walker" },
                  { value: "Church Member", label: "Church Member" },
                  { value: "Group Host", label: "Group Host" },
                ]}
              />
            </div>

            <div>
              <span className="block text-xs font-medium text-zinc-300">
                Account Status
              </span>
              <CustomSelect
                ariaLabel="Account status"
                value={draft.status}
                onChange={(val) =>
                  setDraft({ ...draft, status: val as UserStatus })
                }
                className="mt-1.5"
                options={[
                  { value: "Active", label: "Active" },
                  { value: "Invited", label: "Invited" },
                  { value: "Suspended", label: "Suspended" },
                ]}
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-300">
                Daily Step Goal
              </label>
              <input
                type="number"
                min={1000}
                step={500}
                value={draft.dailyStepGoal}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    dailyStepGoal: Number.parseInt(e.target.value, 10) || 8000,
                  })
                }
                className="mt-1.5 w-full rounded-xl bg-[#121217] px-3.5 py-2.5 text-xs text-white focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center justify-between rounded-xl bg-[#121217] px-4 py-3">
            <div>
              <p className="text-xs font-semibold text-white">
                Require Two-Factor Auth (2FA)
              </p>
              <p className="text-[11px] text-zinc-500">
                Enforce authenticator verification on sign-in.
              </p>
            </div>
            <RoundCheckbox
              checked={draft.twoFactor}
              onChange={() =>
                setDraft((prev) => ({ ...prev, twoFactor: !prev.twoFactor }))
              }
              ariaLabel="Require Two-Factor Auth"
            />
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#1e1e26] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#2a2a36]"
            >
              <Save className="h-3.5 w-3.5" aria-hidden="true" />
              Save Changes
            </button>
          </div>
        </form>
      )}
    </AdminShell>
  );
}
