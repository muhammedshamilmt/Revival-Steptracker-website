"use client";

import { useMemo, useState } from "react";
import {
  Building2,
  Check,
  ChevronRight,
  Copy,
  Download,
  Footprints,
  QrCode,
  Search,
  User,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { AttendanceForecastSection } from "@/components/admin/attendance/AttendanceForecastSection";
import {
  AttendanceSegmentsCard,
  type AttendanceStatus,
  type GroupBreakdownItem,
  type StatusFilter,
} from "@/components/admin/attendance/AttendanceSegmentsCard";
import {
  AttendanceTrendCard,
  type WalkSessionPoint,
} from "@/components/admin/attendance/AttendanceTrendCard";
import { CustomSelect } from "@/components/admin/shared/CustomSelect";
import { RoundCheckbox } from "@/components/admin/shared/RoundCheckbox";

interface WalkRosterRow {
  id: string;
  walkerName: string;
  email: string;
  churchGroup: string;
  eventTitle: string;
  checkInMethod: "QR Scan" | "Manual" | "Pending";
  status: AttendanceStatus;
  checkedInAt: string;
  stepsLogged: number;
}

const DEMO_WALK_SESSIONS: WalkSessionPoint[] = [
  { id: "s1", title: "London Dawn Walk", dateShort: "Nov 03", attended: 108, total: 140, pct: 77 },
  { id: "s2", title: "Kochi Harbor Walk", dateShort: "Nov 10", attended: 115, total: 140, pct: 82 },
  { id: "s3", title: "Austin Unity Mile", dateShort: "Nov 17", attended: 111, total: 140, pct: 79 },
  { id: "s4", title: "Berlin Prayer Walk", dateShort: "Nov 24", attended: 120, total: 140, pct: 86 },
  { id: "s5", title: "London Dawn Walk", dateShort: "Dec 01", attended: 118, total: 140, pct: 84 },
  { id: "s6", title: "Kochi Harbor Walk", dateShort: "Dec 08", attended: 124, total: 140, pct: 89 },
  { id: "s7", title: "Global Prayer Day", dateShort: "Dec 15", attended: 129, total: 140, pct: 92 },
  { id: "s8", title: "Advent Street Walk", dateShort: "Dec 22", attended: 126, total: 140, pct: 90 },
];

const INITIAL_ROSTER: WalkRosterRow[] = [
  {
    id: "WK-101",
    walkerName: "Samuel Varghese",
    email: "samuel.v@newhopekochi.in",
    churchGroup: "New Hope Fellowship",
    eventTitle: "Advent Street Walk",
    checkInMethod: "QR Scan",
    status: "present",
    checkedInAt: "06:12 AM",
    stepsLogged: 8420,
  },
  {
    id: "WK-102",
    walkerName: "Olivia Bennett",
    email: "olivia.b@gracecity.org.uk",
    churchGroup: "Grace City Church",
    eventTitle: "Advent Street Walk",
    checkInMethod: "QR Scan",
    status: "present",
    checkedInAt: "06:58 AM",
    stepsLogged: 11250,
  },
  {
    id: "WK-103",
    walkerName: "Rachel Alvarez",
    email: "rachel@hillcountrychapel.org",
    churchGroup: "Hill Country Chapel",
    eventTitle: "Advent Street Walk",
    checkInMethod: "Manual",
    status: "late",
    checkedInAt: "07:24 AM",
    stepsLogged: 6340,
  },
  {
    id: "WK-104",
    walkerName: "Lukas Weber",
    email: "lukas.weber@mitteprayer.de",
    churchGroup: "Mitte Prayer Network",
    eventTitle: "Advent Street Walk",
    checkInMethod: "Pending",
    status: "excused",
    checkedInAt: "—",
    stepsLogged: 0,
  },
  {
    id: "WK-105",
    walkerName: "Noah Carter",
    email: "noah.carter@example.com",
    churchGroup: "Grace City Church",
    eventTitle: "Advent Street Walk",
    checkInMethod: "Pending",
    status: "absent",
    checkedInAt: "—",
    stepsLogged: 0,
  },
  {
    id: "WK-106",
    walkerName: "Miriam Okafor",
    email: "miriam@livingwater.ng",
    churchGroup: "New Hope Fellowship",
    eventTitle: "Advent Street Walk",
    checkInMethod: "QR Scan",
    status: "present",
    checkedInAt: "06:18 AM",
    stepsLogged: 9180,
  },
];

const STATUS_BADGE: Record<
  AttendanceStatus,
  { label: string; pillClass: string }
> = {
  present: {
    label: "Present",
    pillClass: "bg-emerald-500/15 text-emerald-300",
  },
  late: {
    label: "Late",
    pillClass: "bg-amber-500/15 text-amber-300",
  },
  excused: {
    label: "Excused",
    pillClass: "bg-[#0015ff]/20 text-blue-300",
  },
  absent: {
    label: "Absent",
    pillClass: "bg-rose-500/15 text-rose-300",
  },
};

const OVERRIDE_OPTIONS: {
  status: AttendanceStatus;
  short: string;
  label: string;
  activeClass: string;
}[] = [
  { status: "present", short: "P", label: "Present", activeClass: "bg-emerald-600 text-white" },
  { status: "late", short: "L", label: "Late", activeClass: "bg-amber-600 text-white" },
  { status: "excused", short: "E", label: "Excused", activeClass: "bg-[#0015ff] text-white" },
  { status: "absent", short: "A", label: "Absent", activeClass: "bg-rose-600 text-white" },
];

export default function AdminAttendancePage() {
  const [roster, setRoster] = useState<WalkRosterRow[]>(INITIAL_ROSTER);
  const [selectedSessionId, setSelectedSessionId] = useState<string>("s8");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [groupFilter, setGroupFilter] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [copiedPath, setCopiedPath] = useState(false);

  const counts = useMemo(() => {
    const c = { present: 0, late: 0, excused: 0, absent: 0 };
    for (const r of roster) c[r.status]++;
    return c;
  }, [roster]);

  const attendedCount = counts.present + counts.late;

  const groupBreakdown = useMemo<GroupBreakdownItem[]>(() => {
    const groups = Array.from(new Set(roster.map((r) => r.churchGroup)));
    const dots = ["bg-emerald-500", "bg-[#0015ff]", "bg-amber-500", "bg-blue-400"];
    return groups.map((g, idx) => {
      const rows = roster.filter((r) => r.churchGroup === g);
      const att = rows.filter(
        (r) => r.status === "present" || r.status === "late",
      ).length;
      return {
        group: g,
        attended: att,
        total: rows.length,
        pct: rows.length > 0 ? Math.round((att / rows.length) * 100) : 0,
        dotClass: dots[idx % dots.length],
        barClass: dots[idx % dots.length],
      };
    });
  }, [roster]);

  const filteredRoster = useMemo(() => {
    const q = search.trim().toLowerCase();
    return roster.filter((r) => {
      if (statusFilter !== "all" && r.status !== statusFilter) return false;
      if (groupFilter !== "all" && r.churchGroup !== groupFilter) return false;
      if (q) {
        const hay =
          `${r.id} ${r.walkerName} ${r.email} ${r.churchGroup}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [roster, statusFilter, groupFilter, search]);

  const allSelected =
    filteredRoster.length > 0 &&
    filteredRoster.every((r) => selectedIds.includes(r.id));

  function toggleSelectAll() {
    if (allSelected) {
      const visible = new Set(filteredRoster.map((r) => r.id));
      setSelectedIds((prev) => prev.filter((id) => !visible.has(id)));
    } else {
      setSelectedIds((prev) =>
        Array.from(new Set([...prev, ...filteredRoster.map((r) => r.id)])),
      );
    }
  }

  function toggleRow(id: string) {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  }

  function setRowStatus(id: string, status: AttendanceStatus) {
    setRoster((prev) =>
      prev.map((r) =>
        r.id === id
          ? {
              ...r,
              status,
              checkInMethod:
                status === "present" || status === "late" ? "Manual" : "Pending",
              checkedInAt:
                status === "present" || status === "late" ? "Just now" : "—",
            }
          : r,
      ),
    );
  }

  function applyBulkStatus(status: AttendanceStatus) {
    if (selectedIds.length === 0) return;
    const set = new Set(selectedIds);
    setRoster((prev) =>
      prev.map((r) =>
        set.has(r.id)
          ? {
              ...r,
              status,
              checkInMethod:
                status === "present" || status === "late" ? "Manual" : "Pending",
              checkedInAt:
                status === "present" || status === "late" ? "Just now" : "—",
            }
          : r,
      ),
    );
    setSelectedIds([]);
  }

  function exportCsv() {
    const header = "ID,Walker,Email,Church Group,Method,Status,Checked In,Steps";
    const rows = filteredRoster.map(
      (r) =>
        `"${r.id}","${r.walkerName}","${r.email}","${r.churchGroup}","${r.checkInMethod}","${r.status}","${r.checkedInAt}",${r.stepsLogged}`,
    );
    const blob = new Blob([[header, ...rows].join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "revivalstep-attendance.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <AdminShell
      title="Attendance"
      subtitle="Walk attendance trend, church group breakdown, and quick-review check-in sheet"
      actions={
        <button
          type="button"
          onClick={exportCsv}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#101013] px-4 py-2 text-xs font-medium text-white transition hover:bg-[#1a1a22]"
        >
          <Download className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
          Export CSV
        </button>
      }
    >
      {/* Row 1: Samajam Trend Card + Segments Breakdown Card */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <AttendanceTrendCard
          sessions={DEMO_WALK_SESSIONS}
          selectedSessionId={selectedSessionId}
          onSelectSession={setSelectedSessionId}
        />
        <AttendanceSegmentsCard
          totalWalkers={roster.length}
          attendedCount={attendedCount}
          counts={counts}
          groupBreakdown={groupBreakdown}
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

      {/* Row 2: 72x11 Dot-Matrix Forecast */}
      <AttendanceForecastSection title="Event Attendance & Participation Forecast" />

      {/* Row 3: Samajam Quick-Review Attendance Sheet */}
      <section className="mt-6 overflow-hidden rounded-[24px] bg-[#101013]">
        <div className="flex flex-wrap items-center justify-between gap-3 bg-[#0c0c10] px-5 py-3 sm:px-7">
          <div className="flex flex-wrap items-center gap-1.5 text-xs text-zinc-400">
            <span className="font-medium text-zinc-200">Admin</span>
            <ChevronRight className="h-3.5 w-3.5 text-zinc-600" aria-hidden="true" />
            <span>Walk Cycle</span>
            <ChevronRight className="h-3.5 w-3.5 text-zinc-600" aria-hidden="true" />
            <span className="font-mono font-medium text-white">
              /attendance
            </span>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText("/admin/attendance");
                setCopiedPath(true);
                window.setTimeout(() => setCopiedPath(false), 1600);
              }}
              aria-label="Copy attendance route path"
              className="ml-1 cursor-pointer rounded-md p-1 text-zinc-400 hover:bg-white/[0.06] hover:text-white"
            >
              {copiedPath ? (
                <Check className="h-3.5 w-3.5 text-emerald-400" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
            </button>
          </div>

          <span className="inline-flex items-center gap-1.5 text-xs text-zinc-400">
            <QrCode className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
            QR &amp; P/L/E/A manual overrides
          </span>
        </div>

        <div className="px-5 py-5 sm:px-7">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 sm:max-w-xs">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500"
                aria-hidden="true"
              />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search walker, ID, or church..."
                className="w-full rounded-xl bg-[#08080b] py-2 pr-3 pl-8 text-xs text-white placeholder:text-zinc-500 focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <CustomSelect
                ariaLabel="Filter by church group"
                size="sm"
                rounded="xl"
                value={groupFilter}
                onChange={setGroupFilter}
                className="w-48"
                options={[
                  { value: "all", label: "All Church Groups" },
                  ...groupBreakdown.map((g) => ({
                    value: g.group,
                    label: g.group,
                  })),
                ]}
              />
              <CustomSelect
                ariaLabel="Filter by status"
                size="sm"
                rounded="xl"
                value={statusFilter}
                onChange={(v) => setStatusFilter(v as StatusFilter)}
                className="w-36"
                options={[
                  { value: "all", label: "All Statuses" },
                  { value: "present", label: "Present" },
                  { value: "late", label: "Late" },
                  { value: "excused", label: "Excused" },
                  { value: "absent", label: "Absent" },
                ]}
              />
            </div>
          </div>

          {selectedIds.length > 0 && (
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#0015ff]/15 px-4 py-2 text-xs">
              <span className="font-semibold text-blue-200 tabular-nums">
                {selectedIds.length} walker(s) selected
              </span>
              <div className="flex flex-wrap items-center gap-1.5">
                {OVERRIDE_OPTIONS.map((opt) => (
                  <button
                    key={opt.status}
                    type="button"
                    onClick={() => applyBulkStatus(opt.status)}
                    className={`cursor-pointer rounded-lg px-2.5 py-1 text-[11px] font-semibold ${opt.activeClass}`}
                  >
                    Mark {opt.label}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setSelectedIds([])}
                  className="cursor-pointer px-2 py-1 text-[11px] text-zinc-400 hover:text-white"
                >
                  Clear
                </button>
              </div>
            </div>
          )}

          <div className="mt-4 overflow-x-auto rounded-2xl bg-[#08080b]">
            <table className="w-full min-w-[820px] text-left text-xs">
              <thead className="bg-[#0d0d12] text-zinc-400">
                <tr>
                  <th className="w-28 px-4 py-3 font-medium">
                    <div className="flex items-center gap-3">
                      <RoundCheckbox
                        checked={allSelected}
                        onChange={toggleSelectAll}
                        ariaLabel="Select all visible walkers"
                      />
                      <span>ID</span>
                    </div>
                  </th>
                  <th className="px-4 py-3 font-medium">
                    <span className="inline-flex items-center gap-1.5">
                      <User className="h-3.5 w-3.5 text-zinc-500" />
                      Walker
                    </span>
                  </th>
                  <th className="px-4 py-3 font-medium">
                    <span className="inline-flex items-center gap-1.5">
                      <Building2 className="h-3.5 w-3.5 text-zinc-500" />
                      Church Group
                    </span>
                  </th>
                  <th className="px-4 py-3 font-medium">Check-in</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 text-right font-medium">
                    <span className="inline-flex items-center gap-1.5">
                      <Footprints className="h-3.5 w-3.5 text-zinc-500" />
                      Steps
                    </span>
                  </th>
                  <th className="px-4 py-3 text-right font-medium">
                    Quick Override
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredRoster.map((row, idx) => {
                  const checked = selectedIds.includes(row.id);
                  const badge = STATUS_BADGE[row.status];
                  return (
                    <tr
                      key={row.id}
                      className={`transition hover:bg-white/[0.04] ${
                        checked
                          ? "bg-[#0015ff]/10"
                          : idx % 2 === 1
                            ? "bg-white/[0.015]"
                            : ""
                      }`}
                    >
                      <td className="px-4 py-3 font-mono font-semibold text-zinc-400">
                        <div className="flex items-center gap-3">
                          <RoundCheckbox
                            checked={checked}
                            onChange={() => toggleRow(row.id)}
                            ariaLabel={`Select ${row.walkerName}`}
                          />
                          <span>{row.id}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <p className="font-medium text-white">
                          {row.walkerName}
                        </p>
                        <p className="text-[11px] text-zinc-400">{row.email}</p>
                      </td>
                      <td className="px-4 py-3 text-zinc-200">
                        {row.churchGroup}
                      </td>
                      <td className="px-4 py-3 text-zinc-400">
                        {row.checkInMethod} · {row.checkedInAt}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-medium ${badge.pillClass}`}
                        >
                          {badge.label}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right font-semibold text-zinc-200 tabular-nums">
                        {row.stepsLogged.toLocaleString()}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="inline-flex items-center gap-1 rounded-xl bg-[#121218] p-1">
                          {OVERRIDE_OPTIONS.map((opt) => {
                            const active = row.status === opt.status;
                            return (
                              <button
                                key={opt.status}
                                type="button"
                                onClick={() => setRowStatus(row.id, opt.status)}
                                title={`Mark ${opt.label}`}
                                className={`h-6 w-6 cursor-pointer rounded-lg text-[11px] font-semibold transition ${
                                  active
                                    ? opt.activeClass
                                    : "text-zinc-400 hover:bg-white/[0.06] hover:text-white"
                                }`}
                              >
                                {opt.short}
                              </button>
                            );
                          })}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </AdminShell>
  );
}
