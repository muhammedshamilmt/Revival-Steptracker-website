"use client";

import React, { useMemo, useRef, useState } from "react";
import {
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Database,
  GitBranch,
  KeyRound,
  Layers,
  Link2,
  Maximize2,
  Minus,
  PanelRightClose,
  PanelRightOpen,
  Plus,
  RefreshCw,
  RotateCcw,
  Search,
  ShieldCheck,
  Sparkles,
  Table2,
  Zap,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";

type ViewMode = "nodes" | "board";
type InspectorTab = "relations" | "rows";

interface NodePos {
  x: number;
  y: number;
}

interface SchemaColumn {
  name: string;
  dataType: string;
  nullable: boolean;
  isPrimaryKey?: boolean;
  isForeignKey?: boolean;
  defaultValue?: string;
}

interface SchemaTable {
  name: string;
  rowCount: number;
  policyCount: number;
  rlsEnabled: boolean;
  realtimeEnabled: boolean;
  columns: SchemaColumn[];
  sampleRows: Record<string, string>[];
}

interface SchemaRelation {
  id: string;
  sourceTable: string;
  sourceColumn: string;
  targetTable: string;
  targetColumn: string;
  deleteRule: string;
}

const NODE_WIDTH = 276;
const HEADER_HEIGHT = 86;
const ROW_HEIGHT = 31;
const FOOTER_HEIGHT = 34;

const DEMO_TABLES: SchemaTable[] = [
  {
    name: "church_groups",
    rowCount: 48,
    policyCount: 2,
    rlsEnabled: true,
    realtimeEnabled: true,
    columns: [
      { name: "id", dataType: "uuid", nullable: false, isPrimaryKey: true, defaultValue: "gen_random_uuid()" },
      { name: "name", dataType: "text", nullable: false },
      { name: "city", dataType: "text", nullable: false },
      { name: "pilot_status", dataType: "text", nullable: false, defaultValue: "'active'" },
    ],
    sampleRows: [
      { id: "ch-london", name: "Grace City Church", status: "London, UK" },
      { id: "ch-kochi", name: "New Hope Fellowship", status: "Kochi, India" },
      { id: "ch-austin", name: "Hill Country Chapel", status: "Austin, US" },
    ],
  },
  {
    name: "walker_profiles",
    rowCount: 12480,
    policyCount: 3,
    rlsEnabled: true,
    realtimeEnabled: true,
    columns: [
      { name: "id", dataType: "uuid", nullable: false, isPrimaryKey: true, defaultValue: "gen_random_uuid()" },
      { name: "church_id", dataType: "uuid", nullable: true, isForeignKey: true },
      { name: "display_name", dataType: "text", nullable: false },
      { name: "routes_private", dataType: "boolean", nullable: false, defaultValue: "true" },
      { name: "daily_goal", dataType: "integer", nullable: false, defaultValue: "8000" },
    ],
    sampleRows: [
      { id: "wk-001", name: "Samuel Varghese", status: "Kochi, India" },
      { id: "wk-002", name: "Olivia Bennett", status: "London, UK" },
      { id: "wk-003", name: "Rachel Alvarez", status: "Austin, US" },
    ],
  },
  {
    name: "prayer_walk_sessions",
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
    sampleRows: [
      { id: "ses-901", name: "8,420 steps", status: "6.1 km" },
      { id: "ses-902", name: "11,250 steps", status: "8.4 km" },
    ],
  },
  {
    name: "church_events",
    rowCount: 214,
    policyCount: 2,
    rlsEnabled: true,
    realtimeEnabled: true,
    columns: [
      { name: "id", dataType: "uuid", nullable: false, isPrimaryKey: true, defaultValue: "gen_random_uuid()" },
      { name: "church_id", dataType: "uuid", nullable: false, isForeignKey: true },
      { name: "title", dataType: "text", nullable: false },
      { name: "capacity", dataType: "integer", nullable: false, defaultValue: "100" },
      { name: "published", dataType: "boolean", nullable: false, defaultValue: "false" },
    ],
    sampleRows: [
      { id: "evt-1", name: "East London Dawn Walk", status: "142 / 180" },
      { id: "evt-2", name: "Kochi Harbor Walk", status: "96 / 120" },
    ],
  },
  {
    name: "event_attendance",
    rowCount: 9640,
    policyCount: 2,
    rlsEnabled: true,
    realtimeEnabled: true,
    columns: [
      { name: "id", dataType: "uuid", nullable: false, isPrimaryKey: true, defaultValue: "gen_random_uuid()" },
      { name: "event_id", dataType: "uuid", nullable: false, isForeignKey: true },
      { name: "walker_id", dataType: "uuid", nullable: false, isForeignKey: true },
      { name: "status", dataType: "text", nullable: false, defaultValue: "'present'" },
    ],
    sampleRows: [
      { id: "att-1", name: "Samuel Varghese", status: "present" },
      { id: "att-2", name: "Olivia Bennett", status: "present" },
    ],
  },
  {
    name: "newsletter_subscribers",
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
    sampleRows: [
      { id: "sub-1", name: "pastor@gracecity.org.uk", status: "hero" },
      { id: "sub-2", name: "samuel.v@newhopekochi.in", status: "cta" },
    ],
  },
];

const DEMO_RELATIONS: SchemaRelation[] = [
  {
    id: "rel-1",
    sourceTable: "walker_profiles",
    sourceColumn: "church_id",
    targetTable: "church_groups",
    targetColumn: "id",
    deleteRule: "SET NULL",
  },
  {
    id: "rel-2",
    sourceTable: "prayer_walk_sessions",
    sourceColumn: "walker_id",
    targetTable: "walker_profiles",
    targetColumn: "id",
    deleteRule: "CASCADE",
  },
  {
    id: "rel-3",
    sourceTable: "church_events",
    sourceColumn: "church_id",
    targetTable: "church_groups",
    targetColumn: "id",
    deleteRule: "CASCADE",
  },
  {
    id: "rel-4",
    sourceTable: "event_attendance",
    sourceColumn: "event_id",
    targetTable: "church_events",
    targetColumn: "id",
    deleteRule: "CASCADE",
  },
  {
    id: "rel-5",
    sourceTable: "event_attendance",
    sourceColumn: "walker_id",
    targetTable: "walker_profiles",
    targetColumn: "id",
    deleteRule: "CASCADE",
  },
];

const DEFAULT_POSITIONS: Record<string, NodePos> = {
  church_groups: { x: 48, y: 220 },
  newsletter_subscribers: { x: 48, y: 560 },
  walker_profiles: { x: 420, y: 120 },
  church_events: { x: 420, y: 460 },
  prayer_walk_sessions: { x: 800, y: 100 },
  event_attendance: { x: 800, y: 420 },
};

function getVisibleColumns(table: SchemaTable, expanded: boolean) {
  if (expanded) return table.columns;
  const keys = table.columns.filter((c) => c.isPrimaryKey || c.isForeignKey);
  const others = table.columns.filter((c) => !c.isPrimaryKey && !c.isForeignKey);
  return [...keys, ...others].slice(0, 5);
}

function buildCreateTableSql(
  table: SchemaTable,
  relations: SchemaRelation[],
): string {
  const lines = table.columns.map((col) => {
    const parts = [`  ${col.name} ${col.dataType}`];
    if (!col.nullable) parts.push("NOT NULL");
    if (col.defaultValue) parts.push(`DEFAULT ${col.defaultValue}`);
    if (col.isPrimaryKey) parts.push("PRIMARY KEY");
    const fk = relations.find(
      (r) => r.sourceTable === table.name && r.sourceColumn === col.name,
    );
    if (fk) {
      parts.push(
        `REFERENCES public.${fk.targetTable}(${fk.targetColumn}) ON DELETE ${fk.deleteRule}`,
      );
    }
    return parts.join(" ");
  });
  return `CREATE TABLE public.${table.name} (\n${lines.join(",\n")}\n);`;
}

export default function AdminConnectionsPage() {
  const [viewMode, setViewMode] = useState<ViewMode>("nodes");
  const [selectedTableName, setSelectedTableName] = useState<string>(
    DEMO_TABLES[0].name,
  );
  const [hoveredTableName, setHoveredTableName] = useState<string | null>(null);
  const [inspectorOpen, setInspectorOpen] = useState(true);
  const [inspectorTab, setInspectorTab] = useState<InspectorTab>("relations");
  const [expandedTables, setExpandedTables] = useState<Record<string, boolean>>(
    {},
  );
  const [animateFlow, setAnimateFlow] = useState(true);
  const [zoom, setZoom] = useState(0.85);
  const [boardSearch, setBoardSearch] = useState("");
  const [copiedSql, setCopiedSql] = useState(false);
  const [customPositions, setCustomPositions] = useState<
    Record<string, NodePos>
  >({});

  const positions = useMemo(
    () => ({ ...DEFAULT_POSITIONS, ...customPositions }),
    [customPositions],
  );

  const activeTable = useMemo(
    () =>
      DEMO_TABLES.find((t) => t.name === selectedTableName) ?? DEMO_TABLES[0],
    [selectedTableName],
  );

  const canvasViewportRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<{
    tableName: string;
    startClientX: number;
    startClientY: number;
    origX: number;
    origY: number;
  } | null>(null);

  const handlePointerDownNode = (
    e: React.PointerEvent,
    tableName: string,
  ) => {
    if ((e.target as HTMLElement).closest("button")) return;
    const pos = positions[tableName] ?? { x: 40, y: 40 };
    dragRef.current = {
      tableName,
      startClientX: e.clientX,
      startClientY: e.clientY,
      origX: pos.x,
      origY: pos.y,
    };
    setSelectedTableName(tableName);
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMoveNode = (e: React.PointerEvent) => {
    const drag = dragRef.current;
    if (!drag) return;
    const dx = (e.clientX - drag.startClientX) / zoom;
    const dy = (e.clientY - drag.startClientY) / zoom;
    setCustomPositions((prev) => ({
      ...prev,
      [drag.tableName]: {
        x: Math.max(16, Math.round(drag.origX + dx)),
        y: Math.max(16, Math.round(drag.origY + dy)),
      },
    }));
  };

  const clampZoom = (next: number) =>
    Math.min(1.6, Math.max(0.35, Number(next.toFixed(2))));

  const canvasBounds = useMemo(() => {
    let maxX = 1160;
    let maxY = 820;
    for (const t of DEMO_TABLES) {
      const p = positions[t.name];
      if (!p) continue;
      const visCols = getVisibleColumns(t, Boolean(expandedTables[t.name]));
      const h = HEADER_HEIGHT + visCols.length * ROW_HEIGHT + FOOTER_HEIGHT;
      maxX = Math.max(maxX, p.x + NODE_WIDTH + 80);
      maxY = Math.max(maxY, p.y + h + 80);
    }
    return { width: maxX, height: maxY };
  }, [positions, expandedTables]);

  const handleFitToScreen = () => {
    const el = canvasViewportRef.current;
    if (!el) return;
    const fitX = (el.clientWidth - 32) / canvasBounds.width;
    const fitY = (el.clientHeight - 32) / canvasBounds.height;
    setZoom(clampZoom(Math.min(fitX, fitY, 1)));
    el.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  };

  const focusTable = hoveredTableName ?? activeTable.name;

  const activeRelations = useMemo(
    () => ({
      outgoing: DEMO_RELATIONS.filter(
        (r) => r.sourceTable === activeTable.name,
      ),
      incoming: DEMO_RELATIONS.filter(
        (r) => r.targetTable === activeTable.name,
      ),
    }),
    [activeTable.name],
  );

  const edgePaths = useMemo(() => {
    return DEMO_RELATIONS.map((rel) => {
      const srcTable = DEMO_TABLES.find((t) => t.name === rel.sourceTable);
      const tgtTable = DEMO_TABLES.find((t) => t.name === rel.targetTable);
      if (!srcTable || !tgtTable) return null;

      const srcPos = positions[srcTable.name] ?? { x: 0, y: 0 };
      const tgtPos = positions[tgtTable.name] ?? { x: 0, y: 0 };
      const srcCols = getVisibleColumns(
        srcTable,
        Boolean(expandedTables[srcTable.name]),
      );
      const tgtCols = getVisibleColumns(
        tgtTable,
        Boolean(expandedTables[tgtTable.name]),
      );

      const srcIdx = Math.max(
        0,
        srcCols.findIndex((c) => c.name === rel.sourceColumn),
      );
      const tgtIdx = Math.max(
        0,
        tgtCols.findIndex((c) => c.name === rel.targetColumn),
      );

      const srcY =
        srcPos.y + HEADER_HEIGHT + srcIdx * ROW_HEIGHT + ROW_HEIGHT / 2;
      const tgtY =
        tgtPos.y + HEADER_HEIGHT + tgtIdx * ROW_HEIGHT + ROW_HEIGHT / 2;

      const goingRight = tgtPos.x >= srcPos.x;
      const x1 = goingRight ? srcPos.x + NODE_WIDTH : srcPos.x;
      const x2 = goingRight ? tgtPos.x : tgtPos.x + NODE_WIDTH;
      const dx = Math.max(60, Math.abs(x2 - x1) * 0.48);
      const c1x = goingRight ? x1 + dx : x1 - dx;
      const c2x = goingRight ? x2 - dx : x2 + dx;

      const d = `M ${x1} ${srcY} C ${c1x} ${srcY}, ${c2x} ${tgtY}, ${x2} ${tgtY}`;
      const isHighlighted =
        focusTable === rel.sourceTable || focusTable === rel.targetTable;
      const isOutgoing = focusTable === rel.sourceTable;

      return { rel, d, x1, y1: srcY, x2, y2: tgtY, isHighlighted, isOutgoing };
    }).filter((item): item is NonNullable<typeof item> => Boolean(item));
  }, [positions, expandedTables, focusTable]);

  const filteredBoardTables = useMemo(() => {
    const q = boardSearch.trim().toLowerCase();
    if (!q) return DEMO_TABLES;
    return DEMO_TABLES.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.columns.some((c) => c.name.toLowerCase().includes(q)),
    );
  }, [boardSearch]);

  function handleCopySql(targetTable?: SchemaTable | null) {
    const sql = targetTable
      ? buildCreateTableSql(targetTable, DEMO_RELATIONS)
      : DEMO_TABLES.map((t) => buildCreateTableSql(t, DEMO_RELATIONS)).join(
          "\n\n",
        );
    navigator.clipboard?.writeText(sql);
    setCopiedSql(true);
    window.setTimeout(() => setCopiedSql(false), 1800);
  }

  return (
    <AdminShell
      title="Connections"
      subtitle="Interactive Postgres schema graph, foreign-key flows, and table inspector"
    >
      <style jsx global>{`
        @keyframes schemaFlowDash {
          to {
            stroke-dashoffset: -24;
          }
        }
        .schema-edge-flow {
          stroke-dasharray: 6 6;
          animation: schemaFlowDash 1.15s linear infinite;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>

      <div className="overflow-hidden rounded-[24px] bg-[#101013]">
        {/* Top Workspace Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-[#0c0c10] px-5 py-3 sm:px-6">
          <div className="flex items-center gap-2 text-xs text-zinc-400">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-[#16161c] text-zinc-200">
              <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="font-medium text-zinc-400">Developer</span>
            <span className="text-zinc-600">/</span>
            <span className="font-semibold text-white">Connections</span>
          </div>

          {/* Center Nodes | Board Segmented Toggle */}
          <div
            role="group"
            aria-label="Schema view mode"
            className="inline-flex items-center rounded-xl bg-[#08080b] p-1"
          >
            {(
              [
                { id: "nodes", label: "Nodes" },
                { id: "board", label: "Board" },
              ] as const
            ).map((tab) => {
              const active = viewMode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setViewMode(tab.id)}
                  className={`cursor-pointer rounded-lg px-3.5 py-1 text-xs font-semibold transition ${
                    active
                      ? "bg-[#0015ff] text-white"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Right Action Pills */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCustomPositions({})}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#16161c] px-3.5 py-1.5 text-xs font-medium text-zinc-200 transition hover:bg-[#1e1e26] hover:text-white"
            >
              <RefreshCw className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
              Reset Layout
            </button>
            <button
              type="button"
              onClick={() => handleCopySql(null)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#0015ff] px-4 py-1.5 text-xs font-medium text-white transition hover:bg-[#0004ff]"
            >
              {copiedSql ? (
                <Check className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              Export SQL
            </button>
            {!inspectorOpen && (
              <button
                type="button"
                onClick={() => setInspectorOpen(true)}
                aria-label="Open table inspector"
                className="cursor-pointer rounded-xl bg-[#16161c] p-1.5 text-zinc-300 hover:text-white"
              >
                <PanelRightOpen className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Main Split Body */}
        <div
          className={`grid grid-cols-1 ${
            inspectorOpen ? "xl:grid-cols-[minmax(0,1fr)_336px]" : ""
          }`}
        >
          {/* Left Workspace */}
          <div className="relative h-[calc(100vh-220px)] min-h-[680px] overflow-hidden bg-[#08080b]">
            {viewMode === "nodes" ? (
              <>
                {/* Top-Left Status Pill */}
                <div className="absolute top-4 left-4 z-20 inline-flex items-center gap-2 rounded-full bg-[#101013]/95 px-3 py-1.5 text-xs font-medium text-zinc-200 backdrop-blur">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                  <span>
                    RevivalStep Postgres · {DEMO_TABLES.length} tables ·{" "}
                    {DEMO_RELATIONS.length} links
                  </span>
                  <span className="text-zinc-600">|</span>
                  <button
                    type="button"
                    onClick={() => setAnimateFlow((prev) => !prev)}
                    className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold transition ${
                      animateFlow
                        ? "bg-[#0015ff]/25 text-blue-300"
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    <Zap className="h-3 w-3" aria-hidden="true" />
                    Flow {animateFlow ? "On" : "Off"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setCustomPositions({})}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold text-zinc-400 hover:text-white"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    Reset
                  </button>
                </div>

                {/* Bottom-Left Zoom Controls */}
                <div className="absolute bottom-4 left-4 z-20 inline-flex items-center gap-1.5 rounded-full bg-[#101013]/95 px-2.5 py-1.5 text-xs font-semibold text-zinc-200 backdrop-blur">
                  <button
                    type="button"
                    aria-label="Zoom out"
                    onClick={() => setZoom((z) => clampZoom(z - 0.1))}
                    disabled={zoom <= 0.35}
                    className="cursor-pointer rounded-full p-1 text-zinc-400 hover:bg-white/[0.06] hover:text-white disabled:opacity-40"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setZoom(1)}
                    className="min-w-[46px] cursor-pointer rounded-full px-1.5 py-0.5 text-center tabular-nums hover:bg-white/[0.06]"
                  >
                    {Math.round(zoom * 100)}%
                  </button>
                  <button
                    type="button"
                    aria-label="Zoom in"
                    onClick={() => setZoom((z) => clampZoom(z + 0.1))}
                    disabled={zoom >= 1.6}
                    className="cursor-pointer rounded-full p-1 text-zinc-400 hover:bg-white/[0.06] hover:text-white disabled:opacity-40"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                  <span className="h-3.5 w-px bg-white/10" aria-hidden="true" />
                  <button
                    type="button"
                    onClick={handleFitToScreen}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold text-zinc-300 hover:bg-white/[0.06] hover:text-white"
                  >
                    <Maximize2 className="h-3 w-3" />
                    Fit
                  </button>
                </div>

                <div
                  ref={canvasViewportRef}
                  className="no-scrollbar relative h-full min-h-[680px] w-full overflow-auto"
                  style={{
                    backgroundImage:
                      "radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)",
                    backgroundSize: "20px 20px",
                  }}
                >
                  <div
                    className="relative origin-top-left"
                    style={{
                      width: canvasBounds.width * zoom,
                      height: canvasBounds.height * zoom,
                    }}
                  >
                    <div
                      className="relative origin-top-left"
                      style={{
                        width: canvasBounds.width,
                        height: canvasBounds.height,
                        transform: `scale(${zoom})`,
                      }}
                    >
                      {/* Animated SVG Connection Layer */}
                      <svg
                        width={canvasBounds.width}
                        height={canvasBounds.height}
                        className="pointer-events-none absolute inset-0"
                      >
                        {edgePaths.map((edge) => {
                          const dimmed =
                            Boolean(focusTable) && !edge.isHighlighted;
                          const strokeColor = edge.isHighlighted
                            ? edge.isOutgoing
                              ? "#3b82f6"
                              : "#10B981"
                            : "#2c2c38";

                          return (
                            <g
                              key={edge.rel.id}
                              style={{
                                opacity: dimmed ? 0.25 : 1,
                                transition: "opacity 180ms ease",
                              }}
                            >
                              <path
                                d={edge.d}
                                fill="none"
                                stroke={strokeColor}
                                strokeWidth={edge.isHighlighted ? 2.2 : 1.5}
                              />
                              {animateFlow && (
                                <path
                                  d={edge.d}
                                  fill="none"
                                  stroke={
                                    edge.isHighlighted
                                      ? edge.isOutgoing
                                        ? "#60a5fa"
                                        : "#34d399"
                                      : "#525263"
                                  }
                                  strokeWidth={edge.isHighlighted ? 2.4 : 1.4}
                                  className="schema-edge-flow"
                                  style={{
                                    opacity: edge.isHighlighted ? 0.95 : 0.45,
                                  }}
                                />
                              )}
                              {animateFlow && edge.isHighlighted && (
                                <circle
                                  r="3.5"
                                  fill={edge.isOutgoing ? "#3b82f6" : "#10B981"}
                                >
                                  <animateMotion
                                    dur="1.8s"
                                    repeatCount="indefinite"
                                    path={edge.d}
                                  />
                                </circle>
                              )}
                              <circle
                                cx={edge.x1}
                                cy={edge.y1}
                                r="3.5"
                                fill="#101013"
                                stroke={strokeColor}
                                strokeWidth="1.8"
                              />
                              <circle
                                cx={edge.x2}
                                cy={edge.y2}
                                r="3.5"
                                fill="#101013"
                                stroke={strokeColor}
                                strokeWidth="1.8"
                              />
                            </g>
                          );
                        })}
                      </svg>

                      {/* Draggable Table Nodes */}
                      {DEMO_TABLES.map((table) => {
                        const pos = positions[table.name] ?? { x: 40, y: 40 };
                        const isSelected = activeTable.name === table.name;
                        const isExpanded = Boolean(expandedTables[table.name]);
                        const visibleCols = getVisibleColumns(
                          table,
                          isExpanded,
                        );
                        const isConnectedToFocus =
                          !focusTable ||
                          focusTable === table.name ||
                          DEMO_RELATIONS.some(
                            (r) =>
                              (r.sourceTable === focusTable &&
                                r.targetTable === table.name) ||
                              (r.targetTable === focusTable &&
                                r.sourceTable === table.name),
                          );
                        const tableLinksCount = DEMO_RELATIONS.filter(
                          (r) =>
                            r.sourceTable === table.name ||
                            r.targetTable === table.name,
                        ).length;

                        return (
                          <div
                            key={table.name}
                            onPointerDown={(e) =>
                              handlePointerDownNode(e, table.name)
                            }
                            onPointerMove={handlePointerMoveNode}
                            onPointerUp={() => {
                              dragRef.current = null;
                            }}
                            onMouseEnter={() => setHoveredTableName(table.name)}
                            onMouseLeave={() => setHoveredTableName(null)}
                            style={{
                              left: pos.x,
                              top: pos.y,
                              width: NODE_WIDTH,
                              opacity: isConnectedToFocus ? 1 : 0.45,
                            }}
                            className={`absolute cursor-grab select-none rounded-2xl transition-shadow duration-150 active:cursor-grabbing ${
                              isSelected
                                ? "z-10 bg-[#151724] shadow-[0_20px_50px_rgba(0,0,0,0.75)]"
                                : "bg-[#101015] shadow-[0_12px_32px_rgba(0,0,0,0.5)] hover:bg-[#14141b]"
                            }`}
                          >
                            {/* Node Header */}
                            <div className="px-3.5 pt-3 pb-2">
                              <div className="flex items-center justify-between gap-2">
                                <div className="flex min-w-0 items-center gap-1.5">
                                  <Table2
                                    className="h-3.5 w-3.5 shrink-0 text-blue-400"
                                    aria-hidden="true"
                                  />
                                  <span className="truncate text-[13px] font-semibold text-white">
                                    {table.name}
                                  </span>
                                </div>
                                <span
                                  className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[10.5px] font-semibold tabular-nums ${
                                    table.realtimeEnabled
                                      ? "bg-emerald-500/15 text-emerald-300"
                                      : "bg-[#1a1a22] text-zinc-400"
                                  }`}
                                >
                                  <span
                                    className={`h-1.5 w-1.5 rounded-full ${
                                      table.realtimeEnabled
                                        ? "animate-pulse bg-emerald-400"
                                        : "bg-zinc-500"
                                    }`}
                                  />
                                  {table.rowCount.toLocaleString()}
                                </span>
                              </div>

                              <div className="mt-2 flex items-center justify-between rounded-lg bg-[#08080b] px-2.5 py-1 text-[10.5px] text-zinc-400">
                                <span className="font-mono">
                                  public.{table.name}
                                </span>
                                <span className="font-medium text-emerald-400">
                                  {table.rlsEnabled ? "RLS On" : "RLS Off"}
                                </span>
                              </div>
                            </div>

                            {/* Columns */}
                            <div>
                              {visibleCols.map((col) => (
                                <div
                                  key={col.name}
                                  className="relative flex h-[31px] items-center justify-between px-3.5 text-[11.5px] hover:bg-white/[0.03]"
                                >
                                  <div className="flex min-w-0 items-center gap-1.5">
                                    {col.isPrimaryKey ? (
                                      <KeyRound className="h-3 w-3 shrink-0 text-amber-400" />
                                    ) : col.isForeignKey ? (
                                      <Link2 className="h-3 w-3 shrink-0 text-blue-400" />
                                    ) : (
                                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-600" />
                                    )}
                                    <span
                                      className={`truncate font-mono ${
                                        col.isPrimaryKey || col.isForeignKey
                                          ? "font-semibold text-white"
                                          : "text-zinc-400"
                                      }`}
                                    >
                                      {col.name}
                                    </span>
                                  </div>

                                  <span className="ml-2 shrink-0 rounded-md bg-[#181820] px-1.5 py-0.5 font-mono text-[10px] text-zinc-400">
                                    {col.dataType}
                                  </span>
                                </div>
                              ))}
                            </div>

                            {/* Footer */}
                            <div className="flex h-[34px] items-center justify-between px-3.5 text-[11px] text-zinc-500">
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setExpandedTables((prev) => ({
                                    ...prev,
                                    [table.name]: !prev[table.name],
                                  }));
                                }}
                                className="inline-flex cursor-pointer items-center gap-1 font-medium text-zinc-300 hover:text-white"
                              >
                                {isExpanded ? (
                                  <ChevronUp className="h-3 w-3" />
                                ) : (
                                  <ChevronDown className="h-3 w-3" />
                                )}
                                {table.columns.length} Columns
                              </button>
                              <span className="font-mono text-[10.5px] text-zinc-500">
                                {tableLinksCount} links
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </>
            ) : (
              /* Board Mode */
              <div className="no-scrollbar h-full min-h-[680px] overflow-y-auto p-5 sm:p-6">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <div className="relative w-full max-w-sm">
                    <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
                    <input
                      type="text"
                      value={boardSearch}
                      onChange={(e) => setBoardSearch(e.target.value)}
                      placeholder="Filter tables or columns..."
                      className="w-full rounded-xl bg-[#14141a] py-2 pr-3 pl-9 text-xs text-white placeholder:text-zinc-500 focus:outline-none"
                    />
                  </div>
                  <span className="text-xs text-zinc-400">
                    Showing {filteredBoardTables.length} of{" "}
                    {DEMO_TABLES.length} tables
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {filteredBoardTables.map((table) => {
                    const isSelected = activeTable.name === table.name;
                    const tableRels = DEMO_RELATIONS.filter(
                      (r) => r.sourceTable === table.name,
                    );
                    return (
                      <div
                        key={table.name}
                        onClick={() => setSelectedTableName(table.name)}
                        className={`cursor-pointer rounded-2xl p-4 transition ${
                          isSelected
                            ? "bg-[#151724]"
                            : "bg-[#101013] hover:bg-[#14141a]"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <Database className="h-4 w-4 text-blue-400" />
                            <h3 className="text-sm font-semibold text-white">
                              public.{table.name}
                            </h3>
                          </div>
                          <span className="rounded-full bg-[#1a1a22] px-2.5 py-0.5 text-[11px] font-semibold text-zinc-200 tabular-nums">
                            {table.rowCount.toLocaleString()} rows
                          </span>
                        </div>

                        <div className="mt-3 space-y-1 rounded-xl bg-[#08080b] p-2">
                          {table.columns.map((col) => (
                            <div
                              key={col.name}
                              className="flex items-center justify-between px-2 py-1 text-xs"
                            >
                              <div className="flex items-center gap-1.5">
                                {col.isPrimaryKey ? (
                                  <KeyRound className="h-3 w-3 text-amber-400" />
                                ) : col.isForeignKey ? (
                                  <Link2 className="h-3 w-3 text-blue-400" />
                                ) : (
                                  <span className="h-1.5 w-1.5 rounded-full bg-zinc-600" />
                                )}
                                <span className="font-mono text-zinc-200">
                                  {col.name}
                                </span>
                              </div>
                              <span className="font-mono text-[11px] text-zinc-500">
                                {col.dataType}
                              </span>
                            </div>
                          ))}
                        </div>

                        {tableRels.length > 0 && (
                          <div className="mt-2.5 flex flex-wrap gap-1.5">
                            {tableRels.map((rel) => (
                              <span
                                key={rel.id}
                                className="inline-flex items-center gap-1 rounded-full bg-[#0015ff]/20 px-2.5 py-0.5 text-[10.5px] font-medium text-blue-300"
                              >
                                <Link2 className="h-2.5 w-2.5" />
                                {rel.sourceColumn} → {rel.targetTable}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Right Inspector Sidebar */}
          {inspectorOpen && (
            <aside className="flex flex-col justify-between bg-[#0c0c10] p-5">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-amber-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                      Table Inspector
                    </p>
                    <h2 className="mt-0.5 font-mono text-lg font-semibold tracking-tight text-white">
                      {activeTable.name}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setInspectorOpen(false)}
                    aria-label="Close table inspector"
                    className="cursor-pointer rounded-lg p-1.5 text-zinc-400 hover:bg-white/[0.06] hover:text-white"
                  >
                    <PanelRightClose className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                {/* Inspector Sub-Tabs */}
                <div className="mt-4 flex items-center justify-between pb-2">
                  <div className="flex items-center gap-2">
                    {(["relations", "rows"] as const).map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setInspectorTab(t)}
                        className={`cursor-pointer rounded-lg px-2.5 py-1 text-xs font-semibold capitalize transition ${
                          inspectorTab === t
                            ? "bg-[#0015ff] text-white"
                            : "text-zinc-400 hover:text-white"
                        }`}
                      >
                        {t === "rows" ? "Live Rows" : "Relations"}
                      </button>
                    ))}
                  </div>
                  <span className="text-[11px] text-zinc-500 tabular-nums">
                    {activeTable.rowCount.toLocaleString()} total
                  </span>
                </div>

                {/* Relations or Sample Rows */}
                <div className="mt-3 max-h-[210px] space-y-2 overflow-y-auto pr-0.5">
                  {inspectorTab === "relations" ? (
                    activeRelations.outgoing.length === 0 &&
                    activeRelations.incoming.length === 0 ? (
                      <div className="rounded-xl bg-[#14141a] p-4 text-center text-xs text-zinc-400">
                        Standalone table (no foreign keys).
                      </div>
                    ) : (
                      <>
                        {activeRelations.outgoing.map((rel) => (
                          <button
                            key={rel.id}
                            type="button"
                            onClick={() => setSelectedTableName(rel.targetTable)}
                            className="flex w-full cursor-pointer items-center justify-between rounded-xl bg-[#14141a] px-3 py-2 text-left transition hover:bg-[#1a1a22]"
                          >
                            <div>
                              <p className="text-xs font-semibold text-white">
                                → {rel.targetTable}
                              </p>
                              <p className="font-mono text-[10.5px] text-zinc-400">
                                {rel.sourceColumn} → {rel.targetColumn}
                              </p>
                            </div>
                            <span className="rounded-md bg-[#0015ff]/20 px-1.5 py-0.5 text-[10px] font-semibold text-blue-300">
                              Outgoing
                            </span>
                          </button>
                        ))}
                        {activeRelations.incoming.map((rel) => (
                          <button
                            key={rel.id}
                            type="button"
                            onClick={() => setSelectedTableName(rel.sourceTable)}
                            className="flex w-full cursor-pointer items-center justify-between rounded-xl bg-[#14141a] px-3 py-2 text-left transition hover:bg-[#1a1a22]"
                          >
                            <div>
                              <p className="text-xs font-semibold text-white">
                                ← {rel.sourceTable}
                              </p>
                              <p className="font-mono text-[10.5px] text-zinc-400">
                                {rel.sourceColumn} → {rel.targetColumn}
                              </p>
                            </div>
                            <span className="rounded-md bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-300">
                              Incoming
                            </span>
                          </button>
                        ))}
                      </>
                    )
                  ) : (
                    activeTable.sampleRows.map((row, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between rounded-xl bg-[#14141a] px-3 py-2"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold text-white">
                            {row.name}
                          </p>
                          <p className="truncate font-mono text-[10.5px] text-zinc-400">
                            {row.status}
                          </p>
                        </div>
                        <span className="ml-2 shrink-0 rounded-md bg-[#08080b] px-1.5 py-0.5 font-mono text-[10px] text-zinc-400">
                          #{idx + 1}
                        </span>
                      </div>
                    ))
                  )}
                </div>

                {/* Schema Rules Section */}
                <div className="mt-5 pt-4">
                  <h3 className="text-xs font-semibold text-white">Rules</h3>
                  <dl className="mt-2.5 space-y-2 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-zinc-400">Primary Key</dt>
                      <dd className="font-mono font-medium text-white">
                        {activeTable.columns.find((c) => c.isPrimaryKey)?.name ??
                          "none"}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-zinc-400">RLS Security</dt>
                      <dd className="inline-flex items-center gap-1 font-medium text-emerald-400">
                        <ShieldCheck className="h-3.5 w-3.5" />
                        Enabled ({activeTable.policyCount} policies)
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-zinc-400">Realtime</dt>
                      <dd className="inline-flex items-center gap-1 font-medium text-zinc-200">
                        <Sparkles className="h-3.5 w-3.5 text-blue-400" />
                        {activeTable.realtimeEnabled
                          ? "supabase_realtime"
                          : "Off"}
                      </dd>
                    </div>
                  </dl>
                </div>

                {/* Live Summary */}
                <div className="mt-5 pt-4">
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="rounded-xl bg-[#14141a] py-2">
                      <p className="text-base font-semibold text-white tabular-nums">
                        {activeTable.rowCount.toLocaleString()}
                      </p>
                      <p className="text-[10.5px] text-zinc-400">Rows</p>
                    </div>
                    <div className="rounded-xl bg-[#14141a] py-2">
                      <p className="text-base font-semibold text-white tabular-nums">
                        {activeTable.columns.length}
                      </p>
                      <p className="text-[10.5px] text-zinc-400">Columns</p>
                    </div>
                    <div className="rounded-xl bg-[#14141a] py-2">
                      <p className="text-base font-semibold text-white tabular-nums">
                        {activeRelations.outgoing.length +
                          activeRelations.incoming.length}
                      </p>
                      <p className="text-[10.5px] text-zinc-400">Links</p>
                    </div>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleCopySql(activeTable)}
                className="mt-4 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0015ff] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#0004ff]"
              >
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                Copy {activeTable.name} SQL
              </button>
            </aside>
          )}
        </div>
      </div>
    </AdminShell>
  );
}
