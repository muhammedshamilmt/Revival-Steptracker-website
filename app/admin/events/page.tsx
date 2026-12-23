"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CalendarDays,
  CheckCircle2,
  Clock,
  Download,
  LayoutGrid,
  MapPin,
  Pencil,
  Plus,
  Search,
  Sparkles,
  Table2,
  Users,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { AdminModal } from "@/components/admin/shared/AdminModal";
import { CustomSelect } from "@/components/admin/shared/CustomSelect";

type EventStatus = "Published" | "Pilot" | "Draft" | "Completed";

interface WalkEventRecord {
  id: string;
  title: string;
  church: string;
  city: string;
  dateLabel: string;
  timeLabel: string;
  routeSummary: string;
  registered: number;
  capacity: number;
  distanceKm: string;
  imageSrc: string;
  status: EventStatus;
  accentGradient: string;
}

const INITIAL_EVENTS: WalkEventRecord[] = [
  {
    id: "evt-1",
    title: "East London Dawn Walk",
    church: "Grace City Church",
    city: "London, UK",
    dateLabel: "Sat, Dec 27, 2026",
    timeLabel: "06:30 AM GMT",
    routeSummary: "Stratford Station -> Hackney Wick -> Victoria Park",
    registered: 142,
    capacity: 180,
    distanceKm: "5.4 km",
    imageSrc: "/images/pill-streak-1.jpg",
    status: "Published",
    accentGradient: "from-sky-500/20 to-indigo-500/10",
  },
  {
    id: "evt-2",
    title: "Kochi Harbor Evening Walk",
    church: "New Hope Fellowship",
    city: "Kochi, IN",
    dateLabel: "Sun, Dec 28, 2026",
    timeLabel: "05:45 PM IST",
    routeSummary: "Marine Drive -> Broadway -> Fort Kochi Jetty",
    registered: 138,
    capacity: 160,
    distanceKm: "4.8 km",
    imageSrc: "/images/pill-streak-2.jpg",
    status: "Pilot",
    accentGradient: "from-emerald-500/20 to-teal-500/10",
  },
  {
    id: "evt-3",
    title: "Austin Unity Mile",
    church: "Hill Country Chapel",
    city: "Austin, US",
    dateLabel: "Tue, Dec 30, 2026",
    timeLabel: "07:00 AM CST",
    routeSummary: "Congress Ave -> Lady Bird Lake Trail -> Zilker",
    registered: 118,
    capacity: 120,
    distanceKm: "3.2 km",
    imageSrc: "/images/features/map.png",
    status: "Published",
    accentGradient: "from-amber-500/20 to-orange-500/10",
  },
  {
    id: "evt-4",
    title: "Berlin New Year Prayer Watch",
    church: "Mitte Prayer Network",
    city: "Berlin, DE",
    dateLabel: "Thu, Jan 01, 2027",
    timeLabel: "08:00 AM CET",
    routeSummary: "Alexanderplatz -> Unter den Linden -> Tiergarten",
    registered: 64,
    capacity: 100,
    distanceKm: "4.1 km",
    imageSrc: "/images/herobg.png",
    status: "Pilot",
    accentGradient: "from-purple-500/20 to-indigo-500/10",
  },
  {
    id: "evt-5",
    title: "Manchester Campus Outreach Walk",
    church: "Grace City Church",
    city: "Manchester, UK",
    dateLabel: "Sat, Jan 10, 2027",
    timeLabel: "09:00 AM GMT",
    routeSummary: "Oxford Road -> St Peter's Square -> Piccadilly",
    registered: 24,
    capacity: 90,
    distanceKm: "3.8 km",
    imageSrc: "/images/features/share.png",
    status: "Draft",
    accentGradient: "from-zinc-500/20 to-zinc-600/10",
  },
  {
    id: "evt-6",
    title: "Advent Street Prayer Walk",
    church: "New Hope Fellowship",
    city: "Kochi, IN",
    dateLabel: "Sun, Dec 22, 2026",
    timeLabel: "06:00 PM IST",
    routeSummary: "Ernakulam South -> MG Road -> Subhash Park",
    registered: 126,
    capacity: 140,
    distanceKm: "4.5 km",
    imageSrc: "/images/features/qoute.png",
    status: "Completed",
    accentGradient: "from-emerald-500/15 to-sky-500/10",
  },
];

const CHURCH_OPTIONS = [
  { value: "all", label: "All Church Groups" },
  { value: "Grace City Church", label: "Grace City Church" },
  { value: "New Hope Fellowship", label: "New Hope Fellowship" },
  { value: "Hill Country Chapel", label: "Hill Country Chapel" },
  { value: "Mitte Prayer Network", label: "Mitte Prayer Network" },
];

const STATUS_OPTIONS = [
  { value: "all", label: "All Statuses" },
  { value: "Published", label: "Published" },
  { value: "Pilot", label: "Pilot" },
  { value: "Draft", label: "Draft" },
  { value: "Completed", label: "Completed" },
];

const STATUS_STYLE: Record<EventStatus, { pill: string; dot: string }> = {
  Published: {
    pill: "bg-emerald-500/10 text-emerald-400",
    dot: "bg-emerald-400",
  },
  Pilot: {
    pill: "bg-sky-500/10 text-sky-400",
    dot: "bg-sky-400",
  },
  Draft: {
    pill: "bg-amber-500/10 text-amber-400",
    dot: "bg-amber-400",
  },
  Completed: {
    pill: "bg-[#181822] text-zinc-300",
    dot: "bg-zinc-400",
  },
};

export default function AdminEventsPage() {
  const [events, setEvents] = useState<WalkEventRecord[]>(INITIAL_EVENTS);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [churchFilter, setChurchFilter] = useState("all");
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");
  const [toast, setToast] = useState<string | null>(null);

  // Create / Edit Modal
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<WalkEventRecord | null>(null);
  const [titleInput, setTitleInput] = useState("");
  const [churchInput, setChurchInput] = useState("Grace City Church");
  const [cityInput, setCityInput] = useState("London, UK");
  const [dateInput, setDateInput] = useState("Sat, Jan 17, 2027");
  const [timeInput, setTimeInput] = useState("07:00 AM GMT");
  const [routeInput, setRouteInput] = useState("");
  const [capacityInput, setCapacityInput] = useState("120");
  const [distanceInput, setDistanceInput] = useState("4.5 km");
  const [statusInput, setStatusInput] = useState<EventStatus>("Published");

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  const filteredEvents = useMemo(() => {
    const q = search.trim().toLowerCase();
    return events.filter((evt) => {
      if (statusFilter !== "all" && evt.status !== statusFilter) return false;
      if (churchFilter !== "all" && evt.church !== churchFilter) return false;
      if (q) {
        const hay =
          `${evt.title} ${evt.church} ${evt.city} ${evt.routeSummary}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [events, search, statusFilter, churchFilter]);

  const stats = useMemo(() => {
    const liveCount = events.filter(
      (e) => e.status === "Published" || e.status === "Pilot"
    ).length;
    const totalRegistered = events.reduce((acc, e) => acc + e.registered, 0);
    const totalCapacity = events.reduce((acc, e) => acc + e.capacity, 0);
    const fillPct =
      totalCapacity > 0
        ? Math.round((totalRegistered / totalCapacity) * 100)
        : 0;
    return {
      total: events.length,
      liveCount,
      totalRegistered,
      fillPct,
    };
  }, [events]);

  const openCreateModal = () => {
    setEditing(null);
    setTitleInput("");
    setChurchInput("Grace City Church");
    setCityInput("London, UK");
    setDateInput("Sat, Jan 17, 2027");
    setTimeInput("07:00 AM GMT");
    setRouteInput("");
    setCapacityInput("120");
    setDistanceInput("4.5 km");
    setStatusInput("Published");
    setModalOpen(true);
  };

  const openEditModal = (evt: WalkEventRecord) => {
    setEditing(evt);
    setTitleInput(evt.title);
    setChurchInput(evt.church);
    setCityInput(evt.city);
    setDateInput(evt.dateLabel);
    setTimeInput(evt.timeLabel);
    setRouteInput(evt.routeSummary);
    setCapacityInput(String(evt.capacity));
    setDistanceInput(evt.distanceKm);
    setStatusInput(evt.status);
    setModalOpen(true);
  };

  const handleSaveEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!titleInput.trim() || !cityInput.trim()) {
      showToast("Please enter an event title and city");
      return;
    }
    const parsedCap = Math.max(10, Number.parseInt(capacityInput, 10) || 100);

    if (editing) {
      setEvents((prev) =>
        prev.map((row) =>
          row.id === editing.id
            ? {
              ...row,
              title: titleInput.trim(),
              church: churchInput,
              city: cityInput.trim(),
              dateLabel: dateInput.trim() || row.dateLabel,
              timeLabel: timeInput.trim() || row.timeLabel,
              routeSummary: routeInput.trim() || row.routeSummary,
              capacity: parsedCap,
              distanceKm: distanceInput.trim() || row.distanceKm,
              status: statusInput,
            }
            : row
        )
      );
      showToast(`Updated "${titleInput.trim()}"`);
    } else {
      const created: WalkEventRecord = {
        id: `evt-${Date.now()}`,
        title: titleInput.trim(),
        church: churchInput,
        city: cityInput.trim(),
        dateLabel: dateInput.trim() || "Sat, Jan 17, 2027",
        timeLabel: timeInput.trim() || "07:00 AM GMT",
        routeSummary:
          routeInput.trim() || "City Center -> Main Street -> Prayer Park",
        registered: 0,
        capacity: parsedCap,
        distanceKm: distanceInput.trim() || "4.5 km",
        imageSrc: "/images/pill-streak-1.jpg",
        status: statusInput,
        accentGradient: "from-indigo-500/20 to-sky-500/10",
      };
      setEvents((prev) => [created, ...prev]);
      showToast(`Created "${created.title}"`);
    }
    setModalOpen(false);
  };

  const handlePublishToggle = (evt: WalkEventRecord) => {
    const nextStatus: EventStatus =
      evt.status === "Draft" ? "Published" : evt.status === "Published" ? "Draft" : evt.status;
    if (nextStatus === evt.status) return;
    setEvents((prev) =>
      prev.map((row) =>
        row.id === evt.id ? { ...row, status: nextStatus } : row
      )
    );
    showToast(`"${evt.title}" marked ${nextStatus}`);
  };

  const handleExportCsv = () => {
    const header =
      "Title,Church,City,Date,Time,Route,Registered,Capacity,Distance,Status";
    const rows = filteredEvents.map(
      (e) =>
        `"${e.title}","${e.church}","${e.city}","${e.dateLabel}","${e.timeLabel}","${e.routeSummary}",${e.registered},${e.capacity},"${e.distanceKm}","${e.status}"`
    );
    const blob = new Blob([[header, ...rows].join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "revivalstep-events.csv";
    a.click();
    URL.revokeObjectURL(url);
    showToast(`Exported ${filteredEvents.length} walk event(s)`);
  };

  return (
    <AdminShell
      title="Events"
      subtitle="Schedule city prayer walks, manage church pilot capacities, and track route check-ins"
      titleActions={
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#121217] px-3.5 py-2 text-xs font-medium text-zinc-200 transition hover:bg-[#1e1e26] hover:text-white"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Export CSV
          </button>
          <button
            type="button"
            onClick={openCreateModal}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#1e1e26] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#2a2a36]"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            Create Event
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

      {/* Top KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-[20px] bg-[#08080b] p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-zinc-400">
              Total Events
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#14141a] text-zinc-300">
              <CalendarDays className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
          <p className="mt-3 text-2xl font-semibold tracking-tight text-white tabular-nums">
            {stats.total}
          </p>
          <p className="mt-1 text-[11px] text-zinc-500">
            Scheduled across Pilot 1
          </p>
        </div>

        <div className="rounded-[20px] bg-[#08080b] p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-zinc-400">
              Live &amp; Pilot Walks
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#14141a] text-emerald-400">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
          <p className="mt-3 text-2xl font-semibold tracking-tight text-white tabular-nums">
            {stats.liveCount}
          </p>
          <p className="mt-1 text-[11px] text-zinc-500">
            Open for walker registration
          </p>
        </div>

        <div className="rounded-[20px] bg-[#08080b] p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-zinc-400">
              Registered Walkers
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#14141a] text-sky-400">
              <Users className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
          <p className="mt-3 text-2xl font-semibold tracking-tight text-white tabular-nums">
            {stats.totalRegistered}
          </p>
          <p className="mt-1 text-[11px] text-zinc-500">
            Confirmed across all routes
          </p>
        </div>

        <div className="rounded-[20px] bg-[#08080b] p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-zinc-400">
              Avg. Capacity Fill
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#14141a] text-indigo-400">
              <MapPin className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
          <p className="mt-3 text-2xl font-semibold tracking-tight text-white tabular-nums">
            {stats.fillPct}%
          </p>
          <p className="mt-1 text-[11px] text-zinc-500">
            Of total event slots filled
          </p>
        </div>
      </div>

      {/* Main Events Workspace */}
      <div className="mt-5 rounded-[24px] bg-[#08080b] p-4 sm:p-5">
        {/* Filter & View Toggle Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5">
          <div className="relative min-w-[240px] flex-1 sm:max-w-xs">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500"
              aria-hidden="true"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search walk events, churches, cities..."
              className="w-full rounded-xl bg-[#121217] py-2 pl-9 pr-3 text-xs text-white placeholder:text-zinc-500 focus:bg-[#16161d] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <CustomSelect
              ariaLabel="Filter by church group"
              size="sm"
              rounded="xl"
              value={churchFilter}
              onChange={setChurchFilter}
              className="w-48"
              options={CHURCH_OPTIONS}
            />

            <CustomSelect
              ariaLabel="Filter by event status"
              size="sm"
              rounded="xl"
              value={statusFilter}
              onChange={setStatusFilter}
              className="w-36"
              options={STATUS_OPTIONS}
            />

            <div className="flex items-center gap-1 rounded-xl bg-[#121217] p-1">
              <button
                type="button"
                onClick={() => setViewMode("cards")}
                aria-label="Card view"
                className={`flex h-7 w-7 items-center justify-center rounded-lg transition ${viewMode === "cards"
                  ? "bg-[#1e1e26] text-white"
                  : "text-zinc-500 hover:text-zinc-200"
                  }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode("table")}
                aria-label="Table view"
                className={`flex h-7 w-7 items-center justify-center rounded-lg transition ${viewMode === "table"
                  ? "bg-[#1e1e26] text-white"
                  : "text-zinc-500 hover:text-zinc-200"
                  }`}
              >
                <Table2 className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Cards View */}
        {viewMode === "cards" ? (
          filteredEvents.length === 0 ? (
            <div className="rounded-2xl bg-[#0c0c10] px-6 py-14 text-center text-xs text-zinc-500">
              No prayer walk events match your current filters.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredEvents.map((evt) => {
                const st = STATUS_STYLE[evt.status];
                return (
                  <article
                    key={evt.id}
                    className="group flex flex-col overflow-hidden rounded-2xl bg-[#0e0e13] transition hover:bg-[#13131a]"
                  >
                    {/* Top Image Section */}
                    <div className="relative h-40 w-full overflow-hidden">
                      <Image
                        src={evt.imageSrc}
                        alt={evt.title}
                        fill
                        className="object-cover transition duration-500 group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#0e0e13] via-black/25 to-transparent"
                      />
                      <div className="relative z-10 flex items-center justify-between gap-2 p-3.5">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full bg-black/65 px-2.5 py-0.5 text-[11px] font-medium backdrop-blur-md ${st.pill}`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${st.dot}`}
                          />
                          {evt.status}
                        </span>
                        <span className="rounded-lg bg-black/65 px-2 py-0.5 text-[10px] font-medium text-zinc-200 backdrop-blur-md tabular-nums">
                          {evt.distanceKm}
                        </span>
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="flex flex-1 flex-col justify-between p-5 pt-3">
                      <div>
                        <Link
                          href={`/admin/events/${evt.id}`}
                          className="block text-base font-semibold tracking-tight text-white transition hover:text-zinc-300"
                        >
                          {evt.title}
                        </Link>
                        <p className="mt-1 text-xs font-medium text-zinc-400">
                          {evt.church} · {evt.city}
                        </p>

                        <div className="mt-3.5 space-y-1.5 text-[11px] text-zinc-400">
                          <p className="flex items-center gap-2">
                            <CalendarDays
                              className="h-3.5 w-3.5 shrink-0 text-zinc-500"
                              aria-hidden="true"
                            />
                            <span>
                              {evt.dateLabel} · {evt.timeLabel}
                            </span>
                          </p>
                          <p className="flex items-start gap-2">
                            <MapPin
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-zinc-500"
                              aria-hidden="true"
                            />
                            <span className="line-clamp-2">
                              {evt.routeSummary}
                            </span>
                          </p>
                        </div>
                      </div>

                      <div className="mt-5 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5">
                          <Link
                            href={`/admin/events/${evt.id}`}
                            className="rounded-xl bg-[#1e1e26] px-3 py-1.5 text-[11px] font-semibold text-white transition hover:bg-[#2a2a36]"
                          >
                            View Details
                          </Link>
                          <Link
                            href="/admin/attendance"
                            className="rounded-xl bg-[#16161d] px-3 py-1.5 text-[11px] font-medium text-zinc-300 transition hover:bg-[#1e1e26] hover:text-white"
                          >
                            Attendance
                          </Link>
                        </div>
                        <div className="flex items-center gap-1.5">
                          {(evt.status === "Draft" ||
                            evt.status === "Published") && (
                            <button
                              type="button"
                              onClick={() => handlePublishToggle(evt)}
                              className="rounded-xl bg-[#16161d] px-3 py-1.5 text-[11px] font-medium text-zinc-300 transition hover:bg-[#1e1e26] hover:text-white"
                            >
                              {evt.status === "Draft" ? "Publish" : "Unpublish"}
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => openEditModal(evt)}
                            aria-label={`Edit ${evt.title}`}
                            className="flex h-7 w-7 items-center justify-center rounded-xl bg-[#1e1e26] text-zinc-300 transition hover:bg-[#2a2a36] hover:text-white"
                          >
                            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )
        ) : (
          /* Table View */
          <div className="overflow-x-auto rounded-2xl bg-[#0c0c10]">
            <table className="w-full min-w-[820px] border-collapse text-left text-xs">
              <thead>
                <tr className="bg-[#111116] text-[11px] font-semibold text-zinc-400">
                  <th className="px-4 py-3">Event &amp; Route</th>
                  <th className="px-4 py-3">Church Group</th>
                  <th className="px-4 py-3">Date &amp; Time</th>
                  <th className="px-4 py-3">Capacity</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredEvents.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-4 py-12 text-center text-xs text-zinc-500"
                    >
                      No prayer walk events match your current filters.
                    </td>
                  </tr>
                ) : (
                  filteredEvents.map((evt) => {
                    const st = STATUS_STYLE[evt.status];
                    return (
                      <tr
                        key={evt.id}
                        className="transition hover:bg-[#121218]"
                      >
                        <td className="px-4 py-3.5">
                          <Link
                            href={`/admin/events/${evt.id}`}
                            className="font-semibold text-white transition hover:text-zinc-300"
                          >
                            {evt.title}
                          </Link>
                          <p className="mt-0.5 text-[11px] text-zinc-500">
                            {evt.routeSummary} · {evt.distanceKm}
                          </p>
                        </td>
                        <td className="px-4 py-3.5">
                          <p className="font-medium text-zinc-200">
                            {evt.church}
                          </p>
                          <p className="text-[11px] text-zinc-500">{evt.city}</p>
                        </td>
                        <td className="px-4 py-3.5 text-zinc-300">
                          <p>{evt.dateLabel}</p>
                          <p className="flex items-center gap-1 text-[11px] text-zinc-500">
                            <Clock className="h-3 w-3" aria-hidden="true" />
                            {evt.timeLabel}
                          </p>
                        </td>
                        <td className="px-4 py-3.5 font-medium text-zinc-200 tabular-nums">
                          {evt.registered} / {evt.capacity}
                        </td>
                        <td className="px-4 py-3.5">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${st.pill}`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${st.dot}`}
                            />
                            {evt.status}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 text-right">
                          <button
                            type="button"
                            onClick={() => openEditModal(evt)}
                            aria-label={`Edit ${evt.title}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#14141a] text-zinc-400 transition hover:bg-[#1e1e26] hover:text-white"
                          >
                            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Create / Edit Event Modal */}
      <AdminModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? `Edit ${editing.title}` : "Create Prayer Walk Event"}
        subtitle="Configure event schedule, church group host, route checkpoints, and capacity."
      >
        <form onSubmit={handleSaveEvent} className="space-y-4">
          <div>
            <label
              htmlFor="event-title"
              className="block text-xs font-medium text-zinc-300"
            >
              Event Title
            </label>
            <input
              id="event-title"
              type="text"
              value={titleInput}
              onChange={(e) => setTitleInput(e.target.value)}
              placeholder="e.g. East London Dawn Walk"
              className="mt-1.5 w-full rounded-xl bg-[#121217] px-3.5 py-2.5 text-xs text-white placeholder:text-zinc-500 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <span className="block text-xs font-medium text-zinc-300">
                Church Group
              </span>
              <CustomSelect
                ariaLabel="Select church group"
                value={churchInput}
                onChange={setChurchInput}
                className="mt-1.5"
                options={CHURCH_OPTIONS.filter((o) => o.value !== "all")}
              />
            </div>

            <div>
              <label
                htmlFor="event-city"
                className="block text-xs font-medium text-zinc-300"
              >
                City
              </label>
              <input
                id="event-city"
                type="text"
                value={cityInput}
                onChange={(e) => setCityInput(e.target.value)}
                placeholder="London, UK"
                className="mt-1.5 w-full rounded-xl bg-[#121217] px-3.5 py-2.5 text-xs text-white placeholder:text-zinc-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="event-date"
                className="block text-xs font-medium text-zinc-300"
              >
                Date
              </label>
              <input
                id="event-date"
                type="text"
                value={dateInput}
                onChange={(e) => setDateInput(e.target.value)}
                placeholder="Sat, Jan 17, 2027"
                className="mt-1.5 w-full rounded-xl bg-[#121217] px-3.5 py-2.5 text-xs text-white placeholder:text-zinc-500 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="event-time"
                className="block text-xs font-medium text-zinc-300"
              >
                Start Time
              </label>
              <input
                id="event-time"
                type="text"
                value={timeInput}
                onChange={(e) => setTimeInput(e.target.value)}
                placeholder="07:00 AM GMT"
                className="mt-1.5 w-full rounded-xl bg-[#121217] px-3.5 py-2.5 text-xs text-white placeholder:text-zinc-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="event-route"
              className="block text-xs font-medium text-zinc-300"
            >
              Route &amp; Checkpoints
            </label>
            <input
              id="event-route"
              type="text"
              value={routeInput}
              onChange={(e) => setRouteInput(e.target.value)}
              placeholder="Stratford Station -> Hackney Wick -> Victoria Park"
              className="mt-1.5 w-full rounded-xl bg-[#121217] px-3.5 py-2.5 text-xs text-white placeholder:text-zinc-500 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label
                htmlFor="event-capacity"
                className="block text-xs font-medium text-zinc-300"
              >
                Capacity
              </label>
              <input
                id="event-capacity"
                type="number"
                min={10}
                value={capacityInput}
                onChange={(e) => setCapacityInput(e.target.value)}
                className="mt-1.5 w-full rounded-xl bg-[#121217] px-3.5 py-2.5 text-xs text-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="event-distance"
                className="block text-xs font-medium text-zinc-300"
              >
                Distance
              </label>
              <input
                id="event-distance"
                type="text"
                value={distanceInput}
                onChange={(e) => setDistanceInput(e.target.value)}
                placeholder="4.5 km"
                className="mt-1.5 w-full rounded-xl bg-[#121217] px-3.5 py-2.5 text-xs text-white focus:outline-none"
              />
            </div>

            <div>
              <span className="block text-xs font-medium text-zinc-300">
                Status
              </span>
              <CustomSelect
                ariaLabel="Select event status"
                value={statusInput}
                onChange={(val) => setStatusInput(val as EventStatus)}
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

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="rounded-xl bg-[#141419] px-4 py-2 text-xs font-medium text-zinc-400 transition hover:bg-[#1e1e26] hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#1e1e26] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#2a2a36]"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              {editing ? "Save Changes" : "Create Event"}
            </button>
          </div>
        </form>
      </AdminModal>
    </AdminShell>
  );
}
