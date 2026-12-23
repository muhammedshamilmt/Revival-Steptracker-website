"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  AlertTriangle,
  ChevronDown,
  ChevronRight,
  Database,
  Download,
  GitBranch,
  KeyRound,
  Link2,
  Lock,
  RefreshCw,
  Search,
  ShieldCheck,
  Sparkles,
  Table2,
  Trash2,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { AdminModal } from "@/components/admin/shared/AdminModal";
import { BACKUP_SNAPSHOTS } from "@/lib/admin-demo-data";

const DELETE_CONFIRM_PHRASE = "Delete Table Data";
type DatabaseTab = "data" | "details" | "usage";

interface ColumnDef {
  name: string;
  dataType: string;
  nullable: boolean;
  isPrimaryKey?: boolean;
  isForeignKey?: boolean;
  defaultValue?: string;
}

interface DemoTableDef {
  name: string;
  schema: string;
  rowCount: number;
  policyCount: number;
  rlsEnabled: boolean;
  realtimeEnabled: boolean;
  columns: ColumnDef[];
  rows: Record<string, unknown>[];
}

const INITIAL_TABLES: DemoTableDef[] = [
  {
    name: "newsletter_subscribers",
    schema: "public",
    rowCount: 1842,
    policyCount: 1,
    rlsEnabled: true,
    realtimeEnabled: false,
    columns: [
      { name: "id", dataType: "uuid", nullable: false, isPrimaryKey: true, defaultValue: "gen_random_uuid()" },
      { name: "email", dataType: "text", nullable: false },
      { name: "source", dataType: "text", nullable: false, defaultValue: "'footer'" },
      { name: "created_at", dataType: "timestamptz", nullable: false, defaultValue: "now()" },
    ],
    rows: [
      { id: "8a12f0c4-11b2", email: "pastor@gracecity.org.uk", source: "hero", created_at: "2026-12-22 08:14" },
      { id: "4c91e7a2-99d1", email: "samuel.v@newhopekochi.in", source: "cta", created_at: "2026-12-22 09:02" },
      { id: "2f44b8d1-54a0", email: "lukas.weber@mitteprayer.de", source: "footer", created_at: "2026-12-21 18:45" },
      { id: "9e77c1f3-71c8", email: "rachel@hillcountrychapel.org", source: "hero", created_at: "2026-12-21 14:22" },
    ],
  },
  {
    name: "walker_profiles",
    schema: "public",
    rowCount: 12480,
    policyCount: 3,
    rlsEnabled: true,
    realtimeEnabled: true,
    columns: [
      { name: "id", dataType: "uuid", nullable: false, isPrimaryKey: true, defaultValue: "gen_random_uuid()" },
      { name: "display_name", dataType: "text", nullable: false },
      { name: "church_id", dataType: "uuid", nullable: true, isForeignKey: true },
      { name: "routes_private", dataType: "boolean", nullable: false, defaultValue: "true" },
      { name: "city", dataType: "text", nullable: true },
    ],
    rows: [
      { id: "wk-001", display_name: "Samuel Varghese", church_id: "ch-kochi", routes_private: true, city: "Kochi, India" },
      { id: "wk-002", display_name: "Olivia Bennett", church_id: "ch-london", routes_private: true, city: "London, UK" },
      { id: "wk-003", display_name: "Rachel Alvarez", church_id: "ch-austin", routes_private: true, city: "Austin, US" },
    ],
  },
  {
    name: "prayer_walk_sessions",
    schema: "public",
    rowCount: 84310,
    policyCount: 2,
    rlsEnabled: true,
    realtimeEnabled: true,
    columns: [
      { name: "id", dataType: "uuid", nullable: false, isPrimaryKey: true, defaultValue: "gen_random_uuid()" },
      { name: "walker_id", dataType: "uuid", nullable: false, isForeignKey: true },
      { name: "steps", dataType: "integer", nullable: false, defaultValue: "0" },
      { name: "distance_km", dataType: "numeric", nullable: false, defaultValue: "0" },
      { name: "shared_to_group", dataType: "boolean", nullable: false, defaultValue: "false" },
    ],
    rows: [
      { id: "ses-901", walker_id: "wk-001", steps: 8420, distance_km: 6.1, shared_to_group: true },
      { id: "ses-902", walker_id: "wk-002", steps: 11250, distance_km: 8.4, shared_to_group: true },
      { id: "ses-903", walker_id: "wk-003", steps: 6340, distance_km: 4.7, shared_to_group: false },
    ],
  },
  {
    name: "church_events",
    schema: "public",
    rowCount: 214,
    policyCount: 2,
    rlsEnabled: true,
    realtimeEnabled: true,
    columns: [
      { name: "id", dataType: "uuid", nullable: false, isPrimaryKey: true, defaultValue: "gen_random_uuid()" },
      { name: "title", dataType: "text", nullable: false },
      { name: "city", dataType: "text", nullable: false },
      { name: "capacity", dataType: "integer", nullable: false, defaultValue: "100" },
      { name: "published", dataType: "boolean", nullable: false, defaultValue: "false" },
    ],
    rows: [
      { id: "evt-1", title: "East London Dawn Prayer Walk", city: "London, UK", capacity: 180, published: true },
      { id: "evt-2", title: "Kochi Harbor Neighborhood Walk", city: "Kochi, India", capacity: 120, published: true },
      { id: "evt-3", title: "Austin Campus Unity Mile", city: "Austin, US", capacity: 100, published: true },
    ],
  },
  {
    name: "event_attendance",
    schema: "public",
    rowCount: 9640,
    policyCount: 2,
    rlsEnabled: true,
    realtimeEnabled: true,
    columns: [
      { name: "id", dataType: "uuid", nullable: false, isPrimaryKey: true, defaultValue: "gen_random_uuid()" },
      { name: "event_id", dataType: "uuid", nullable: false, isForeignKey: true },
      { name: "walker_id", dataType: "uuid", nullable: false, isForeignKey: true },
      { name: "status", dataType: "text", nullable: false, defaultValue: "'registered'" },
    ],
    rows: [
      { id: "att-1", event_id: "evt-2", walker_id: "wk-001", status: "present" },
      { id: "att-2", event_id: "evt-1", walker_id: "wk-002", status: "present" },
      { id: "att-3", event_id: "evt-3", walker_id: "wk-003", status: "late" },
    ],
  },
];

function formatCellValue(val: unknown): string {
  if (val === null || val === undefined) return "null";
  if (typeof val === "boolean") return val ? "true" : "false";
  if (typeof val === "object") return JSON.stringify(val);
  return String(val);
}

export default function AdminDatabasePage() {
  const [tables, setTables] = useState<DemoTableDef[]>(INITIAL_TABLES);
  const [selectedTableName, setSelectedTableName] = useState<string>(
    INITIAL_TABLES[0].name,
  );
  const [tableSearch, setTableSearch] = useState("");
  const [rowSearch, setRowSearch] = useState("");
  const [activeTab, setActiveTab] = useState<DatabaseTab>("data");
  const [usageScope, setUsageScope] = useState<"all" | "top4" | "realtime">(
    "all",
  );
  const [schemaExpanded, setSchemaExpanded] = useState(true);
  const [logFilter, setLogFilter] = useState<"all" | "realtime" | "rls">("all");
  const [deleteTarget, setDeleteTarget] = useState<{
    mode: "row" | "table";
    table: string;
    pkValue?: string;
    label: string;
  } | null>(null);
  const [confirmPhraseInput, setConfirmPhraseInput] = useState("");

  const activeTable = useMemo(
    () => tables.find((t) => t.name === selectedTableName) ?? tables[0],
    [tables, selectedTableName],
  );

  const filteredTables = useMemo(() => {
    const q = tableSearch.trim().toLowerCase();
    return q
      ? tables.filter((t) => t.name.toLowerCase().includes(q))
      : tables;
  }, [tables, tableSearch]);

  const filteredRows = useMemo(() => {
    const q = rowSearch.trim().toLowerCase();
    if (!q) return activeTable.rows;
    return activeTable.rows.filter((row) =>
      Object.values(row).some((val) =>
        formatCellValue(val).toLowerCase().includes(q),
      ),
    );
  }, [activeTable.rows, rowSearch]);

  const totalRows = useMemo(
    () => tables.reduce((acc, t) => acc + t.rowCount, 0),
    [tables],
  );
  const totalPolicies = useMemo(
    () => tables.reduce((acc, t) => acc + t.policyCount, 0),
    [tables],
  );
  const realtimeTablesCount = useMemo(
    () => tables.filter((t) => t.realtimeEnabled).length,
    [tables],
  );

  const topUsageTables = useMemo(() => {
    const sorted = [...tables].sort((a, b) => b.rowCount - a.rowCount);
    const top4 = sorted.slice(0, 4);
    const otherCount = sorted
      .slice(4)
      .reduce((acc, t) => acc + t.rowCount, 0);
    const colors = [
      "bg-[#0015ff]",
      "bg-blue-400",
      "bg-emerald-500",
      "bg-amber-400",
    ];
    const items = top4.map((t, idx) => ({
      name: t.name,
      count: t.rowCount,
      pct: totalRows > 0 ? Math.round((t.rowCount / totalRows) * 100) : 0,
      color: colors[idx] ?? "bg-zinc-500",
    }));
    if (otherCount > 0) {
      items.push({
        name: "Other tables",
        count: otherCount,
        pct: totalRows > 0 ? Math.round((otherCount / totalRows) * 100) : 0,
        color: "bg-zinc-600",
      });
    }
    return items;
  }, [tables, totalRows]);

  function handleConfirmDelete(e: React.FormEvent) {
    e.preventDefault();
    if (!deleteTarget || confirmPhraseInput !== DELETE_CONFIRM_PHRASE) return;
    setTables((prev) =>
      prev.map((t) => {
        if (t.name !== deleteTarget.table) return t;
        if (deleteTarget.mode === "table") {
          return { ...t, rowCount: 0, rows: [] };
        }
        const nextRows = t.rows.filter(
          (r) => String(r.id) !== deleteTarget.pkValue,
        );
        return {
          ...t,
          rowCount: Math.max(0, t.rowCount - 1),
          rows: nextRows,
        };
      }),
    );
    setDeleteTarget(null);
    setConfirmPhraseInput("");
  }

  function handleExportCsv() {
    if (filteredRows.length === 0) return;
    const cols = activeTable.columns.map((c) => c.name);
    const csvRows = [
      cols.join(","),
      ...filteredRows.map((row) =>
        cols
          .map((c) => `"${formatCellValue(row[c]).replace(/"/g, '""')}"`)
          .join(","),
      ),
    ];
    const blob = new Blob([csvRows.join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${activeTable.name}-readonly.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <AdminShell
      title="Database"
      subtitle="Read-only Postgres catalog explorer, schema inspector, RLS policies, and storage usage"
    >
      <div className="overflow-hidden rounded-[24px] bg-[#101013]">
        {/* Top Catalog Breadcrumb Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-[#0c0c10] px-5 py-3 sm:px-6">
          <div className="flex flex-wrap items-center gap-1.5 text-xs text-zinc-400">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-[#16161c] text-zinc-200">
              <Database className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="font-medium text-zinc-400">Catalog</span>
            <ChevronRight className="h-3.5 w-3.5 text-zinc-600" />
            <span className="font-medium text-zinc-400">public</span>
            <ChevronRight className="h-3.5 w-3.5 text-zinc-600" />
            <span className="font-semibold text-white">
              {activeTable.name}
            </span>
            <span className="ml-2 inline-flex items-center gap-1 rounded-full bg-[#16161c] px-2.5 py-0.5 text-[11px] font-medium text-zinc-300">
              <Lock className="h-2.5 w-2.5" aria-hidden="true" />
              Read-only
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setTables(INITIAL_TABLES)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#16161c] px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:bg-[#1e1e26] hover:text-white"
            >
              <RefreshCw className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
              Refresh
            </button>
            <button
              type="button"
              disabled={activeTable.rowCount === 0}
              onClick={() =>
                setDeleteTarget({
                  mode: "table",
                  table: activeTable.name,
                  label: `All ${activeTable.rowCount} demo row(s) in public.${activeTable.name}`,
                })
              }
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-rose-500/15 px-3 py-1.5 text-xs font-medium text-rose-300 transition hover:bg-rose-500/25 disabled:opacity-40"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              Clear Table
            </button>
            <button
              type="button"
              onClick={handleExportCsv}
              disabled={filteredRows.length === 0}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#0015ff] px-3.5 py-1.5 text-xs font-medium text-white transition hover:bg-[#0004ff] disabled:opacity-45"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Export CSV
            </button>
          </div>
        </div>

        {/* Main Split Layout: Left Schema Tree + Right Table Viewer */}
        <div className="grid min-h-[680px] grid-cols-1 lg:grid-cols-[270px_minmax(0,1fr)]">
          {/* Left Catalog Tree */}
          <aside className="bg-[#0b0b0f] p-4">
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500"
                aria-hidden="true"
              />
              <input
                type="text"
                value={tableSearch}
                onChange={(e) => setTableSearch(e.target.value)}
                placeholder="Type to search tables..."
                className="w-full rounded-xl bg-[#14141a] py-2 pr-3 pl-8 text-xs text-white placeholder:text-zinc-500 focus:outline-none"
              />
            </div>

            <div className="mt-4">
              <p className="px-2 text-[11px] font-semibold tracking-wider text-zinc-500 uppercase">
                RevivalStep Postgres
              </p>

              <button
                type="button"
                onClick={() => setSchemaExpanded((prev) => !prev)}
                className="mt-2 flex w-full cursor-pointer items-center justify-between rounded-xl px-2 py-1.5 text-left text-xs font-semibold text-zinc-200 hover:bg-white/[0.05]"
              >
                <span className="flex items-center gap-1.5">
                  {schemaExpanded ? (
                    <ChevronDown className="h-3.5 w-3.5 text-zinc-400" />
                  ) : (
                    <ChevronRight className="h-3.5 w-3.5 text-zinc-400" />
                  )}
                  <Database className="h-3.5 w-3.5 text-blue-400" />
                  <span>public</span>
                </span>
                <span className="rounded-md bg-[#1a1a22] px-1.5 py-0.5 text-[10px] font-semibold text-zinc-300 tabular-nums">
                  {filteredTables.length}
                </span>
              </button>

              {schemaExpanded && (
                <div className="mt-1 space-y-0.5 pl-4">
                  {filteredTables.map((t) => {
                    const active = t.name === activeTable.name;
                    return (
                      <button
                        key={t.name}
                        type="button"
                        onClick={() => {
                          setSelectedTableName(t.name);
                          setRowSearch("");
                        }}
                        className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-2.5 py-1.5 text-left text-xs transition ${
                          active
                            ? "bg-[#0015ff] font-semibold text-white"
                            : "text-zinc-400 hover:bg-white/[0.05] hover:text-white"
                        }`}
                      >
                        <span className="flex min-w-0 items-center gap-2">
                          <Table2
                            className={`h-3.5 w-3.5 shrink-0 ${
                              active ? "text-white" : "text-zinc-500"
                            }`}
                          />
                          <span className="truncate text-[12px]">{t.name}</span>
                        </span>
                        <span
                          className={`ml-2 shrink-0 text-[10.5px] tabular-nums ${
                            active ? "text-white/80" : "text-zinc-500"
                          }`}
                        >
                          {t.rowCount.toLocaleString()}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="mt-6 pt-4">
              <Link
                href="/admin/connections"
                className="flex items-center justify-between rounded-xl bg-[#14141a] px-3 py-2.5 text-xs font-medium text-zinc-200 transition hover:bg-[#1a1a22] hover:text-white"
              >
                <span className="flex items-center gap-2">
                  <GitBranch className="h-3.5 w-3.5 text-blue-400" />
                  Schema Connections
                </span>
                <ChevronRight className="h-3.5 w-3.5 text-zinc-500" />
              </Link>
            </div>
          </aside>

          {/* Right Main Content */}
          <div className="min-w-0 p-5 sm:p-6">
            {/* Horizontal Pill Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
              <div
                role="tablist"
                aria-label="Database explorer views"
                className="inline-flex items-center gap-1 rounded-xl bg-[#08080b] p-1"
              >
                {(
                  [
                    { id: "data", label: "Sample Data" },
                    { id: "details", label: "Schema Details" },
                    { id: "usage", label: "Storage & Usage" },
                  ] as const
                ).map((tab) => {
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveTab(tab.id)}
                      className={`cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-medium transition ${
                        active
                          ? "bg-[#0015ff] font-semibold text-white"
                          : "text-zinc-400 hover:text-white"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {activeTab === "data" && (
                <div className="relative w-full sm:w-64">
                  <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
                  <input
                    type="text"
                    value={rowSearch}
                    onChange={(e) => setRowSearch(e.target.value)}
                    placeholder="Filter loaded rows..."
                    className="w-full rounded-xl bg-[#08080b] py-1.5 pr-3 pl-8 text-xs text-white placeholder:text-zinc-500 focus:outline-none"
                  />
                </div>
              )}
            </div>

            {/* TAB 1: SAMPLE DATA */}
            {activeTab === "data" && (
              <div className="mt-2">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-400">
                  <span>
                    Showing{" "}
                    <span className="font-semibold text-white tabular-nums">
                      {filteredRows.length}
                    </span>{" "}
                    sample of{" "}
                    <span className="font-semibold text-white tabular-nums">
                      {activeTable.rowCount.toLocaleString()}
                    </span>{" "}
                    row(s) in{" "}
                    <span className="font-mono font-semibold text-blue-300">
                      public.{activeTable.name}
                    </span>
                  </span>
                  <span className="text-[11px] text-zinc-500">
                    Private walk notes are excluded from this explorer
                  </span>
                </div>

                <div className="overflow-x-auto rounded-2xl bg-[#08080b]">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#0d0d12] text-[11px] font-semibold text-zinc-400">
                      <tr>
                        <th className="w-10 px-3 py-2.5 text-center text-zinc-500">
                          #
                        </th>
                        {activeTable.columns.map((col) => (
                          <th
                            key={col.name}
                            className="whitespace-nowrap px-3.5 py-2.5"
                          >
                            <div className="flex items-center gap-1.5">
                              {col.isPrimaryKey ? (
                                <KeyRound className="h-3 w-3 text-amber-400" />
                              ) : col.isForeignKey ? (
                                <Link2 className="h-3 w-3 text-blue-400" />
                              ) : null}
                              <span className="text-zinc-200">{col.name}</span>
                              <span className="rounded bg-[#16161c] px-1.5 py-0.5 text-[10px] font-normal text-zinc-400">
                                {col.dataType}
                              </span>
                            </div>
                          </th>
                        ))}
                        <th className="w-16 px-3 py-2.5 text-right text-zinc-500">
                          Delete
                        </th>
                      </tr>
                    </thead>

                    <tbody>
                      {filteredRows.length === 0 ? (
                        <tr>
                          <td
                            colSpan={activeTable.columns.length + 2}
                            className="px-4 py-12 text-center text-xs text-zinc-500"
                          >
                            No rows match the current filter.
                          </td>
                        </tr>
                      ) : (
                        filteredRows.map((row, idx) => (
                          <tr
                            key={idx}
                            className={`transition hover:bg-white/[0.04] ${
                              idx % 2 === 1 ? "bg-white/[0.015]" : ""
                            }`}
                          >
                            <td className="px-3 py-2.5 text-center text-[11.5px] text-zinc-500 tabular-nums">
                              {idx + 1}
                            </td>
                            {activeTable.columns.map((col) => {
                              const raw = row[col.name];
                              const text = formatCellValue(raw);
                              const isNull = raw === null || raw === undefined;
                              return (
                                <td
                                  key={col.name}
                                  title={text}
                                  className="max-w-[240px] truncate px-3.5 py-2.5 text-[12px]"
                                >
                                  {isNull ? (
                                    <span className="italic text-zinc-600">
                                      null
                                    </span>
                                  ) : typeof raw === "boolean" ? (
                                    <span
                                      className={`rounded-full px-2 py-0.5 text-[10.5px] font-semibold ${
                                        raw
                                          ? "bg-emerald-500/15 text-emerald-300"
                                          : "bg-zinc-800 text-zinc-400"
                                      }`}
                                    >
                                      {text}
                                    </span>
                                  ) : (
                                    <span className="text-zinc-200">{text}</span>
                                  )}
                                </td>
                              );
                            })}
                            <td className="px-3 py-2 text-right">
                              <button
                                type="button"
                                aria-label={`Delete row ${idx + 1}`}
                                onClick={() =>
                                  setDeleteTarget({
                                    mode: "row",
                                    table: activeTable.name,
                                    pkValue: String(row.id),
                                    label: `Row (id: ${String(row.id)}) in public.${activeTable.name}`,
                                  })
                                }
                                className="inline-flex cursor-pointer items-center justify-center rounded-lg p-1.5 text-zinc-500 transition hover:bg-rose-500/15 hover:text-rose-300"
                              >
                                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TAB 2: SCHEMA DETAILS */}
            {activeTab === "details" && (
              <div className="mt-2 overflow-x-auto rounded-2xl bg-[#08080b]">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#0d0d12] text-[11px] font-semibold text-zinc-400">
                    <tr>
                      <th className="px-4 py-2.5">Column</th>
                      <th className="px-4 py-2.5">Type</th>
                      <th className="px-4 py-2.5">Nullable</th>
                      <th className="px-4 py-2.5">Key</th>
                      <th className="px-4 py-2.5">Default</th>
                    </tr>
                  </thead>
                  <tbody>
                    {activeTable.columns.map((col, idx) => (
                      <tr
                        key={col.name}
                        className={idx % 2 === 1 ? "bg-white/[0.015]" : ""}
                      >
                        <td className="px-4 py-2.5 font-mono font-semibold text-white">
                          {col.name}
                        </td>
                        <td className="px-4 py-2.5 text-zinc-300">
                          {col.dataType}
                        </td>
                        <td className="px-4 py-2.5 text-zinc-400">
                          {col.nullable ? "YES" : "NO"}
                        </td>
                        <td className="px-4 py-2.5">
                          {col.isPrimaryKey ? (
                            <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[10.5px] font-semibold text-amber-300">
                              PK
                            </span>
                          ) : col.isForeignKey ? (
                            <span className="rounded-full bg-[#0015ff]/20 px-2 py-0.5 text-[10.5px] font-semibold text-blue-300">
                              FK
                            </span>
                          ) : (
                            <span className="text-zinc-600">—</span>
                          )}
                        </td>
                        <td className="max-w-[240px] truncate px-4 py-2.5 font-mono text-[11.5px] text-zinc-400">
                          {col.defaultValue ?? "—"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* TAB 3: STORAGE & USAGE */}
            {activeTab === "usage" && (
              <div className="mt-2 space-y-5">
                <div className="grid grid-cols-2 gap-4 rounded-2xl bg-[#08080b] p-4 sm:grid-cols-4">
                  <div>
                    <p className="text-[11px] text-zinc-500">Engine</p>
                    <p className="mt-0.5 text-xs font-semibold text-white">
                      PostgreSQL 16 (Supabase)
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-zinc-500">Status</p>
                    <p className="mt-0.5 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      Active &amp; Healthy
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-zinc-500">Realtime</p>
                    <p className="mt-0.5 text-xs font-semibold text-white">
                      {realtimeTablesCount} / {tables.length} tables
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-zinc-500">Access Mode</p>
                    <p className="mt-0.5 text-xs font-semibold text-white">
                      Read-Only Explorer
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
                  {/* Usage Breakdown Card */}
                  <div className="rounded-2xl bg-[#08080b] p-5 xl:col-span-5">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-semibold text-white">
                          RevivalStep Postgres
                        </h3>
                        <p className="text-xs text-zinc-400">
                          Cluster metrics · Read-only
                        </p>
                      </div>
                      <div className="inline-flex items-center rounded-xl bg-[#14141a] p-0.5 text-[11px] font-medium">
                        {(
                          [
                            { id: "all", label: "All" },
                            { id: "top4", label: "Top 4" },
                            { id: "realtime", label: "Realtime" },
                          ] as const
                        ).map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setUsageScope(opt.id)}
                            className={`cursor-pointer rounded-lg px-2 py-1 transition ${
                              usageScope === opt.id
                                ? "bg-[#0015ff] font-semibold text-white"
                                : "text-zinc-400 hover:text-white"
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="mt-5 flex items-baseline justify-between">
                      <p className="font-display text-2xl font-semibold tracking-tight text-white tabular-nums">
                        {totalRows.toLocaleString()}{" "}
                        <span className="text-xs font-normal text-zinc-400">
                          indexed rows
                        </span>
                      </p>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 tabular-nums">
                        <span className="h-2 w-2 rounded-full bg-emerald-400" />
                        100% RLS
                      </span>
                    </div>

                    <div className="mt-3 flex h-2.5 w-full overflow-hidden rounded-full bg-[#14141a]">
                      {topUsageTables.map((item) => (
                        <div
                          key={item.name}
                          style={{ width: `${Math.max(5, item.pct)}%` }}
                          className={item.color}
                        />
                      ))}
                    </div>

                    <div className="mt-4 space-y-2.5 text-xs">
                      {topUsageTables
                        .filter((item) =>
                          usageScope === "top4"
                            ? item.name !== "Other tables"
                            : usageScope === "realtime"
                              ? tables.find((t) => t.name === item.name)
                                  ?.realtimeEnabled ?? true
                              : true,
                        )
                        .map((item) => (
                          <div
                            key={item.name}
                            className="flex items-center justify-between"
                          >
                            <div className="flex items-center gap-2">
                              <span
                                className={`h-2 w-2 rounded-full ${item.color}`}
                              />
                              <span className="font-mono text-zinc-300">
                                {item.name}
                              </span>
                            </div>
                            <div className="flex items-center gap-3 tabular-nums">
                              <span className="font-semibold text-white">
                                {item.count.toLocaleString()}
                              </span>
                              <span className="w-8 text-right text-zinc-500">
                                {item.pct}%
                              </span>
                            </div>
                          </div>
                        ))}
                    </div>

                    <div className="mt-5 grid grid-cols-3 gap-3 pt-4 text-xs">
                      <div>
                        <p className="text-[11px] text-zinc-500">Tables</p>
                        <p className="mt-0.5 font-semibold text-white tabular-nums">
                          {tables.length}
                        </p>
                      </div>
                      <div>
                        <p className="text-[11px] text-zinc-500">Realtime</p>
                        <p className="mt-0.5 font-semibold text-white tabular-nums">
                          {realtimeTablesCount} / {tables.length}
                        </p>
                      </div>
                      <div>
                        <p className="text-[11px] text-zinc-500">Policies</p>
                        <p className="mt-0.5 font-semibold text-white tabular-nums">
                          {totalPolicies}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Schema & Sync Logs + Backups */}
                  <div className="space-y-4 rounded-2xl bg-[#08080b] p-5 xl:col-span-7">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-sm font-semibold text-white">
                        Schema &amp; Sync Logs
                      </h3>
                      <div className="inline-flex items-center gap-1 rounded-full bg-[#14141a] p-1 text-[11px] font-semibold">
                        {(
                          [
                            { id: "all", label: `All (${tables.length})` },
                            {
                              id: "realtime",
                              label: `Realtime (${realtimeTablesCount})`,
                            },
                            {
                              id: "rls",
                              label: `RLS (${tables.filter((t) => t.rlsEnabled).length})`,
                            },
                          ] as const
                        ).map((f) => (
                          <button
                            key={f.id}
                            type="button"
                            onClick={() => setLogFilter(f.id)}
                            className={`cursor-pointer rounded-full px-2.5 py-0.5 transition ${
                              logFilter === f.id
                                ? "bg-[#0015ff] text-white"
                                : "text-zinc-400 hover:text-white"
                            }`}
                          >
                            {f.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2 text-xs">
                      {tables
                        .filter((t) => {
                          if (logFilter === "realtime") return t.realtimeEnabled;
                          if (logFilter === "rls") return t.rlsEnabled;
                          return true;
                        })
                        .map((t) => (
                          <div
                            key={t.name}
                            className="flex items-center justify-between gap-3 rounded-xl bg-[#121218] px-3.5 py-2.5"
                          >
                            <div className="flex min-w-0 items-center gap-2">
                              {t.rlsEnabled ? (
                                <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                              ) : (
                                <Sparkles className="h-3.5 w-3.5 shrink-0 text-amber-400" />
                              )}
                              <span className="truncate font-mono text-zinc-200">
                                public.{t.name}
                              </span>
                            </div>
                            <span className="shrink-0 text-zinc-400 tabular-nums">
                              {t.rowCount.toLocaleString()} rows ·{" "}
                              {t.policyCount} policies
                            </span>
                          </div>
                        ))}
                    </div>

                    <div className="pt-2">
                      <p className="mb-2 text-xs font-semibold text-zinc-300">
                        Verified Backup Snapshots
                      </p>
                      <div className="space-y-2">
                        {BACKUP_SNAPSHOTS.map((bkp) => (
                          <div
                            key={bkp.id}
                            className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#121218] px-3.5 py-2.5 text-xs"
                          >
                            <span className="font-mono text-zinc-200">
                              {bkp.label}
                            </span>
                            <span className="text-emerald-400">
                              {bkp.size} · {bkp.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      <AdminModal
        open={Boolean(deleteTarget)}
        onClose={() => {
          setDeleteTarget(null);
          setConfirmPhraseInput("");
        }}
        title="Confirm Demo Data Removal"
        subtitle="Type the confirmation phrase below to clear the selected demo rows."
      >
        {deleteTarget && (
          <form onSubmit={handleConfirmDelete} className="space-y-4">
            <div className="flex items-start gap-3 rounded-2xl bg-rose-500/15 p-3.5">
              <AlertTriangle
                className="mt-0.5 h-4 w-4 shrink-0 text-rose-400"
                aria-hidden="true"
              />
              <div className="text-xs text-rose-200">
                <p className="font-semibold">Target:</p>
                <p className="mt-1 break-all">{deleteTarget.label}</p>
              </div>
            </div>

            <div>
              <label
                htmlFor="db-delete-confirm-input"
                className="mb-1.5 block text-xs font-medium text-zinc-300"
              >
                Type{" "}
                <span className="rounded bg-[#08080b] px-1.5 py-0.5 font-semibold text-rose-300 select-all">
                  {DELETE_CONFIRM_PHRASE}
                </span>{" "}
                to confirm:
              </label>
              <input
                id="db-delete-confirm-input"
                type="text"
                autoFocus
                value={confirmPhraseInput}
                onChange={(e) => setConfirmPhraseInput(e.target.value)}
                placeholder={DELETE_CONFIRM_PHRASE}
                className="w-full rounded-xl bg-[#08080b] px-3.5 py-2 text-sm text-white focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  setDeleteTarget(null);
                  setConfirmPhraseInput("");
                }}
                className="cursor-pointer rounded-full bg-[#16161c] px-4 py-2 text-xs font-medium text-zinc-300 hover:text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={confirmPhraseInput !== DELETE_CONFIRM_PHRASE}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-500 disabled:cursor-not-allowed disabled:bg-zinc-800 disabled:text-zinc-500"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                Delete Demo Data
              </button>
            </div>
          </form>
        )}
      </AdminModal>
    </AdminShell>
  );
}
