"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Clock,
  Download,
  Eye,
  EyeOff,
  MapPin,
  Navigation,
  Plus,
  Route,
  Save,
  Search,
  Sparkles,
  Users,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { AttendanceForecastSection } from "@/components/admin/attendance/AttendanceForecastSection";
import {
  AttendanceSegmentsCard,
  type StatusFilter,
} from "@/components/admin/attendance/AttendanceSegmentsCard";
import {
  AttendanceTrendCard,
  type WalkSessionPoint,
} from "@/components/admin/attendance/AttendanceTrendCard";
import { AdminModal } from "@/components/admin/shared/AdminModal";
import { CustomSelect } from "@/components/admin/shared/CustomSelect";
import { RoundCheckbox } from "@/components/admin/shared/RoundCheckbox";
import type {
  EventRegistrationRecord,
  EventStatus,
  WalkEventDetail,
  WalkVisibility,
} from "@/lib/events-demo-data";

type DetailTab = "general" | "registrations" | "analytics" | "settings";

const TABS: { id: DetailTab; label: string }[] = [
  { id: "general", label: "General" },
  { id: "registrations", label: "Registrations" },
  { id: "analytics", label: "Analytics" },
  { id: "settings", label: "Settings" },
];

export function EventDetailClient({
  initialEvent,
}: {
  initialEvent: WalkEventDetail;
}) {
  const [event, setEvent] = useState<WalkEventDetail>(initialEvent);
  const [activeTab, setActiveTab] = useState<DetailTab>("general");
  const [toast, setToast] = useState<string | null>(null);

  // Registrations tab state
  const [regSearch, setRegSearch] = useState("");
  const [selectedRegIds, setSelectedRegIds] = useState<string[]>([]);
  const [regModalOpen, setRegModalOpen] = useState(false);
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPhone, setRegPhone] = useState("");
  const [regTier, setRegTier] =
    useState<EventRegistrationRecord["passTier"]>("Walker Pass");
  const [regCount, setRegCount] = useState(1);
  const [regNotes, setRegNotes] = useState("");

  // Analytics tab state
  const [selectedSessionId, setSelectedSessionId] = useState("es-4");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [groupFilter, setGroupFilter] = useState("all");

  // Settings form state
  const [draft, setDraft] = useState<WalkEventDetail>(initialEvent);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  // Normalized SVG polyline for From -> To coveredCoordinates
  const routeSvgPoints = useMemo(() => {
    const coords = event.coveredCoordinates;
    if (coords.length === 0) return [];
    const lngs = coords.map((c) => c[0]);
    const lats = coords.map((c) => c[1]);
    const minLng = Math.min(...lngs);
    const maxLng = Math.max(...lngs);
    const minLat = Math.min(...lats);
    const maxLat = Math.max(...lats);
    const spanLng = Math.max(0.0005, maxLng - minLng);
    const spanLat = Math.max(0.0005, maxLat - minLat);

    return coords.map(([lng, lat]) => {
      const x = Number((28 + ((lng - minLng) / spanLng) * 264).toFixed(1));
      const y = Number((128 - ((lat - minLat) / spanLat) * 96).toFixed(1));
      return { x, y, lng, lat };
    });
  }, [event.coveredCoordinates]);

  const filteredRegs = useMemo(() => {
    const q = regSearch.trim().toLowerCase();
    if (!q) return event.registrations;
    return event.registrations.filter((r) =>
      `${r.fullName} ${r.email} ${r.passTier} ${r.phone} ${r.notes}`
        .toLowerCase()
        .includes(q)
    );
  }, [event.registrations, regSearch]);

  const eventSessions: WalkSessionPoint[] = useMemo(
    () => [
      {
        id: "es-1",
        title: `${event.title} · Prep`,
        dateShort: "Wk 1",
        attended: Math.max(12, Math.round(event.registered * 0.62)),
        total: event.capacity,
        pct: 62,
      },
      {
        id: "es-2",
        title: `${event.title} · Cohort`,
        dateShort: "Wk 2",
        attended: Math.max(18, Math.round(event.registered * 0.74)),
        total: event.capacity,
        pct: 74,
      },
      {
        id: "es-3",
        title: `${event.title} · Dry Run`,
        dateShort: "Wk 3",
        attended: Math.max(20, Math.round(event.registered * 0.85)),
        total: event.capacity,
        pct: 85,
      },
      {
        id: "es-4",
        title: event.title,
        dateShort: "Live",
        attended: event.registered,
        total: event.capacity,
        pct: Math.min(
          100,
          Math.round((event.registered / Math.max(1, event.capacity)) * 100)
        ),
      },
    ],
    [event.title, event.registered, event.capacity]
  );

  const handleAddRegistration = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName.trim() || !regEmail.trim().includes("@")) {
      showToast("Please enter a valid full name and email");
      return;
    }
    const created: EventRegistrationRecord = {
      id: `reg-${Date.now()}`,
      fullName: regName.trim(),
      email: regEmail.trim().toLowerCase(),
      phone: regPhone.trim() || "—",
      passTier: regTier,
      attenderCount: Math.min(25, Math.max(1, regCount)),
      notes: regNotes.trim(),
      status: "Confirmed",
      registeredAt: "Just now",
    };
    setEvent((prev) => ({
      ...prev,
      registrations: [created, ...prev.registrations],
      registered: prev.registered + created.attenderCount,
      spotsLeft: Math.max(0, prev.spotsLeft - created.attenderCount),
    }));
    setRegModalOpen(false);
    setRegName("");
    setRegEmail("");
    setRegPhone("");
    setRegCount(1);
    setRegNotes("");
    showToast(`Added registration for ${created.fullName}`);
  };

  const handleExportRegistrations = () => {
    const header = "Full Name,Email,Phone,Pass Tier,Attender Count,Status,Notes";
    const rows = filteredRegs.map(
      (r) =>
        `"${r.fullName}","${r.email}","${r.phone}","${r.passTier}",${r.attenderCount},"${r.status}","${r.notes}"`
    );
    const blob = new Blob([[header, ...rows].join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${event.id}-registrations.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`Exported ${filteredRegs.length} registration(s)`);
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setEvent({
      ...draft,
      spotsLeft: Math.max(0, draft.capacity - draft.registered),
    });
    showToast(`Saved changes to "${draft.title}"`);
  };

  return (
    <AdminShell
      title={event.title}
      subtitle={`${event.church} · ${event.city} · ${event.dateLabel}`}
      titleActions={
        <div className="flex items-center gap-2">
          <Link
            href="/admin/events"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#121217] px-3.5 py-2 text-xs font-medium text-zinc-200 transition hover:bg-[#1e1e26] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All Events
          </Link>
          <button
            type="button"
            onClick={() => setRegModalOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#1e1e26] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#2a2a36]"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            Add Registration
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
              {tab.id === "registrations" && (
                <span className="ml-2 rounded-md bg-white/10 px-1.5 py-0.5 text-[10px] tabular-nums">
                  {event.registrations.length}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* ==================================================================== */}
      {/* TAB 1: GENERAL                                                       */}
      {/* ==================================================================== */}
      {activeTab === "general" && (
        <div className="space-y-6">
          {/* Hero Header + 3-Column Quick Stats */}
          <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <article className="flex flex-col justify-between rounded-[24px] bg-[#08080b] p-6 lg:col-span-7">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-[20px] bg-[#14141a]">
                  <Image
                    src={event.imageSrc}
                    alt={event.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-400">
                      {event.status}
                    </span>
                    <span className="rounded-lg bg-[#14141a] px-2 py-0.5 text-[11px] font-medium text-zinc-400">
                      Day {event.day} · CTA: &ldquo;{event.buttonText}&rdquo;
                    </span>
                  </div>
                  <h2 className="mt-2 text-xl font-semibold tracking-tight text-white">
                    {event.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                    {event.subtitle}
                  </p>
                </div>
              </div>

              {/* Quick Stats 3-Column Metrics */}
              <div className="mt-6 grid grid-cols-3 gap-3">
                <div className="rounded-2xl bg-[#101015] p-4">
                  <p className="text-[11px] text-zinc-500">Spots Left</p>
                  <p className="mt-1 text-2xl font-semibold text-white tabular-nums">
                    {event.spotsLeft}
                  </p>
                </div>
                <div className="rounded-2xl bg-[#101015] p-4">
                  <p className="text-[11px] text-zinc-500">Attending</p>
                  <p className="mt-1 text-2xl font-semibold text-emerald-400 tabular-nums">
                    {event.attendingDisplay}
                  </p>
                </div>
                <div className="rounded-2xl bg-[#101015] p-4">
                  <p className="text-[11px] text-zinc-500">Duration</p>
                  <p className="mt-1 text-2xl font-semibold text-white tabular-nums">
                    {event.duration}
                  </p>
                </div>
              </div>
            </article>

            {/* Date, Time & Host Card */}
            <article className="flex flex-col justify-between rounded-[24px] bg-[#08080b] p-6 lg:col-span-5">
              <div>
                <h3 className="text-sm font-semibold text-white">
                  Schedule &amp; Host
                </h3>
                <div className="mt-4 space-y-3">
                  <div className="flex items-center gap-3 rounded-2xl bg-[#101015] p-3.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#181822] text-zinc-300">
                      <CalendarDays className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-white">
                        {event.dateLabel}
                      </p>
                      <p className="mt-0.5 flex items-center gap-1 text-[11px] text-zinc-400">
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        {event.timeRange}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between rounded-2xl bg-[#101015] p-3.5">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-indigo-400 to-sky-500 text-xs font-semibold text-white">
                        {event.hostName
                          .split(" ")
                          .map((p) => p[0])
                          .join("")}
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-white">
                          {event.hostName}
                        </p>
                        <p className="text-[11px] text-zinc-500">
                          Hosted By · {event.hostRole}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between rounded-2xl bg-[#101015] px-4 py-3">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    {["HG", "OG", "AP", "SV"].map((ini) => (
                      <span
                        key={ini}
                        className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1e1e26] text-[9px] font-semibold text-zinc-200 ring-2 ring-[#101015]"
                      >
                        {ini}
                      </span>
                    ))}
                  </div>
                  <span className="text-[11px] text-zinc-400">
                    People Going ({event.registered})
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab("registrations")}
                  className="text-[11px] font-semibold text-zinc-200 hover:text-white"
                >
                  View list &rarr;
                </button>
              </div>
            </article>
          </section>

          {/* Geolocation & From -> To Route Section */}
          <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <article className="rounded-[24px] bg-[#08080b] p-6 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="flex items-center gap-2 text-sm font-semibold text-white">
                    <Route className="h-4 w-4 text-sky-400" aria-hidden="true" />
                    Geolocation &amp; From &rarr; To Coverage Route
                  </h3>
                  <p className="mt-0.5 text-[11px] text-zinc-500">
                    {event.shortLocation} · {event.fullAddress}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#14141a] px-3 py-1 text-[11px] font-medium text-zinc-300">
                  {event.visibility === "community" ? (
                    <Eye className="h-3 w-3 text-emerald-400" />
                  ) : (
                    <EyeOff className="h-3 w-3 text-amber-400" />
                  )}
                  {event.visibility === "community" ? "Community" : "Private"}
                </span>
              </div>

              {/* Interactive Route Preview SVG */}
              <div className="mt-5 rounded-2xl bg-[#101015] p-4">
                <svg
                  viewBox="0 0 320 156"
                  className="h-44 w-full overflow-visible"
                >
                  {/* Subtle grid */}
                  {[36, 76, 116].map((y) => (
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
                  {routeSvgPoints.length > 1 && (
                    <polyline
                      fill="none"
                      stroke="#38bdf8"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      points={routeSvgPoints.map((p) => `${p.x},${p.y}`).join(" ")}
                    />
                  )}
                  {routeSvgPoints.map((pt, idx) => {
                    const isStart = idx === 0;
                    const isEnd = idx === routeSvgPoints.length - 1;
                    return (
                      <g key={idx}>
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r={isStart || isEnd ? 6 : 3.5}
                          fill={
                            isStart
                              ? "#10b981"
                              : isEnd
                                ? "#6366f1"
                                : "#38bdf8"
                          }
                        />
                        {isStart && (
                          <text
                            x={pt.x}
                            y={pt.y - 10}
                            fill="#a1a1aa"
                            fontSize="9"
                            textAnchor="middle"
                          >
                            Start
                          </text>
                        )}
                        {isEnd && idx > 0 && (
                          <text
                            x={pt.x}
                            y={pt.y - 10}
                            fill="#a1a1aa"
                            fontSize="9"
                            textAnchor="middle"
                          >
                            End
                          </text>
                        )}
                      </g>
                    );
                  })}
                </svg>

                <div className="mt-3 grid grid-cols-2 gap-3 text-[11px] sm:grid-cols-4">
                  <div className="rounded-xl bg-[#16161d] p-2.5">
                    <p className="text-zinc-500">Center Lat/Lng</p>
                    <p className="mt-0.5 font-mono text-zinc-200 tabular-nums">
                      {event.centerLat.toFixed(4)}, {event.centerLng.toFixed(4)}
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#16161d] p-2.5">
                    <p className="text-zinc-500">Route Distance</p>
                    <p className="mt-0.5 font-semibold text-white tabular-nums">
                      {event.coveredDistanceKm.toFixed(2)} km
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#16161d] p-2.5">
                    <p className="text-zinc-500">Total Coverage</p>
                    <p className="mt-0.5 font-semibold text-emerald-400 tabular-nums">
                      {event.totalCoverageKm.toFixed(1)} km
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#16161d] p-2.5">
                    <p className="text-zinc-500">Waypoints</p>
                    <p className="mt-0.5 font-semibold text-white tabular-nums">
                      {event.coveredCoordinates.length} points
                    </p>
                  </div>
                </div>
              </div>
            </article>

            {/* About, Pinned Prayer Notes & Moments */}
            <article className="flex flex-col justify-between rounded-[24px] bg-[#08080b] p-6 lg:col-span-5">
              <div>
                <h3 className="text-sm font-semibold text-white">
                  About The Event
                </h3>
                <div className="mt-3 space-y-2.5 text-xs leading-relaxed text-zinc-400">
                  {event.aboutParagraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>

                {event.prayerNotes.length > 0 && (
                  <div className="mt-5">
                    <h4 className="text-xs font-semibold text-zinc-200">
                      Pinned Prayer Notes ({event.prayerNotes.length})
                    </h4>
                    <div className="mt-2.5 space-y-2">
                      {event.prayerNotes.map((pn) => (
                        <div
                          key={pn.id}
                          className="rounded-xl bg-[#101015] p-3 text-[11px]"
                        >
                          <div className="flex items-center justify-between text-zinc-500">
                            <span className="font-semibold text-zinc-200">
                              {pn.author}
                            </span>
                            <span className="font-mono">{pn.coordLabel}</span>
                          </div>
                          <p className="mt-1 text-zinc-400">{pn.note}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-5">
                <p className="text-xs font-semibold text-zinc-200">
                  Event Moments
                </p>
                <div className="mt-2.5 flex gap-2.5 overflow-x-auto">
                  {event.moments.map((src, i) => (
                    <div
                      key={i}
                      className="relative h-16 w-24 shrink-0 overflow-hidden rounded-xl bg-[#14141a]"
                    >
                      <Image
                        src={src}
                        alt={`${event.title} moment ${i + 1}`}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </article>
          </section>
        </div>
      )}

      {/* ==================================================================== */}
      {/* TAB 2: REGISTRATIONS                                                 */}
      {/* ==================================================================== */}
      {activeTab === "registrations" && (
        <section className="rounded-[24px] bg-[#08080b] p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
            <div className="relative min-w-[240px] flex-1 sm:max-w-xs">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500"
                aria-hidden="true"
              />
              <input
                type="text"
                value={regSearch}
                onChange={(e) => setRegSearch(e.target.value)}
                placeholder="Search registrations..."
                className="w-full rounded-xl bg-[#121217] py-2 pl-9 pr-3 text-xs text-white placeholder:text-zinc-500 focus:bg-[#16161d] focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleExportRegistrations}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#121217] px-3.5 py-2 text-xs font-medium text-zinc-200 transition hover:bg-[#1e1e26] hover:text-white"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Export CSV
              </button>
              <button
                type="button"
                onClick={() => setRegModalOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#1e1e26] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#2a2a36]"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                New Registration
              </button>
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl bg-[#0c0c10]">
            <table className="w-full min-w-[780px] border-collapse text-left text-xs">
              <thead>
                <tr className="bg-[#111116] text-[11px] font-semibold text-zinc-400">
                  <th className="w-10 px-4 py-3">
                    <RoundCheckbox
                      checked={
                        filteredRegs.length > 0 &&
                        filteredRegs.every((r) => selectedRegIds.includes(r.id))
                      }
                      onChange={() => {
                        if (
                          filteredRegs.every((r) =>
                            selectedRegIds.includes(r.id)
                          )
                        ) {
                          setSelectedRegIds([]);
                        } else {
                          setSelectedRegIds(filteredRegs.map((r) => r.id));
                        }
                      }}
                      ariaLabel="Select all registrations"
                    />
                  </th>
                  <th className="px-4 py-3">Full Name &amp; Email</th>
                  <th className="px-4 py-3">Phone</th>
                  <th className="px-4 py-3">Pass Tier</th>
                  <th className="px-4 py-3 text-right">Attender Count</th>
                  <th className="px-4 py-3">Notes</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredRegs.length === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-4 py-12 text-center text-xs text-zinc-500"
                    >
                      No registrations recorded for this event yet.
                    </td>
                  </tr>
                ) : (
                  filteredRegs.map((reg) => {
                    const checked = selectedRegIds.includes(reg.id);
                    return (
                      <tr
                        key={reg.id}
                        className={`transition ${
                          checked ? "bg-[#181822]" : "hover:bg-[#121218]"
                        }`}
                      >
                        <td className="px-4 py-3.5">
                          <RoundCheckbox
                            checked={checked}
                            onChange={() =>
                              setSelectedRegIds((prev) =>
                                prev.includes(reg.id)
                                  ? prev.filter((x) => x !== reg.id)
                                  : [...prev, reg.id]
                              )
                            }
                            ariaLabel={`Select ${reg.fullName}`}
                          />
                        </td>
                        <td className="px-4 py-3.5">
                          <p className="font-semibold text-white">
                            {reg.fullName}
                          </p>
                          <p className="text-[11px] text-zinc-500">
                            {reg.email}
                          </p>
                        </td>
                        <td className="px-4 py-3.5 text-zinc-300 tabular-nums">
                          {reg.phone}
                        </td>
                        <td className="px-4 py-3.5">
                          <span className="rounded-lg bg-[#16161e] px-2.5 py-1 text-[11px] font-medium text-zinc-200">
                            {reg.passTier}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 text-right font-semibold text-white tabular-nums">
                          {reg.attenderCount}
                        </td>
                        <td className="max-w-xs truncate px-4 py-3.5 text-zinc-400">
                          {reg.notes || "—"}
                        </td>
                        <td className="px-4 py-3.5">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                              reg.status === "Checked In"
                                ? "bg-emerald-500/10 text-emerald-400"
                                : reg.status === "Confirmed"
                                  ? "bg-sky-500/10 text-sky-400"
                                  : "bg-amber-500/10 text-amber-400"
                            }`}
                          >
                            {reg.status}
                          </span>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* ==================================================================== */}
      {/* TAB 3: ANALYTICS (Reusing Prebuilt Admin Panel Components)           */}
      {/* ==================================================================== */}
      {activeTab === "analytics" && (
        <div className="space-y-6">
          <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <AttendanceTrendCard
              sessions={eventSessions}
              selectedSessionId={selectedSessionId}
              onSelectSession={setSelectedSessionId}
            />
            <AttendanceSegmentsCard
              totalWalkers={event.capacity}
              attendedCount={event.registered}
              counts={{
                present: event.registered,
                late: 4,
                excused: 6,
                absent: Math.max(0, event.capacity - event.registered),
              }}
              groupBreakdown={[
                {
                  group: event.church,
                  attended: event.registered,
                  total: event.capacity,
                  pct: Math.min(
                    100,
                    Math.round((event.registered / Math.max(1, event.capacity)) * 100)
                  ),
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

          <AttendanceForecastSection />
        </div>
      )}

      {/* ==================================================================== */}
      {/* TAB 4: SETTINGS                                                      */}
      {/* ==================================================================== */}
      {activeTab === "settings" && (
        <form
          onSubmit={handleSaveSettings}
          className="space-y-5 rounded-[24px] bg-[#08080b] p-6"
        >
          <div>
            <h2 className="text-base font-semibold text-white">
              Event &amp; Route Settings
            </h2>
            <p className="mt-0.5 text-xs text-zinc-500">
              Edit core event fields, schedule, geolocation anchor, and route visibility.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-zinc-300">
                Event Title
              </label>
              <input
                type="text"
                value={draft.title}
                onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                className="mt-1.5 w-full rounded-xl bg-[#121217] px-3.5 py-2.5 text-xs text-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-300">
                CTA Button Text
              </label>
              <input
                type="text"
                value={draft.buttonText}
                onChange={(e) =>
                  setDraft({ ...draft, buttonText: e.target.value })
                }
                className="mt-1.5 w-full rounded-xl bg-[#121217] px-3.5 py-2.5 text-xs text-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-300">
              Subtitle / Summary
            </label>
            <input
              type="text"
              value={draft.subtitle}
              onChange={(e) => setDraft({ ...draft, subtitle: e.target.value })}
              className="mt-1.5 w-full rounded-xl bg-[#121217] px-3.5 py-2.5 text-xs text-white focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-medium text-zinc-300">
                Short Location
              </label>
              <input
                type="text"
                value={draft.shortLocation}
                onChange={(e) =>
                  setDraft({ ...draft, shortLocation: e.target.value })
                }
                className="mt-1.5 w-full rounded-xl bg-[#121217] px-3.5 py-2.5 text-xs text-white focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-300">
                Center Latitude
              </label>
              <input
                type="number"
                step="0.0001"
                value={draft.centerLat}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    centerLat: Number.parseFloat(e.target.value) || 0,
                  })
                }
                className="mt-1.5 w-full rounded-xl bg-[#121217] px-3.5 py-2.5 text-xs text-white focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-300">
                Center Longitude
              </label>
              <input
                type="number"
                step="0.0001"
                value={draft.centerLng}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    centerLng: Number.parseFloat(e.target.value) || 0,
                  })
                }
                className="mt-1.5 w-full rounded-xl bg-[#121217] px-3.5 py-2.5 text-xs text-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-300">
              Full Address
            </label>
            <input
              type="text"
              value={draft.fullAddress}
              onChange={(e) =>
                setDraft({ ...draft, fullAddress: e.target.value })
              }
              className="mt-1.5 w-full rounded-xl bg-[#121217] px-3.5 py-2.5 text-xs text-white focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-medium text-zinc-300">
                Capacity
              </label>
              <input
                type="number"
                min={10}
                value={draft.capacity}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    capacity: Number.parseInt(e.target.value, 10) || 100,
                  })
                }
                className="mt-1.5 w-full rounded-xl bg-[#121217] px-3.5 py-2.5 text-xs text-white focus:outline-none"
              />
            </div>
            <div>
              <span className="block text-xs font-medium text-zinc-300">
                Visibility
              </span>
              <CustomSelect
                ariaLabel="Event visibility"
                value={draft.visibility}
                onChange={(val) =>
                  setDraft({ ...draft, visibility: val as WalkVisibility })
                }
                className="mt-1.5"
                options={[
                  { value: "community", label: "Community" },
                  { value: "private", label: "Private" },
                ]}
              />
            </div>
            <div>
              <span className="block text-xs font-medium text-zinc-300">
                Event Status
              </span>
              <CustomSelect
                ariaLabel="Event status"
                value={draft.status}
                onChange={(val) =>
                  setDraft({ ...draft, status: val as EventStatus })
                }
                className="mt-1.5"
                options={[
                  { value: "Published", label: "Published" },
                  { value: "Pilot", label: "Pilot" },
                  { value: "Draft", label: "Draft" },
                  { value: "Completed", label: "Completed" },
                ]}
              />
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#1e1e26] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#2a2a36]"
            >
              <Save className="h-3.5 w-3.5" aria-hidden="true" />
              Save Settings
            </button>
          </div>
        </form>
      )}

      {/* Add Registration Modal (matches event_registration_sheet.dart fields) */}
      <AdminModal
        open={regModalOpen}
        onClose={() => setRegModalOpen(false)}
        title="Add Event Registration"
        subtitle={`Register a walker or group for ${event.title}.`}
      >
        <form onSubmit={handleAddRegistration} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-zinc-300">
                Full Name
              </label>
              <input
                type="text"
                value={regName}
                onChange={(e) => setRegName(e.target.value)}
                placeholder="e.g. Hannah George"
                className="mt-1.5 w-full rounded-xl bg-[#121217] px-3.5 py-2.5 text-xs text-white focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-300">
                Email Address
              </label>
              <input
                type="email"
                value={regEmail}
                onChange={(e) => setRegEmail(e.target.value)}
                placeholder="walker@church.org"
                className="mt-1.5 w-full rounded-xl bg-[#121217] px-3.5 py-2.5 text-xs text-white focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-medium text-zinc-300">
                Phone
              </label>
              <input
                type="tel"
                value={regPhone}
                onChange={(e) => setRegPhone(e.target.value)}
                placeholder="+44 7700 900112"
                className="mt-1.5 w-full rounded-xl bg-[#121217] px-3.5 py-2.5 text-xs text-white focus:outline-none"
              />
            </div>
            <div>
              <span className="block text-xs font-medium text-zinc-300">
                Pass Tier
              </span>
              <CustomSelect
                ariaLabel="Pass tier"
                value={regTier}
                onChange={(val) =>
                  setRegTier(val as EventRegistrationRecord["passTier"])
                }
                className="mt-1.5"
                options={[
                  { value: "Walker Pass", label: "Walker Pass" },
                  { value: "Steward Pass", label: "Steward Pass" },
                  { value: "Group Lead", label: "Group Lead" },
                ]}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-300">
                Attender Count (1–25)
              </label>
              <input
                type="number"
                min={1}
                max={25}
                value={regCount}
                onChange={(e) =>
                  setRegCount(
                    Math.min(25, Math.max(1, Number.parseInt(e.target.value, 10) || 1))
                  )
                }
                className="mt-1.5 w-full rounded-xl bg-[#121217] px-3.5 py-2.5 text-xs text-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-300">
              Notes
            </label>
            <textarea
              rows={3}
              value={regNotes}
              onChange={(e) => setRegNotes(e.target.value)}
              placeholder="Optional prayer or group notes..."
              className="mt-1.5 w-full resize-none rounded-xl bg-[#121217] px-3.5 py-2.5 text-xs text-white focus:outline-none"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setRegModalOpen(false)}
              className="rounded-xl bg-[#141419] px-4 py-2 text-xs font-medium text-zinc-400 transition hover:bg-[#1e1e26] hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#1e1e26] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#2a2a36]"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              Confirm Registration
            </button>
          </div>
        </form>
      </AdminModal>
    </AdminShell>
  );
}
