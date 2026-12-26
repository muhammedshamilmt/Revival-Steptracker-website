"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  CheckCheck,
  CheckCircle2,
  Clock,
  Plus,
  Search,
  Send,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { AdminModal } from "@/components/admin/shared/AdminModal";
import { CustomSelect } from "@/components/admin/shared/CustomSelect";

type MainTab = "inbox" | "preferences";
type InboxFilter = "all" | "needs_you" | "activity";

interface NotificationRow {
  id: string;
  section: "this_week" | "earlier";
  kind: "needs_you" | "activity";
  title: string;
  description: string;
  refCode?: string;
  actionLabel?: string;
  actionHref?: string;
  unread: boolean;
}

const INITIAL_NOTIFICATIONS: NotificationRow[] = [
  {
    id: "ntf-1",
    section: "this_week",
    kind: "needs_you",
    title: "3 walk approvals are waiting for your review",
    description:
      "Grace City Church, New Hope Fellowship, and Austin Unity Mile submitted updated route checkpoints.",
    actionLabel: "Review all 3 →",
    actionHref: "/admin/events",
    unread: true,
  },
  {
    id: "ntf-2",
    section: "this_week",
    kind: "activity",
    title: "Weekly pilot digest sent",
    description:
      "East London Dawn Walk & Kochi Harbor — 280 walker reminders delivered across Pilot 1.",
    refCode: "#91773b3d",
    actionHref: "/admin/events/evt-1",
    unread: true,
  },
  {
    id: "ntf-3",
    section: "this_week",
    kind: "needs_you",
    title: "Route privacy question flagged (#SUP-412)",
    description:
      "Coordinator requested confirmation that personal GPS trails stay encrypted during group walks.",
    actionLabel: "Open support →",
    actionHref: "/admin/support",
    unread: true,
  },
  {
    id: "ntf-4",
    section: "this_week",
    kind: "activity",
    title: "Daily Postgres backup verified",
    description:
      "Automated snapshot (231.9 MB) completed across all 12 tables with zero RLS warnings.",
    refCode: "#db409a1c",
    actionHref: "/admin/database",
    unread: false,
  },
  {
    id: "ntf-5",
    section: "earlier",
    kind: "activity",
    title: "Advent Street Walk summary published",
    description:
      "Kochi Pilot — 126 of 140 walkers checked in via QR scan across Ernakulam.",
    refCode: "#ae691b20",
    actionHref: "/admin/attendance",
    unread: false,
  },
  {
    id: "ntf-6",
    section: "earlier",
    kind: "needs_you",
    title: "Austin Unity Mile capacity nearing limit",
    description:
      "118 of 120 slots filled for Tuesday morning. Increase capacity or open a second wave.",
    actionLabel: "Manage event →",
    actionHref: "/admin/events/evt-3",
    unread: false,
  },
];

interface PreferenceItem {
  id: string;
  label: string;
  description: string;
  enabled: boolean;
}

const INITIAL_PREFS: PreferenceItem[] = [
  {
    id: "pref-approvals",
    label: "Coordinator & Route Approvals",
    description: "Notify when a church pilot submits new route checkpoints.",
    enabled: true,
  },
  {
    id: "pref-capacity",
    label: "Event Capacity Alerts",
    description: "Alert when an upcoming prayer walk reaches 90% capacity.",
    enabled: true,
  },
  {
    id: "pref-privacy",
    label: "Privacy & Security Flags",
    description: "Immediate alert for RLS policy checks or privacy support tickets.",
    enabled: true,
  },
  {
    id: "pref-digest",
    label: "Weekly Pilot Digest",
    description: "Summary of completed walks and attendance every Monday morning.",
    enabled: false,
  },
];

export default function AdminNotificationsPage() {
  const [items, setItems] = useState<NotificationRow[]>(INITIAL_NOTIFICATIONS);
  const [mainTab, setMainTab] = useState<MainTab>("inbox");
  const [filter, setFilter] = useState<InboxFilter>("all");
  const [search, setSearch] = useState("");
  const [prefs, setPrefs] = useState<PreferenceItem[]>(INITIAL_PREFS);
  const [toast, setToast] = useState<string | null>(null);

  // Send Alert Modal
  const [modalOpen, setModalOpen] = useState(false);
  const [alertTitle, setAlertTitle] = useState("");
  const [alertDesc, setAlertDesc] = useState("");
  const [alertKind, setAlertKind] =
    useState<NotificationRow["kind"]>("needs_you");

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  const counts = useMemo(
    () => ({
      all: items.length,
      needsYou: items.filter((i) => i.kind === "needs_you").length,
      activity: items.filter((i) => i.kind === "activity").length,
    }),
    [items]
  );

  const visibleItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      if (filter !== "all" && item.kind !== filter) return false;
      if (q) {
        const hay =
          `${item.title} ${item.description} ${item.refCode ?? ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [items, filter, search]);

  const thisWeekItems = useMemo(
    () => visibleItems.filter((i) => i.section === "this_week"),
    [visibleItems]
  );
  const earlierItems = useMemo(
    () => visibleItems.filter((i) => i.section === "earlier"),
    [visibleItems]
  );

  const handleMarkAllRead = () => {
    setItems((prev) => prev.map((i) => ({ ...i, unread: false })));
    showToast("All notifications marked as read");
  };

  const handleTogglePref = (id: string) => {
    setPrefs((prev) =>
      prev.map((p) => (p.id === id ? { ...p, enabled: !p.enabled } : p))
    );
    showToast("Notification preference updated");
  };

  const handleSendAlert = (e: React.FormEvent) => {
    e.preventDefault();
    if (!alertTitle.trim() || !alertDesc.trim()) {
      showToast("Please enter a title and description");
      return;
    }
    const created: NotificationRow = {
      id: `ntf-${Date.now()}`,
      section: "this_week",
      kind: alertKind,
      title: alertTitle.trim(),
      description: alertDesc.trim(),
      refCode: alertKind === "activity" ? "#live88a1" : undefined,
      actionLabel: alertKind === "needs_you" ? "Review now →" : undefined,
      actionHref: "/admin/events",
      unread: true,
    };
    setItems((prev) => [created, ...prev]);
    setModalOpen(false);
    setAlertTitle("");
    setAlertDesc("");
    showToast("Notification added to Inbox");
  };

  const renderSection = (label: string, rows: NotificationRow[]) => {
    if (rows.length === 0) return null;
    return (
      <div className="space-y-2">
        <p className="px-1 text-xs font-medium text-zinc-500">{label}</p>
        <div className="space-y-2">
          {rows.map((row) => {
            const isNeedsYou = row.kind === "needs_you";
            const isEarlier = row.section === "earlier";
            return (
              <article
                key={row.id}
                className="flex items-start gap-3.5 rounded-2xl bg-[#101015] p-4 transition hover:bg-[#15151c]"
              >
                <span
                  className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                    isEarlier
                      ? "bg-[#181822] text-zinc-400"
                      : isNeedsYou
                        ? "bg-purple-500/15 text-purple-300"
                        : "bg-emerald-500/15 text-emerald-400"
                  }`}
                >
                  {isNeedsYou ? (
                    <Clock className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Send className="h-4 w-4" aria-hidden="true" />
                  )}
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-[13px] font-semibold text-white">
                      {row.title}
                    </h3>
                    {isNeedsYou && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-purple-500/15 px-2 py-0.5 text-[10px] font-semibold text-purple-300">
                        <Clock className="h-2.5 w-2.5" aria-hidden="true" />
                        Needs you
                      </span>
                    )}
                    {row.unread && (
                      <span
                        aria-label="Unread"
                        className="h-1.5 w-1.5 rounded-full bg-indigo-400"
                      />
                    )}
                  </div>

                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                    {row.description}
                  </p>

                  {row.actionLabel && row.actionHref && (
                    <Link
                      href={row.actionHref}
                      className="mt-2 inline-block text-xs font-semibold text-white transition hover:text-zinc-300"
                    >
                      {row.actionLabel}
                    </Link>
                  )}

                  {row.refCode && (
                    <p className="mt-1.5 font-mono text-[11px] text-zinc-500">
                      {row.refCode}
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <AdminShell
      title="Notifications"
      subtitle="Pilot activity, approvals, and security alerts."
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

      {/* Centered Max-Width Container */}
      <div className="mx-auto w-full max-w-3xl rounded-[24px] bg-[#08080b] p-5 sm:p-7">
        {/* Top Search Bar */}
        <div className="flex items-center justify-between gap-3 rounded-2xl bg-[#101015] px-3.5 py-2.5">
          <div className="flex flex-1 items-center gap-2.5">
            <Search
              className="h-4 w-4 shrink-0 text-zinc-500"
              aria-hidden="true"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search notifications, events, and logs..."
              className="w-full bg-transparent text-xs text-white placeholder:text-zinc-500 focus:outline-none"
            />
          </div>
          <span className="rounded-lg bg-[#181822] px-2 py-0.5 font-mono text-[10px] font-medium text-zinc-400">
            ⌘ K
          </span>
        </div>

        {/* Notifications Title & Badge Row */}
        <div className="mt-6 flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2.5">
              <h2 className="text-xl font-semibold tracking-tight text-white">
                Notifications
              </h2>
              <span className="rounded-full bg-purple-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-purple-300 tabular-nums">
                {counts.needsYou} need you
              </span>
            </div>
            <p className="mt-1 text-xs text-zinc-400">
              Account activity, walk approvals, and security alerts.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleMarkAllRead}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#121217] px-3 py-1.5 text-[11px] font-medium text-zinc-300 transition hover:bg-[#1e1e26] hover:text-white"
            >
              <CheckCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Mark all read
            </button>
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="inline-flex items-center gap-1 rounded-xl bg-[#1e1e26] px-3 py-1.5 text-[11px] font-semibold text-white transition hover:bg-[#2a2a36]"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              Send Alert
            </button>
          </div>
        </div>

        {/* Inbox / Preferences Underline Tabs */}
        <div className="mt-5 flex items-center gap-6">
          <button
            type="button"
            onClick={() => setMainTab("inbox")}
            className={`relative pb-2.5 text-xs font-semibold transition ${
              mainTab === "inbox"
                ? "text-white"
                : "text-zinc-500 hover:text-zinc-300"
            }`}
          >
            Inbox
            <span className="ml-1.5 text-[11px] text-zinc-500 tabular-nums">
              {counts.all}
            </span>
            {mainTab === "inbox" && (
              <span className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-white" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMainTab("preferences")}
            className={`relative pb-2.5 text-xs font-semibold transition ${
              mainTab === "preferences"
                ? "text-white"
                : "text-zinc-500 hover:text-zinc-300"
            }`}
          >
            Preferences
            {mainTab === "preferences" && (
              <span className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-white" />
            )}
          </button>
        </div>

        {mainTab === "inbox" ? (
          <>
            {/* Filter Pills Row: All / Needs you / Activity */}
            <div className="mt-5 flex flex-wrap items-center gap-2">
              {[
                { id: "all" as const, label: `All ${counts.all}` },
                {
                  id: "needs_you" as const,
                  label: `Needs you ${counts.needsYou}`,
                },
                {
                  id: "activity" as const,
                  label: `Activity ${counts.activity}`,
                },
              ].map((pill) => {
                const active = filter === pill.id;
                return (
                  <button
                    key={pill.id}
                    type="button"
                    onClick={() => setFilter(pill.id)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition tabular-nums ${
                      active
                        ? "bg-[#1e1e26] text-white"
                        : "text-zinc-400 hover:bg-[#121217] hover:text-zinc-200"
                    }`}
                  >
                    {pill.label}
                  </button>
                );
              })}
            </div>

            {/* Grouped Feed */}
            <div className="mt-5 space-y-6 rounded-2xl bg-[#0c0c10] p-4 sm:p-5">
              {renderSection("This week", thisWeekItems)}
              {renderSection("Earlier", earlierItems)}

              {visibleItems.length === 0 && (
                <p className="py-10 text-center text-xs text-zinc-500">
                  No notifications match your current search or filter.
                </p>
              )}
            </div>
          </>
        ) : (
          /* Preferences Panel */
          <div className="mt-5 space-y-2.5 rounded-2xl bg-[#0c0c10] p-4 sm:p-5">
            {prefs.map((pref) => (
              <div
                key={pref.id}
                className="flex items-center justify-between gap-4 rounded-2xl bg-[#101015] p-4"
              >
                <div>
                  <p className="text-xs font-semibold text-white">
                    {pref.label}
                  </p>
                  <p className="mt-0.5 text-[11px] text-zinc-400">
                    {pref.description}
                  </p>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={pref.enabled}
                  aria-label={pref.label}
                  onClick={() => handleTogglePref(pref.id)}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-colors ${
                    pref.enabled ? "bg-[#1e1e26]" : "bg-[#14141a]"
                  }`}
                >
                  <span
                    className={`h-5 w-5 rounded-full transition-transform ${
                      pref.enabled
                        ? "translate-x-5 bg-white"
                        : "translate-x-0 bg-zinc-500"
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Send Alert Modal */}
      <AdminModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Send Pilot Notification"
        subtitle="Add a new coordinator action item or activity log."
      >
        <form onSubmit={handleSendAlert} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-zinc-300">
              Title
            </label>
            <input
              type="text"
              value={alertTitle}
              onChange={(e) => setAlertTitle(e.target.value)}
              placeholder="e.g. Saturday Dawn Walk route check"
              className="mt-1.5 w-full rounded-xl bg-[#121217] px-3.5 py-2.5 text-xs text-white focus:outline-none"
            />
          </div>

          <div>
            <span className="block text-xs font-medium text-zinc-300">
              Type
            </span>
            <CustomSelect
              ariaLabel="Notification type"
              value={alertKind}
              onChange={(val) =>
                setAlertKind(val as NotificationRow["kind"])
              }
              className="mt-1.5"
              options={[
                { value: "needs_you", label: "Needs you (Action required)" },
                { value: "activity", label: "Activity (Status update)" },
              ]}
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-300">
              Description
            </label>
            <textarea
              rows={3}
              value={alertDesc}
              onChange={(e) => setAlertDesc(e.target.value)}
              placeholder="Write notification details..."
              className="mt-1.5 w-full resize-none rounded-xl bg-[#121217] px-3.5 py-2.5 text-xs text-white focus:outline-none"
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
