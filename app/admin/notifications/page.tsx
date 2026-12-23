"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Archive,
  Bell,
  BellRing,
  CalendarDays,
  CheckCheck,
  CheckCircle2,
  Database,
  LifeBuoy,
  MailOpen,
  Plus,
  Search,
  Send,
  ShieldCheck,
  Users,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { AdminModal } from "@/components/admin/shared/AdminModal";
import { CustomSelect } from "@/components/admin/shared/CustomSelect";

type NotifCategory = "events" | "support" | "system" | "users";
type NotifTab = "all" | "unread" | NotifCategory;

interface NotificationItem {
  id: string;
  category: NotifCategory;
  group: "today" | "yesterday";
  title: string;
  description: string;
  churchGroup: string;
  time: string;
  unread: boolean;
  archived?: boolean;
  actionLabel: string;
  actionHref: string;
}

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "ntf-1",
    category: "events",
    group: "today",
    title: "East London Dawn Walk reached 142 / 180 walkers",
    description:
      "Grace City Church added 14 new walker registrations in the last 2 hours. Capacity is now at 79%.",
    churchGroup: "Grace City Church",
    time: "8 min ago",
    unread: true,
    actionLabel: "View Event",
    actionHref: "/admin/events/evt-1",
  },
  {
    id: "ntf-2",
    category: "support",
    group: "today",
    title: "New high-priority route privacy question (#SUP-412)",
    description:
      "Coordinator requested confirmation that personal GPS trails stay hidden during community walk challenges.",
    churchGroup: "New Hope Fellowship",
    time: "14 min ago",
    unread: true,
    actionLabel: "Open Support",
    actionHref: "/admin/support",
  },
  {
    id: "ntf-3",
    category: "events",
    group: "today",
    title: "Austin Unity Mile is 2 spots away from full capacity",
    description:
      "118 of 120 slots are filled for Tuesday morning. Consider increasing capacity or opening a second wave.",
    churchGroup: "Hill Country Chapel",
    time: "42 min ago",
    unread: true,
    actionLabel: "Manage Event",
    actionHref: "/admin/events/evt-3",
  },
  {
    id: "ntf-4",
    category: "system",
    group: "today",
    title: "Daily Postgres backup & RLS verification completed",
    description:
      "Automated snapshot (231.9 MB) verified across all 12 tables with zero row-level policy warnings.",
    churchGroup: "All Groups · Pilot 1",
    time: "3 hrs ago",
    unread: false,
    actionLabel: "Inspect Database",
    actionHref: "/admin/database",
  },
  {
    id: "ntf-5",
    category: "users",
    group: "yesterday",
    title: "3 new walkers joined Mitte Prayer Network",
    description:
      "Lukas Weber approved 3 new walk stewards for the Berlin New Year Prayer Watch.",
    churchGroup: "Mitte Prayer Network",
    time: "Yesterday · 18:20",
    unread: false,
    actionLabel: "View Users",
    actionHref: "/admin/users",
  },
  {
    id: "ntf-6",
    category: "events",
    group: "yesterday",
    title: "Advent Street Prayer Walk closed with 90% attendance",
    description:
      "126 of 140 registered walkers checked in via QR scan across Ernakulam.",
    churchGroup: "New Hope Fellowship",
    time: "Yesterday · 19:45",
    unread: false,
    actionLabel: "View Attendance",
    actionHref: "/admin/attendance",
  },
];

const TABS: { id: NotifTab; label: string }[] = [
  { id: "all", label: "All" },
  { id: "unread", label: "Unread" },
  { id: "events", label: "Events" },
  { id: "support", label: "Support" },
  { id: "system", label: "System" },
];

const CHURCH_OPTIONS = [
  { value: "all", label: "All Church Groups" },
  { value: "All Groups · Pilot 1", label: "All Groups · Pilot 1" },
  { value: "Grace City Church", label: "Grace City Church" },
  { value: "New Hope Fellowship", label: "New Hope Fellowship" },
  { value: "Hill Country Chapel", label: "Hill Country Chapel" },
  { value: "Mitte Prayer Network", label: "Mitte Prayer Network" },
];

function CategoryIcon({ category }: { category: NotifCategory }) {
  switch (category) {
    case "events":
      return <CalendarDays className="h-4 w-4 text-sky-400" aria-hidden="true" />;
    case "support":
      return <LifeBuoy className="h-4 w-4 text-amber-400" aria-hidden="true" />;
    case "system":
      return <Database className="h-4 w-4 text-emerald-400" aria-hidden="true" />;
    case "users":
      return <Users className="h-4 w-4 text-indigo-400" aria-hidden="true" />;
  }
}

export default function AdminNotificationsPage() {
  const [items, setItems] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [activeTab, setActiveTab] = useState<NotifTab>("all");
  const [search, setSearch] = useState("");
  const [churchFilter, setChurchFilter] = useState("all");
  const [toast, setToast] = useState<string | null>(null);

  // Send Alert Modal
  const [modalOpen, setModalOpen] = useState(false);
  const [alertTitle, setAlertTitle] = useState("");
  const [alertDesc, setAlertDesc] = useState("");
  const [alertGroup, setAlertGroup] = useState("All Groups · Pilot 1");
  const [alertCat, setAlertCat] = useState<NotifCategory>("events");

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  const visibleItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      if (item.archived) return false;
      if (activeTab === "unread" && !item.unread) return false;
      if (
        activeTab !== "all" &&
        activeTab !== "unread" &&
        item.category !== activeTab
      ) {
        return false;
      }
      if (churchFilter !== "all" && item.churchGroup !== churchFilter) {
        return false;
      }
      if (q) {
        const hay =
          `${item.title} ${item.description} ${item.churchGroup}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [items, activeTab, churchFilter, search]);

  const unreadCount = useMemo(
    () => items.filter((i) => !i.archived && i.unread).length,
    [items]
  );

  const eventAlertCount = useMemo(
    () => items.filter((i) => !i.archived && i.category === "events").length,
    [items]
  );

  const todayItems = useMemo(
    () => visibleItems.filter((i) => i.group === "today"),
    [visibleItems]
  );
  const yesterdayItems = useMemo(
    () => visibleItems.filter((i) => i.group === "yesterday"),
    [visibleItems]
  );

  const handleMarkAllRead = () => {
    setItems((prev) => prev.map((i) => ({ ...i, unread: false })));
    showToast("All notifications marked as read");
  };

  const handleToggleRead = (id: string) => {
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, unread: !i.unread } : i))
    );
  };

  const handleArchive = (id: string) => {
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, archived: true } : i))
    );
    showToast("Notification archived");
  };

  const handleSendAlert = (e: React.FormEvent) => {
    e.preventDefault();
    if (!alertTitle.trim() || !alertDesc.trim()) {
      showToast("Please enter a title and message");
      return;
    }
    const created: NotificationItem = {
      id: `ntf-${Date.now()}`,
      category: alertCat,
      group: "today",
      title: alertTitle.trim(),
      description: alertDesc.trim(),
      churchGroup: alertGroup,
      time: "Just now",
      unread: true,
      actionLabel: "View Events",
      actionHref: "/admin/events",
    };
    setItems((prev) => [created, ...prev]);
    setModalOpen(false);
    setAlertTitle("");
    setAlertDesc("");
    showToast(`Broadcast sent to ${alertGroup}`);
  };

  const renderGroup = (label: string, groupItems: NotificationItem[]) => {
    if (groupItems.length === 0) return null;
    return (
      <div className="space-y-2.5">
        <div className="flex items-center justify-between px-1 text-[11px] font-semibold tracking-wide text-zinc-500 uppercase">
          <span>{label}</span>
          <span className="tabular-nums">{groupItems.length}</span>
        </div>

        <div className="space-y-2.5">
          {groupItems.map((item) => (
            <article
              key={item.id}
              className={`flex flex-col justify-between gap-4 rounded-2xl p-4 transition sm:flex-row sm:items-center ${
                item.unread
                  ? "bg-[#13131b] hover:bg-[#171722]"
                  : "bg-[#0e0e13] hover:bg-[#13131a]"
              }`}
            >
              <div className="flex items-start gap-3.5">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#181822]">
                  <CategoryIcon category={item.category} />
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    {item.unread && (
                      <span
                        aria-label="Unread"
                        className="h-2 w-2 shrink-0 rounded-full bg-indigo-400"
                      />
                    )}
                    <h2 className="text-sm font-semibold text-white">
                      {item.title}
                    </h2>
                    <span className="rounded-md bg-[#181822] px-2 py-0.5 text-[10px] font-medium text-zinc-400">
                      {item.churchGroup}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                    {item.description}
                  </p>
                  <p className="mt-1.5 text-[11px] text-zinc-500">
                    {item.time}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1.5 self-end sm:self-center">
                <Link
                  href={item.actionHref}
                  className="rounded-xl bg-[#1e1e26] px-3 py-1.5 text-[11px] font-semibold text-white transition hover:bg-[#2a2a36]"
                >
                  {item.actionLabel}
                </Link>
                <button
                  type="button"
                  onClick={() => handleToggleRead(item.id)}
                  title={item.unread ? "Mark as read" : "Mark as unread"}
                  aria-label={item.unread ? "Mark as read" : "Mark as unread"}
                  className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#16161d] text-zinc-400 transition hover:bg-[#1e1e26] hover:text-white"
                >
                  <MailOpen className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => handleArchive(item.id)}
                  title="Archive"
                  aria-label="Archive notification"
                  className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#16161d] text-zinc-400 transition hover:bg-[#1e1e26] hover:text-white"
                >
                  <Archive className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    );
  };

  return (
    <AdminShell
      title="Notifications"
      subtitle="Live walk capacity alerts, privacy support flags, and system status updates"
      titleActions={
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleMarkAllRead}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#121217] px-3.5 py-2 text-xs font-medium text-zinc-200 transition hover:bg-[#1e1e26] hover:text-white"
          >
            <CheckCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Mark All Read
          </button>
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#1e1e26] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#2a2a36]"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            Send Alert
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

      {/* Top KPI Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-[20px] bg-[#08080b] p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-zinc-400">
              Total Alerts
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#14141a] text-zinc-300">
              <Bell className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
          <p className="mt-3 text-2xl font-semibold tracking-tight text-white tabular-nums">
            {items.filter((i) => !i.archived).length}
          </p>
          <p className="mt-1 text-[11px] text-zinc-500">
            Active across Pilot 1
          </p>
        </div>

        <div className="rounded-[20px] bg-[#08080b] p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-zinc-400">Unread</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#14141a] text-indigo-400">
              <BellRing className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
          <p className="mt-3 text-2xl font-semibold tracking-tight text-white tabular-nums">
            {unreadCount}
          </p>
          <p className="mt-1 text-[11px] text-zinc-500">
            Needs coordinator review
          </p>
        </div>

        <div className="rounded-[20px] bg-[#08080b] p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-zinc-400">
              Event Alerts
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#14141a] text-sky-400">
              <CalendarDays className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
          <p className="mt-3 text-2xl font-semibold tracking-tight text-white tabular-nums">
            {eventAlertCount}
          </p>
          <p className="mt-1 text-[11px] text-zinc-500">
            Capacity &amp; check-in updates
          </p>
        </div>

        <div className="rounded-[20px] bg-[#08080b] p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-zinc-400">
              Delivery Health
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#14141a] text-emerald-400">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
          <p className="mt-3 text-2xl font-semibold tracking-tight text-white tabular-nums">
            99.8%
          </p>
          <p className="mt-1 text-[11px] text-zinc-500">
            Push &amp; email webhooks healthy
          </p>
        </div>
      </div>

      {/* Main Notifications Feed */}
      <div className="mt-5 rounded-[24px] bg-[#08080b] p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5">
          {/* Unified Segmented Tab Dock */}
          <div className="inline-flex flex-wrap items-center gap-1 rounded-2xl bg-[#0e0e13] p-1">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
                    isActive
                      ? "bg-[#1e1e26] text-white"
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  {tab.label}
                  {tab.id === "unread" && unreadCount > 0 && (
                    <span className="ml-1.5 rounded-md bg-white/10 px-1.5 py-0.5 text-[10px] tabular-nums">
                      {unreadCount}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative min-w-[220px]">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500"
                aria-hidden="true"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search notifications..."
                className="w-full rounded-xl bg-[#121217] py-2 pl-9 pr-3 text-xs text-white placeholder:text-zinc-500 focus:bg-[#16161d] focus:outline-none"
              />
            </div>

            <CustomSelect
              ariaLabel="Filter by church group"
              size="sm"
              rounded="xl"
              value={churchFilter}
              onChange={setChurchFilter}
              className="w-48"
              options={CHURCH_OPTIONS}
            />
          </div>
        </div>

        <div className="space-y-6">
          {renderGroup("Today", todayItems)}
          {renderGroup("Yesterday", yesterdayItems)}

          {visibleItems.length === 0 && (
            <div className="rounded-2xl bg-[#0e0e13] px-6 py-14 text-center text-xs text-zinc-500">
              You&apos;re all caught up — no notifications match your current filter.
            </div>
          )}
        </div>
      </div>

      {/* Send Alert Modal */}
      <AdminModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Send Pilot Notification"
        subtitle="Broadcast an update or walk reminder to church coordinators."
      >
        <form onSubmit={handleSendAlert} className="space-y-4">
          <div>
            <label
              htmlFor="notif-title"
              className="block text-xs font-medium text-zinc-300"
            >
              Alert Title
            </label>
            <input
              id="notif-title"
              type="text"
              value={alertTitle}
              onChange={(e) => setAlertTitle(e.target.value)}
              placeholder="e.g. Saturday Dawn Walk weather check"
              className="mt-1.5 w-full rounded-xl bg-[#121217] px-3.5 py-2.5 text-xs text-white placeholder:text-zinc-500 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <span className="block text-xs font-medium text-zinc-300">
                Church Group
              </span>
              <CustomSelect
                ariaLabel="Select target group"
                value={alertGroup}
                onChange={setAlertGroup}
                className="mt-1.5"
                options={CHURCH_OPTIONS.filter((o) => o.value !== "all")}
              />
            </div>

            <div>
              <span className="block text-xs font-medium text-zinc-300">
                Category
              </span>
              <CustomSelect
                ariaLabel="Select category"
                value={alertCat}
                onChange={(val) => setAlertCat(val as NotifCategory)}
                className="mt-1.5"
                options={[
                  { value: "events", label: "Events" },
                  { value: "support", label: "Support" },
                  { value: "users", label: "Users" },
                  { value: "system", label: "System" },
                ]}
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="notif-desc"
              className="block text-xs font-medium text-zinc-300"
            >
              Message
            </label>
            <textarea
              id="notif-desc"
              rows={3}
              value={alertDesc}
              onChange={(e) => setAlertDesc(e.target.value)}
              placeholder="Write notification details..."
              className="mt-1.5 w-full resize-none rounded-xl bg-[#121217] px-3.5 py-2.5 text-xs text-white placeholder:text-zinc-500 focus:outline-none"
            />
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
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              Send Alert
            </button>
          </div>
        </form>
      </AdminModal>
    </AdminShell>
  );
}
