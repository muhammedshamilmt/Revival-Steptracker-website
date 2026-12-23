"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  Archive,
  Bold,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  CornerUpLeft,
  CornerUpRight,
  FileText,
  Filter,
  Flag,
  Forward,
  Italic,
  Link2,
  List,
  Mail,
  MailOpen,
  Maximize2,
  MoreHorizontal,
  Paperclip,
  Plus,
  RefreshCw,
  Search,
  Send,
  Star,
  Trash2,
  Underline,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { AdminModal } from "@/components/admin/shared/AdminModal";
import { ADMIN_ACCOUNTS } from "@/lib/admin-demo-data";

type MailCategory = "all" | "primary" | "churches" | "prayer" | "updates";

interface InboxReply {
  id: string;
  sender: string;
  email: string;
  time: string;
  body: string;
}

interface InboxMessage {
  id: string;
  category: Exclude<MailCategory, "all">;
  group: "today" | "yesterday";
  senderName: string;
  senderEmail: string;
  avatarGradient: string;
  time: string;
  fullTimestamp: string;
  subject: string;
  preview: string;
  unread: boolean;
  starred: boolean;
  archived?: boolean;
  tags: string[];
  to: string;
  cc: { name: string; email: string; gradient: string }[];
  paragraphs: string[];
  callout?: {
    title: string;
    badge: string;
    description: string;
    meta: string;
    actionLabel: string;
    actionHref: string;
  };
  attachments?: { name: string; size: string }[];
  replies: InboxReply[];
}

const INITIAL_MESSAGES: InboxMessage[] = [
  {
    id: "mail-1",
    category: "primary",
    group: "today",
    senderName: "Grace City Church",
    senderEmail: "team@gracecity.uk",
    avatarGradient: "from-rose-400 via-fuchsia-500 to-indigo-500",
    time: "17:35",
    fullTimestamp: "Dec 23, 2026, 17:35",
    subject: "Notice: East London Dawn Walk route map & stewards updated.",
    preview:
      "Your walk stewards can continue using the shared checkpoint notes for now. Please confirm...",
    unread: true,
    starred: false,
    tags: ["PILOT 1", "LONDON"],
    to: "daniel@revivalsteps.com",
    cc: [
      {
        name: "Hannah George",
        email: "hannah@revivalsteps.com",
        gradient: "from-amber-400 to-orange-500",
      },
    ],
    paragraphs: [
      "Good afternoon Daniel,",
      "We have finalized the updated steward checkpoints for Saturday's East London Dawn Walk. 142 walkers have already confirmed attendance across Stratford and Hackney.",
      "Please review the attached route brief before we lock the group check-in window tonight.",
    ],
    attachments: [
      { name: "east-london-route.pdf", size: "240 KB" },
      { name: "steward-checklist.docx", size: "118 KB" },
    ],
    replies: [],
  },
  {
    id: "mail-2",
    category: "primary",
    group: "today",
    senderName: "New Hope Fellowship",
    senderEmail: "coordinators@newhopekochi.org",
    avatarGradient: "from-pink-400 via-rose-400 to-amber-300",
    time: "16:05",
    fullTimestamp: "Dec 23, 2026, 16:05",
    subject: "Alert: Kochi Evening Prayer Walk schedule is ready for approval.",
    preview:
      "We are pleased to share the finalized city prayer route and privacy confirmation for Pilot 1...",
    unread: false,
    starred: true,
    tags: ["PILOT 1", "KOCHI", "ROUTE"],
    to: "daniel@revivalsteps.com",
    cc: [
      {
        name: "Mathew Thomas",
        email: "mathew@newhopekochi.org",
        gradient: "from-emerald-400 to-teal-500",
      },
      {
        name: "Rachel Lin",
        email: "rachel@revivalsteps.com",
        gradient: "from-sky-400 to-indigo-500",
      },
    ],
    paragraphs: [
      "Good morning,",
      "We are pleased to share the updated coordination brief for the Kochi Evening Prayer Walk. Effective this Friday, all group check-ins will use aggregated street coverage totals so individual GPS trails remain strictly private.",
      "Here's a brief summary of the key updates:",
      "Our local fellowship has added 3 new prayer checkpoints along Marine Drive and Fort Kochi, bringing total capacity to 160 walkers.",
      "All new coordinators have completed the privacy-first walkthrough and confirmed zero public sharing of personal prayer notes.",
      "Have a wonderful day.",
    ],
    callout: {
      title: "Pilot 1 Attendance & Route Check-In Ready",
      badge: "PILOT 1",
      description:
        "Review live walker capacity, church group check-ins, and street coverage metrics in the attendance console.",
      meta: "160 walkers",
      actionLabel: "Open Attendance",
      actionHref: "/admin/attendance",
    },
    attachments: [
      { name: "kochi-walk-brief.pdf", size: "200 KB" },
      { name: "privacy-confirmation.docx", size: "122 KB" },
      { name: "overview.docx", size: "990 KB" },
    ],
    replies: [],
  },
  {
    id: "mail-3",
    category: "churches",
    group: "today",
    senderName: "Hill Country Chapel",
    senderEmail: "walks@hillcountryaustin.org",
    avatarGradient: "from-orange-400 via-pink-500 to-purple-600",
    time: "12:45",
    fullTimestamp: "Dec 23, 2026, 12:45",
    subject: "Heads Up: Austin Unity Mile registration is nearing capacity.",
    preview:
      "We currently have 118 confirmed walkers out of 120 slots for Saturday morning...",
    unread: true,
    starred: false,
    tags: ["AUSTIN", "CAPACITY"],
    to: "daniel@revivalsteps.com",
    cc: [],
    paragraphs: [
      "Hi Daniel,",
      "Austin Unity Mile is at 118/120 confirmed walkers. Should we expand the group cap to 150 or open a second morning wave?",
      "Let us know what works best for the Pilot 1 telemetry window.",
    ],
    replies: [],
  },
  {
    id: "mail-4",
    category: "updates",
    group: "today",
    senderName: "Mitte Prayer Network",
    senderEmail: "berlin@mitteprayer.de",
    avatarGradient: "from-violet-400 via-purple-500 to-indigo-600",
    time: "08:20",
    fullTimestamp: "Dec 23, 2026, 08:20",
    subject: "Notification: Weekly scripture & city walk digest published.",
    preview:
      "Your Berlin coordinator group has synced 42 completed walks and 19 prayer notes...",
    unread: false,
    starred: false,
    tags: ["BERLIN", "DIGEST"],
    to: "daniel@revivalsteps.com",
    cc: [],
    paragraphs: [
      "Hello team,",
      "Our weekly Berlin digest has been published. 42 walks were logged this week with 94% on-time group check-ins.",
      "Attached is the summary PDF for your records.",
    ],
    attachments: [{ name: "berlin-digest-w51.pdf", size: "310 KB" }],
    replies: [],
  },
  {
    id: "mail-5",
    category: "prayer",
    group: "yesterday",
    senderName: "Empowerment Team",
    senderEmail: "prayer@revivalsteps.com",
    avatarGradient: "from-amber-300 via-pink-400 to-purple-500",
    time: "15:25",
    fullTimestamp: "Dec 22, 2026, 15:25",
    subject: "Prayer Request: New campus walk coordinators in Manchester.",
    preview:
      "Three university fellowships reached out asking to join Pilot 1 in January...",
    unread: false,
    starred: false,
    tags: ["UK", "ONBOARDING"],
    to: "daniel@revivalsteps.com",
    cc: [],
    paragraphs: [
      "Hi Daniel,",
      "Three university prayer groups in Manchester submitted requests to join the January cohort. Please review their coordinator contacts when you have a moment.",
    ],
    replies: [],
  },
  {
    id: "mail-6",
    category: "churches",
    group: "yesterday",
    senderName: "Harbor Light Fellowship",
    senderEmail: "lead@harborlight.org",
    avatarGradient: "from-sky-400 via-amber-300 to-orange-400",
    time: "14:30",
    fullTimestamp: "Dec 22, 2026, 14:30",
    subject: "Reminder: Quarterly church leader sync is this Thursday.",
    preview:
      "Please confirm if you'd like us to walk through the new subscriber export flow...",
    unread: false,
    starred: true,
    tags: ["SYNC", "LEADERS"],
    to: "daniel@revivalsteps.com",
    cc: [],
    paragraphs: [
      "Hey Daniel,",
      "Quick reminder that our quarterly church leader call is scheduled for Thursday at 15:00 UTC. We'd love a 5-minute walkthrough of the admin subscriber filters.",
    ],
    attachments: [{ name: "agenda-thursday.docx", size: "84 KB" }],
    replies: [],
  },
  {
    id: "mail-7",
    category: "updates",
    group: "yesterday",
    senderName: "RevivalStep Privacy",
    senderEmail: "privacy@revivalsteps.com",
    avatarGradient: "from-emerald-400 via-teal-500 to-sky-500",
    time: "11:50",
    fullTimestamp: "Dec 22, 2026, 11:50",
    subject: "Update: GDPR & route-encryption audit completed.",
    preview:
      "All personal route coordinates remain encrypted at rest with zero public exposure...",
    unread: true,
    starred: false,
    tags: ["SECURITY", "AUDIT"],
    to: "daniel@revivalsteps.com",
    cc: [],
    paragraphs: [
      "Hi Daniel,",
      "Our scheduled Q4 privacy audit passed with zero findings. Personal walk trails and private prayer journal entries remain strictly isolated per user.",
    ],
    replies: [],
  },
];

const CATEGORY_TABS: { id: MailCategory; label: string }[] = [
  { id: "all", label: "Primary" },
  { id: "churches", label: "Church Pilots" },
  { id: "prayer", label: "Prayer Requests" },
  { id: "updates", label: "Updates" },
];

export default function AdminContactPage() {
  const [messages, setMessages] = useState<InboxMessage[]>(INITIAL_MESSAGES);
  const [activeCategory, setActiveCategory] = useState<MailCategory>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [unreadOnly, setUnreadOnly] = useState(false);
  const [selectedId, setSelectedId] = useState<string>("mail-2");
  const [todayExpanded, setTodayExpanded] = useState(true);
  const [yesterdayExpanded, setYesterdayExpanded] = useState(true);
  const [replyText, setReplyText] = useState("");
  const [toast, setToast] = useState<string | null>(null);

  // Compose modal state
  const [composeOpen, setComposeOpen] = useState(false);
  const [composeTo, setComposeTo] = useState(ADMIN_ACCOUNTS[0]?.email ?? "");
  const [composeSubject, setComposeSubject] = useState("");
  const [composeBody, setComposeBody] = useState("");

  const replyInputRef = useRef<HTMLTextAreaElement | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  const visibleMessages = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return messages.filter((m) => {
      if (m.archived) return false;
      if (activeCategory !== "all" && m.category !== activeCategory) {
        return false;
      }
      if (unreadOnly && !m.unread) return false;
      if (q) {
        const hay =
          `${m.senderName} ${m.senderEmail} ${m.subject} ${m.preview} ${m.tags.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [messages, activeCategory, unreadOnly, searchQuery]);

  const activeMessage = useMemo(
    () =>
      visibleMessages.find((m) => m.id === selectedId) ??
      visibleMessages[0] ??
      null,
    [visibleMessages, selectedId]
  );

  const todayMessages = useMemo(
    () => visibleMessages.filter((m) => m.group === "today"),
    [visibleMessages]
  );
  const yesterdayMessages = useMemo(
    () => visibleMessages.filter((m) => m.group === "yesterday"),
    [visibleMessages]
  );

  const categoryCounts = useMemo(() => {
    const active = messages.filter((m) => !m.archived);
    return {
      all: active.length,
      churches: active.filter((m) => m.category === "churches").length,
      prayer: active.filter((m) => m.category === "prayer").length,
      updates: active.filter((m) => m.category === "updates").length,
    };
  }, [messages]);

  const handleSelectMessage = (id: string) => {
    setSelectedId(id);
    setMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, unread: false } : m))
    );
  };

  const handleToggleStar = (id: string) => {
    setMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, starred: !m.starred } : m))
    );
  };

  const handleToggleRead = (id: string) => {
    setMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, unread: !m.unread } : m))
    );
    showToast("Updated message read status");
  };

  const handleArchive = (id: string) => {
    setMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, archived: true } : m))
    );
    showToast("Message archived");
  };

  const handleStepMessage = (dir: -1 | 1) => {
    if (!activeMessage || visibleMessages.length === 0) return;
    const idx = visibleMessages.findIndex((m) => m.id === activeMessage.id);
    const nextIdx = Math.min(
      visibleMessages.length - 1,
      Math.max(0, idx + dir)
    );
    if (nextIdx !== idx) {
      handleSelectMessage(visibleMessages[nextIdx].id);
    }
  };

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeMessage || !replyText.trim()) {
      showToast("Write a reply before sending");
      return;
    }
    const newReply: InboxReply = {
      id: `rep-${Date.now()}`,
      sender: "Daniel Carter (You)",
      email: "daniel@revivalsteps.com",
      time: "Just now",
      body: replyText.trim(),
    };
    setMessages((prev) =>
      prev.map((m) =>
        m.id === activeMessage.id
          ? { ...m, replies: [...m.replies, newReply] }
          : m
      )
    );
    setReplyText("");
    showToast(`Reply sent to ${activeMessage.senderName}`);
  };

  const handleComposeSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!composeTo.trim() || !composeSubject.trim() || !composeBody.trim()) {
      showToast("Please fill recipient, subject, and message");
      return;
    }
    const created: InboxMessage = {
      id: `mail-${Date.now()}`,
      category: "primary",
      group: "today",
      senderName: composeTo.split("@")[0] || "Coordinator",
      senderEmail: composeTo.trim(),
      avatarGradient: "from-indigo-400 via-sky-400 to-emerald-400",
      time: "Just now",
      fullTimestamp: "Dec 23, 2026, Just now",
      subject: composeSubject.trim(),
      preview: composeBody.trim(),
      unread: false,
      starred: false,
      tags: ["OUTBOUND"],
      to: composeTo.trim(),
      cc: [],
      paragraphs: [composeBody.trim()],
      replies: [],
    };
    setMessages((prev) => [created, ...prev]);
    setSelectedId(created.id);
    setComposeOpen(false);
    setComposeSubject("");
    setComposeBody("");
    showToast(`Message sent to ${composeTo.trim()}`);
  };

  const currentIdx = activeMessage
    ? visibleMessages.findIndex((m) => m.id === activeMessage.id) + 1
    : 0;

  return (
    <AdminShell
      title="Contact Inbox"
      subtitle="All inbox · RevivalStep Coordinators & Church Pilots"
      titleActions={
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setMessages(INITIAL_MESSAGES);
              showToast("Synced latest coordinator messages");
            }}
            aria-label="Refresh inbox"
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#121217] text-zinc-400 transition hover:bg-[#1e1e26] hover:text-white"
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setComposeOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#1e1e26] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#2a2a36]"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            New Message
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
      <div className="mt-5 overflow-hidden rounded-[24px] bg-[#08080b] p-4 sm:p-5">
        {/* Category Tabs & Pagination Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
          <div className="flex flex-wrap items-center gap-1.5">
            {CATEGORY_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              const count =
                tab.id === "all"
                  ? categoryCounts.all
                  : tab.id === "churches"
                    ? categoryCounts.churches
                    : tab.id === "prayer"
                      ? categoryCounts.prayer
                      : categoryCounts.updates;

              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveCategory(tab.id)}
                  className={`inline-flex items-center gap-2 rounded-xl px-3 py-1.5 text-xs font-medium transition ${
                    isActive
                      ? "bg-[#1e1e26] text-white"
                      : "bg-[#101014] text-zinc-400 hover:bg-[#16161c] hover:text-zinc-200"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`rounded-md px-1.5 py-0.5 text-[10px] font-semibold tabular-nums ${
                      isActive
                        ? "bg-white/10 text-zinc-200"
                        : "bg-[#18181f] text-zinc-500"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 text-xs text-zinc-500">
            <span className="tabular-nums">
              {visibleMessages.length > 0
                ? `${currentIdx}–${visibleMessages.length} of ${visibleMessages.length}`
                : "0 of 0"}
            </span>
            <button
              type="button"
              onClick={() => setUnreadOnly((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-medium transition ${
                unreadOnly
                  ? "bg-[#1e1e26] text-white"
                  : "bg-[#121217] text-zinc-400 hover:bg-[#18181f] hover:text-zinc-200"
              }`}
            >
              <Filter className="h-3.5 w-3.5" aria-hidden="true" />
              {unreadOnly ? "Unread" : "Filter"}
            </button>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => handleStepMessage(-1)}
                aria-label="Previous message"
                className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#121217] text-zinc-400 transition hover:bg-[#1e1e26] hover:text-white"
              >
                <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => handleStepMessage(1)}
                aria-label="Next message"
                className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#121217] text-zinc-400 transition hover:bg-[#1e1e26] hover:text-white"
              >
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Master-Detail Split Inbox */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[360px_minmax(0,1fr)]">
          {/* Left Pane: Search + Grouped Message List */}
          <aside className="flex flex-col rounded-2xl bg-[#0c0c10] p-3">
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search from mails..."
                className="w-full rounded-xl bg-[#121217] py-2 pl-9 pr-3 text-xs text-white placeholder:text-zinc-500 focus:bg-[#16161d] focus:outline-none"
              />
            </div>

            <div className="mt-3 max-h-[650px] space-y-4 overflow-y-auto pr-0.5">
              {/* Today Group */}
              {todayMessages.length > 0 && (
                <div>
                  <button
                    type="button"
                    onClick={() => setTodayExpanded((prev) => !prev)}
                    className="flex w-full items-center justify-between px-1.5 py-1 text-[11px] font-medium text-zinc-400 hover:text-white"
                  >
                    <span>Today</span>
                    <span className="inline-flex items-center gap-1.5 text-zinc-500">
                      <Mail className="h-3 w-3" aria-hidden="true" />
                      {todayMessages.length}
                      {todayExpanded ? (
                        <ChevronUp className="h-3 w-3" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-3 w-3" aria-hidden="true" />
                      )}
                    </span>
                  </button>

                  {todayExpanded && (
                    <div className="mt-1.5 space-y-2">
                      {todayMessages.map((msg) => {
                        const isSelected = activeMessage?.id === msg.id;
                        return (
                          <button
                            key={msg.id}
                            type="button"
                            onClick={() => handleSelectMessage(msg.id)}
                            className={`w-full rounded-2xl p-3 text-left transition ${
                              isSelected
                                ? "bg-[#1a1a22]"
                                : "bg-[#101015] hover:bg-[#15151c]"
                            }`}
                          >
                            <div className="flex items-start gap-2.5">
                              <span
                                className={`mt-0.5 h-7 w-7 shrink-0 rounded-full bg-gradient-to-br ${msg.avatarGradient}`}
                                aria-hidden="true"
                              />
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center justify-between gap-2">
                                  <span className="truncate text-xs font-semibold text-white">
                                    {msg.senderName}
                                  </span>
                                  <span className="inline-flex shrink-0 items-center gap-1.5 text-[10px] text-zinc-500 tabular-nums">
                                    {msg.unread && (
                                      <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
                                    )}
                                    {msg.time}
                                  </span>
                                </div>
                                <p className="mt-0.5 truncate text-[12px] font-medium text-zinc-200">
                                  {msg.subject}
                                </p>
                                <p className="mt-0.5 truncate text-[11px] text-zinc-500">
                                  {msg.preview}
                                </p>
                                {msg.tags.length > 0 && (
                                  <div className="mt-2 flex flex-wrap gap-1">
                                    {msg.tags.map((tag) => (
                                      <span
                                        key={tag}
                                        className="rounded-md bg-[#1f1f29] px-1.5 py-0.5 text-[9px] font-semibold tracking-wide text-zinc-400"
                                      >
                                        {tag}
                                      </span>
                                    ))}
                                  </div>
                                )}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              {/* Yesterday Group */}
              {yesterdayMessages.length > 0 && (
                <div>
                  <button
                    type="button"
                    onClick={() => setYesterdayExpanded((prev) => !prev)}
                    className="flex w-full items-center justify-between px-1.5 py-1 text-[11px] font-medium text-zinc-400 hover:text-white"
                  >
                    <span>Yesterday</span>
                    <span className="inline-flex items-center gap-1.5 text-zinc-500">
                      <Mail className="h-3 w-3" aria-hidden="true" />
                      {yesterdayMessages.length}
                      {yesterdayExpanded ? (
                        <ChevronUp className="h-3 w-3" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-3 w-3" aria-hidden="true" />
                      )}
                    </span>
                  </button>

                  {yesterdayExpanded && (
                    <div className="mt-1.5 space-y-2">
                      {yesterdayMessages.map((msg) => {
                        const isSelected = activeMessage?.id === msg.id;
                        return (
                          <button
                            key={msg.id}
                            type="button"
                            onClick={() => handleSelectMessage(msg.id)}
                            className={`w-full rounded-2xl p-3 text-left transition ${
                              isSelected
                                ? "bg-[#1a1a22]"
                                : "bg-[#101015] hover:bg-[#15151c]"
                            }`}
                          >
                            <div className="flex items-start gap-2.5">
                              <span
                                className={`mt-0.5 h-7 w-7 shrink-0 rounded-full bg-gradient-to-br ${msg.avatarGradient}`}
                                aria-hidden="true"
                              />
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center justify-between gap-2">
                                  <span className="truncate text-xs font-semibold text-white">
                                    {msg.senderName}
                                  </span>
                                  <span className="inline-flex shrink-0 items-center gap-1.5 text-[10px] text-zinc-500 tabular-nums">
                                    {msg.unread && (
                                      <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
                                    )}
                                    {msg.time}
                                  </span>
                                </div>
                                <p className="mt-0.5 truncate text-[12px] font-medium text-zinc-200">
                                  {msg.subject}
                                </p>
                                <p className="mt-0.5 truncate text-[11px] text-zinc-500">
                                  {msg.preview}
                                </p>
                                {msg.tags.length > 0 && (
                                  <div className="mt-2 flex flex-wrap gap-1">
                                    {msg.tags.map((tag) => (
                                      <span
                                        key={tag}
                                        className="rounded-md bg-[#1f1f29] px-1.5 py-0.5 text-[9px] font-semibold tracking-wide text-zinc-400"
                                      >
                                        {tag}
                                      </span>
                                    ))}
                                  </div>
                                )}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              {visibleMessages.length === 0 && (
                <div className="rounded-2xl bg-[#101015] px-4 py-12 text-center text-xs text-zinc-500">
                  No messages match your filter.
                </div>
              )}
            </div>
          </aside>

          {/* Right Pane: Reading View + Inline Reply Composer */}
          <section className="flex flex-col justify-between rounded-2xl bg-[#0c0c10] p-4 sm:p-6">
            {activeMessage ? (
              <>
                <div>
                  {/* Reading Action Toolbar */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => handleArchive(activeMessage.id)}
                        title="Archive"
                        aria-label="Archive message"
                        className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#121217] text-zinc-400 transition hover:bg-[#1e1e26] hover:text-white"
                      >
                        <Archive className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => showToast("Flagged for coordinator review")}
                        title="Flag"
                        aria-label="Flag message"
                        className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#121217] text-zinc-400 transition hover:bg-[#1e1e26] hover:text-white"
                      >
                        <Flag className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleArchive(activeMessage.id)}
                        title="Delete"
                        aria-label="Delete message"
                        className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#121217] text-zinc-400 transition hover:bg-[#1e1e26] hover:text-rose-400"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleToggleRead(activeMessage.id)}
                        title="Toggle read/unread"
                        aria-label="Toggle read/unread"
                        className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#121217] text-zinc-400 transition hover:bg-[#1e1e26] hover:text-white"
                      >
                        <MailOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => handleToggleStar(activeMessage.id)}
                        title="Star message"
                        aria-label="Star message"
                        className={`flex h-8 w-8 items-center justify-center rounded-lg bg-[#121217] transition hover:bg-[#1e1e26] ${
                          activeMessage.starred
                            ? "text-amber-400"
                            : "text-zinc-400 hover:text-white"
                        }`}
                      >
                        <Star
                          className={`h-3.5 w-3.5 ${
                            activeMessage.starred ? "fill-amber-400" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      <button
                        type="button"
                        onClick={() => replyInputRef.current?.focus()}
                        title="Reply"
                        aria-label="Reply"
                        className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#121217] text-zinc-400 transition hover:bg-[#1e1e26] hover:text-white"
                      >
                        <CornerUpLeft className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          showToast(`Forwarded "${activeMessage.subject}"`)
                        }
                        title="Forward"
                        aria-label="Forward"
                        className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#121217] text-zinc-400 transition hover:bg-[#1e1e26] hover:text-white"
                      >
                        <CornerUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => showToast("Copied message thread link")}
                        title="More options"
                        aria-label="More options"
                        className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#121217] text-zinc-400 transition hover:bg-[#1e1e26] hover:text-white"
                      >
                        <MoreHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {/* Sender & Recipients Header */}
                  <div className="flex flex-wrap items-start justify-between gap-3 pt-2">
                    <div className="flex items-center gap-3">
                      <span
                        className={`h-10 w-10 shrink-0 rounded-full bg-gradient-to-br ${activeMessage.avatarGradient}`}
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-sm font-semibold text-white">
                          {activeMessage.senderName}
                        </p>
                        <p className="text-xs text-zinc-500">
                          {activeMessage.senderEmail}
                        </p>
                      </div>
                    </div>
                    <span className="text-[11px] text-zinc-500 tabular-nums">
                      {activeMessage.fullTimestamp}
                    </span>
                  </div>

                  <h2 className="mt-5 text-lg font-semibold tracking-tight text-white">
                    {activeMessage.subject}
                  </h2>

                  <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-zinc-500">
                    <span>To</span>
                    <span className="rounded-full bg-[#14141a] px-2.5 py-0.5 text-[11px] text-zinc-300">
                      {activeMessage.to}
                    </span>
                    {activeMessage.cc.length > 0 && (
                      <>
                        <span className="ml-1">Cc</span>
                        {activeMessage.cc.map((person) => (
                          <span
                            key={person.email}
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#14141a] px-2.5 py-0.5 text-[11px] text-zinc-300"
                          >
                            <span
                              className={`h-3.5 w-3.5 rounded-full bg-gradient-to-br ${person.gradient}`}
                              aria-hidden="true"
                            />
                            {person.email}
                          </span>
                        ))}
                      </>
                    )}
                  </div>

                  {/* Message Body */}
                  <div className="mt-6 space-y-3.5 text-[13px] leading-relaxed text-zinc-300">
                    {activeMessage.paragraphs.map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </div>

                  {/* Highlighted Callout Card (like reference mid-body card) */}
                  {activeMessage.callout && (
                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#121218] p-4">
                      <div className="max-w-md">
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-semibold text-white">
                            {activeMessage.callout.title}
                          </p>
                          <span className="rounded-md bg-[#1f1f29] px-1.5 py-0.5 text-[10px] font-semibold text-zinc-300">
                            {activeMessage.callout.badge}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-zinc-400">
                          {activeMessage.callout.description}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-medium text-zinc-400 tabular-nums">
                          {activeMessage.callout.meta}
                        </span>
                        <Link
                          href={activeMessage.callout.actionHref}
                          className="rounded-xl bg-[#1e1e26] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#2a2a36]"
                        >
                          {activeMessage.callout.actionLabel}
                        </Link>
                      </div>
                    </div>
                  )}

                  {/* Attachments */}
                  {activeMessage.attachments &&
                    activeMessage.attachments.length > 0 && (
                      <div className="mt-6 flex flex-wrap gap-2.5">
                        {activeMessage.attachments.map((file) => (
                          <button
                            key={file.name}
                            type="button"
                            onClick={() =>
                              showToast(`Downloading ${file.name} (${file.size})`)
                            }
                            className="flex items-center gap-2.5 rounded-xl bg-[#121218] px-3 py-2 text-left transition hover:bg-[#1a1a22]"
                          >
                            <FileText
                              className="h-4 w-4 shrink-0 text-zinc-400"
                              aria-hidden="true"
                            />
                            <div>
                              <p className="text-xs font-medium text-zinc-200">
                                {file.name}
                              </p>
                              <p className="text-[10px] text-zinc-500">
                                {file.size}
                              </p>
                            </div>
                          </button>
                        ))}
                      </div>
                    )}

                  {/* Thread Replies */}
                  {activeMessage.replies.length > 0 && (
                    <div className="mt-6 space-y-3">
                      {activeMessage.replies.map((rep) => (
                        <div
                          key={rep.id}
                          className="rounded-2xl bg-[#121218] p-4"
                        >
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-semibold text-white">
                              {rep.sender}
                            </span>
                            <span className="text-[11px] text-zinc-500">
                              {rep.time}
                            </span>
                          </div>
                          <p className="mt-2 text-[13px] leading-relaxed text-zinc-300">
                            {rep.body}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Inline Reply Composer */}
                <form
                  onSubmit={handleSendReply}
                  className="mt-8 rounded-2xl bg-[#111116] p-4"
                >
                  <div className="flex items-center justify-between gap-2 pb-3">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="h-7 w-7 rounded-full bg-gradient-to-br from-indigo-400 to-sky-500"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-xs font-semibold text-white">You</p>
                        <p className="text-[11px] text-zinc-500">
                          daniel@revivalsteps.com
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setComposeOpen(true)}
                      title="Open full composer"
                      aria-label="Open full composer"
                      className="flex h-7 w-7 items-center justify-center rounded-lg text-zinc-500 transition hover:bg-[#1e1e26] hover:text-white"
                    >
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <textarea
                    ref={replyInputRef}
                    rows={3}
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    placeholder={`Reply to ${activeMessage.senderName}...`}
                    className="w-full resize-none rounded-xl bg-[#0c0c10] px-3.5 py-2.5 text-[13px] text-white placeholder:text-zinc-500 focus:outline-none"
                  />

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1 text-zinc-500">
                      {[
                        { icon: Bold, label: "Bold" },
                        { icon: Italic, label: "Italic" },
                        { icon: Underline, label: "Underline" },
                        { icon: List, label: "List" },
                        { icon: Link2, label: "Insert link" },
                        { icon: Paperclip, label: "Attach file" },
                      ].map((tool) => {
                        const Icon = tool.icon;
                        return (
                          <button
                            key={tool.label}
                            type="button"
                            onClick={() => showToast(`${tool.label} applied`)}
                            aria-label={tool.label}
                            className="flex h-7 w-7 items-center justify-center rounded-lg transition hover:bg-[#1e1e26] hover:text-zinc-200"
                          >
                            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex items-center gap-2">
                      {replyText && (
                        <button
                          type="button"
                          onClick={() => setReplyText("")}
                          className="rounded-xl bg-[#16161d] px-3 py-1.5 text-xs font-medium text-zinc-400 transition hover:bg-[#1e1e26] hover:text-white"
                        >
                          Discard
                        </button>
                      )}
                      <button
                        type="submit"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#1e1e26] px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-[#2a2a36]"
                      >
                        <Send className="h-3 w-3" aria-hidden="true" />
                        Reply
                      </button>
                    </div>
                  </div>
                </form>
              </>
            ) : (
              <div className="flex min-h-[420px] flex-col items-center justify-center text-center text-xs text-zinc-500">
                <Forward className="mb-2 h-6 w-6 text-zinc-600" />
                Select a message from the left inbox list to read or reply.
              </div>
            )}
          </section>
        </div>
      </div>

      {/* Compose New Coordinator Message Modal */}
      <AdminModal
        open={composeOpen}
        onClose={() => setComposeOpen(false)}
        title="New Coordinator Message"
        subtitle="Send an update to any RevivalStep pilot church or team lead."
      >
        <form onSubmit={handleComposeSend} className="space-y-4">
          <div>
            <label
              htmlFor="compose-to"
              className="block text-xs font-medium text-zinc-300"
            >
              Recipient Email
            </label>
            <input
              id="compose-to"
              type="email"
              value={composeTo}
              onChange={(e) => setComposeTo(e.target.value)}
              placeholder="coordinator@church.org"
              className="mt-1.5 w-full rounded-xl bg-[#121217] px-3.5 py-2.5 text-xs text-white placeholder:text-zinc-500 focus:outline-none"
            />
          </div>
          <div>
            <label
              htmlFor="compose-subject"
              className="block text-xs font-medium text-zinc-300"
            >
              Subject
            </label>
            <input
              id="compose-subject"
              type="text"
              value={composeSubject}
              onChange={(e) => setComposeSubject(e.target.value)}
              placeholder="e.g. Pilot 1 Saturday Walk Briefing"
              className="mt-1.5 w-full rounded-xl bg-[#121217] px-3.5 py-2.5 text-xs text-white placeholder:text-zinc-500 focus:outline-none"
            />
          </div>
          <div>
            <label
              htmlFor="compose-body"
              className="block text-xs font-medium text-zinc-300"
            >
              Message
            </label>
            <textarea
              id="compose-body"
              rows={4}
              value={composeBody}
              onChange={(e) => setComposeBody(e.target.value)}
              placeholder="Write your message..."
              className="mt-1.5 w-full resize-none rounded-xl bg-[#121217] px-3.5 py-2.5 text-xs text-white placeholder:text-zinc-500 focus:outline-none"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setComposeOpen(false)}
              className="rounded-xl bg-[#141419] px-4 py-2 text-xs font-medium text-zinc-400 transition hover:bg-[#1e1e26] hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#1e1e26] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#2a2a36]"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              Send Message
            </button>
          </div>
        </form>
      </AdminModal>
    </AdminShell>
  );
}
