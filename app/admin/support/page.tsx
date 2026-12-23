"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CalendarDays,
  Check,
  Copy,
  Database,
  GitBranch,
  ListTodo,
  Mail,
  MessageSquare,
  Play,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { DEMO_TICKETS, type SupportTicket } from "@/lib/admin-demo-data";
import {
  SUPPORT_ARTICLES,
  SUPPORT_DOC_GROUPS,
  type SupportDocArticle,
} from "@/lib/support-docs-data";

export default function AdminSupportPage() {
  const [docSearch, setDocSearch] = useState("");
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(
    null,
  );
  const [showContact, setShowContact] = useState(false);
  const [subject, setSubject] = useState("");
  const [category, setCategory] = useState("General Question");
  const [message, setMessage] = useState("");
  const [copiedDiag, setCopiedDiag] = useState(false);
  const [copiedSnippet, setCopiedSnippet] = useState(false);
  const [tickets, setTickets] = useState<SupportTicket[]>(DEMO_TICKETS);
  const [sentNotice, setSentNotice] = useState(false);

  const activeArticle: SupportDocArticle | null = useMemo(
    () => SUPPORT_ARTICLES.find((a) => a.id === selectedArticleId) ?? null,
    [selectedArticleId],
  );

  const filteredArticlesByGroup = useMemo(() => {
    const q = docSearch.trim().toLowerCase();
    return SUPPORT_DOC_GROUPS.map((group) => ({
      group,
      items: SUPPORT_ARTICLES.filter(
        (a) =>
          a.group === group &&
          (!q ||
            a.title.toLowerCase().includes(q) ||
            a.subtitle.toLowerCase().includes(q) ||
            a.intro.toLowerCase().includes(q)),
      ),
    })).filter((g) => g.items.length > 0);
  }, [docSearch]);

  function handleCopyDiagnostics() {
    const bundle = [
      "Workspace: RevivalStep",
      "Admin Email: daniel@revivalsteps.com",
      "Pilot Year: 2026-2027",
      "Postgres Tables: 6",
      "FK Relations: 5",
      "MCP Mode: Read-Only (Private Notes Excluded)",
    ].join("\n");
    navigator.clipboard?.writeText(bundle);
    setCopiedDiag(true);
    window.setTimeout(() => setCopiedDiag(false), 1800);
  }

  function handleSubmitTicket(e: React.FormEvent) {
    e.preventDefault();
    if (!subject.trim() || !message.trim()) return;
    const next: SupportTicket = {
      id: `SUP-${413 + tickets.length}`,
      subject: subject.trim(),
      requesterName: "Daniel Mathews",
      requesterEmail: "daniel@revivalsteps.com",
      church: "RevivalStep Core",
      category: "Route Privacy",
      priority: "Medium",
      status: "Open",
      assignedTo: "Hannah Brooks",
      updatedAt: "Just now",
      messages: [
        {
          sender: "User",
          author: "Daniel Mathews",
          time: "Just now",
          body: `[${category}] ${message.trim()}`,
        },
      ],
    };
    setTickets((prev) => [next, ...prev]);
    setSubject("");
    setMessage("");
    setSentNotice(true);
    window.setTimeout(() => setSentNotice(false), 2400);
  }

  return (
    <AdminShell
      title="Support & Docs"
      subtitle="RevivalStep documentation, diagnostics, and coordinator support inbox"
    >
      <div className="overflow-hidden rounded-[24px] bg-[#101013]">
        {/* Mobile/Tablet Docs Quick Bar */}
        <div className="flex items-center justify-between gap-2 bg-[#0c0c10] px-4 py-2.5 lg:hidden">
          <button
            type="button"
            onClick={() => {
              setSelectedArticleId(null);
              setShowContact(false);
            }}
            className="cursor-pointer text-xs font-bold text-white"
          >
            RevivalStep Docs
          </button>
          <select
            aria-label="Jump to documentation topic"
            value={showContact ? "__contact__" : selectedArticleId ?? ""}
            onChange={(e) => {
              const val = e.target.value;
              if (val === "__contact__") {
                setShowContact(true);
              } else if (!val) {
                setSelectedArticleId(null);
                setShowContact(false);
              } else {
                setSelectedArticleId(val);
                setShowContact(false);
              }
            }}
            className="max-w-[210px] rounded-lg bg-[#16161c] px-2.5 py-1 text-xs font-medium text-zinc-200 focus:outline-none"
          >
            <option value="">Support Home</option>
            {SUPPORT_ARTICLES.map((a) => (
              <option key={a.id} value={a.id}>
                {a.title}
              </option>
            ))}
            <option value="__contact__">Contact Coordinator</option>
          </select>
        </div>

        {/* Two-Column DOKS-Style Support & Docs Layout */}
        <div className="grid min-h-[calc(100vh-200px)] grid-cols-1 lg:min-h-[760px] lg:grid-cols-[250px_minmax(0,1fr)]">
          {/* Left Docs Sidebar (Desktop) */}
          <aside className="hidden bg-[#0b0b0f] p-5 lg:block">
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  setSelectedArticleId(null);
                  setShowContact(false);
                }}
                className="cursor-pointer text-left text-xs font-bold text-white hover:text-blue-300"
              >
                RevivalStep Docs
              </button>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                6t
              </span>
            </div>

            <div className="relative mt-3.5">
              <Search
                className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500"
                aria-hidden="true"
              />
              <input
                type="text"
                value={docSearch}
                onChange={(e) => setDocSearch(e.target.value)}
                placeholder="Search docs..."
                className="w-full rounded-xl bg-[#14141a] py-1.5 pr-2.5 pl-8 text-xs text-white placeholder:text-zinc-500 focus:outline-none"
              />
            </div>

            <nav className="mt-5 space-y-5" aria-label="Support documentation">
              {filteredArticlesByGroup.map(({ group, items }) => (
                <div key={group}>
                  <p className="px-2 text-[11px] font-semibold text-zinc-400">
                    {group}
                  </p>
                  <ul className="mt-1.5 space-y-0.5">
                    {items.map((item) => {
                      const active =
                        selectedArticleId === item.id && !showContact;
                      return (
                        <li key={item.id}>
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedArticleId(item.id);
                              setShowContact(false);
                            }}
                            className={`w-full cursor-pointer rounded-lg px-2 py-1.5 text-left text-xs transition ${
                              active
                                ? "bg-[#1e1e26] font-semibold text-white"
                                : "text-zinc-400 hover:bg-white/[0.05] hover:text-white"
                            }`}
                          >
                            {item.title}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </nav>
          </aside>

          {/* Right Main Content */}
          <div className="min-w-0 p-6 sm:p-10">
            {showContact ? (
              /* CONTACT & DIAGNOSTICS + TICKET LIST VIEW */
              <div className="mx-auto max-w-2xl">
                <button
                  type="button"
                  onClick={() => setShowContact(false)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#16161c] px-3 py-1 text-xs font-medium text-zinc-300 hover:bg-[#1e1e26] hover:text-white"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Back to Support Home
                </button>

                <h2 className="mt-6 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  Contact Main Coordinator
                </h2>
                <p className="mt-1.5 text-sm text-zinc-400">
                  Submit a demo ticket or copy diagnostics for{" "}
                  <span className="font-medium text-white">
                    daniel@revivalsteps.com
                  </span>
                  .
                </p>

                <form
                  onSubmit={handleSubmitTicket}
                  className="mt-6 space-y-4 rounded-2xl bg-[#08080b] p-5 sm:p-6"
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-zinc-300">
                        Category
                      </label>
                      <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-full rounded-xl bg-[#14141a] px-3 py-2 text-xs text-white focus:outline-none"
                      >
                        <option value="General Question">
                          General Question
                        </option>
                        <option value="Route Privacy">Route Privacy</option>
                        <option value="Event Check-in">Event Check-in</option>
                        <option value="Database & MCP">Database &amp; MCP</option>
                      </select>
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-zinc-300">
                        Subject
                      </label>
                      <input
                        type="text"
                        required
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="Brief summary of the issue"
                        className="w-full rounded-xl bg-[#14141a] px-3 py-2 text-xs text-white placeholder:text-zinc-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-zinc-300">
                      Details
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Describe what happened or what help you need..."
                      className="w-full rounded-xl bg-[#14141a] px-3 py-2 text-xs text-white placeholder:text-zinc-500 focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <button
                      type="button"
                      onClick={handleCopyDiagnostics}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#16161c] px-4 py-2 text-xs font-semibold text-zinc-200 hover:bg-[#1e1e26]"
                    >
                      {copiedDiag ? (
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="h-3.5 w-3.5 text-zinc-400" />
                      )}
                      {copiedDiag ? "Copied Diagnostics" : "Copy Diagnostics"}
                    </button>

                    <div className="flex items-center gap-2">
                      {sentNotice && (
                        <span className="text-xs text-emerald-400">
                          Ticket added
                        </span>
                      )}
                      <button
                        type="submit"
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#1e1e26] px-5 py-2 text-xs font-semibold text-white hover:bg-[#282834]"
                      >
                        <Send className="h-3.5 w-3.5 text-blue-400" />
                        Submit Ticket
                      </button>
                    </div>
                  </div>
                </form>

                {/* Active Demo Tickets */}
                <div className="mt-6 space-y-2.5">
                  <p className="text-xs font-semibold text-zinc-400">
                    Recent Support Tickets ({tickets.length})
                  </p>
                  {tickets.map((t) => (
                    <div
                      key={t.id}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#08080b] px-4 py-3 text-xs"
                    >
                      <div>
                        <p className="font-medium text-white">
                          <span className="mr-2 font-mono text-blue-400">
                            #{t.id}
                          </span>
                          {t.subject}
                        </p>
                        <p className="mt-0.5 text-[11px] text-zinc-500">
                          {t.requesterName} · {t.church} · {t.updatedAt}
                        </p>
                      </div>
                      <span className="rounded-full bg-[#16161c] px-2.5 py-0.5 text-[10.5px] font-medium text-zinc-300">
                        {t.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ) : activeArticle ? (
              /* SELECTED DOCUMENTATION ARTICLE VIEW */
              <div className="mx-auto max-w-2xl">
                <button
                  type="button"
                  onClick={() => setSelectedArticleId(null)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#16161c] px-3 py-1 text-xs font-medium text-zinc-300 hover:bg-[#1e1e26] hover:text-white"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Back to Support Home
                </button>

                <div className="mt-5 flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#16161c] px-2.5 py-0.5 text-[11px] font-semibold text-blue-300">
                    {activeArticle.group}
                  </span>
                  <span className="text-xs text-zinc-500">
                    {activeArticle.readTime}
                  </span>
                </div>

                <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  {activeArticle.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                  {activeArticle.intro}
                </p>

                <div className="mt-8 space-y-5">
                  {activeArticle.sections.map((sec) => (
                    <section
                      key={sec.heading}
                      className="rounded-2xl bg-[#08080b] p-5"
                    >
                      <h3 className="text-base font-semibold text-white">
                        {sec.heading}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-zinc-300 sm:text-[13px]">
                        {sec.body}
                      </p>
                      {sec.bullets && (
                        <ul className="mt-3 space-y-1.5 text-xs text-zinc-400">
                          {sec.bullets.map((b, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                      {sec.code && (
                        <div className="mt-3 rounded-xl bg-[#101015] p-3">
                          <div className="mb-1.5 flex items-center justify-between">
                            <span className="text-[10.5px] font-semibold text-zinc-500">
                              Example
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                navigator.clipboard?.writeText(sec.code!);
                                setCopiedSnippet(true);
                                window.setTimeout(
                                  () => setCopiedSnippet(false),
                                  1500,
                                );
                              }}
                              className="inline-flex cursor-pointer items-center gap-1 rounded-md bg-[#16161c] px-2 py-0.5 text-[10.5px] font-semibold text-zinc-300 hover:bg-[#1e1e26]"
                            >
                              <Copy className="h-3 w-3" />
                              {copiedSnippet ? "Copied" : "Copy"}
                            </button>
                          </div>
                          <pre className="overflow-x-auto text-[11.5px] leading-relaxed text-zinc-200">
                            <code>{sec.code}</code>
                          </pre>
                        </div>
                      )}
                      {sec.tip && (
                        <p className="mt-3 text-[11.5px] text-zinc-400">
                          <span className="font-semibold text-white">Tip:</span>{" "}
                          {sec.tip}
                        </p>
                      )}
                    </section>
                  ))}
                </div>

                {activeArticle.relatedHref && (
                  <div className="mt-7 flex items-center justify-between rounded-2xl bg-[#08080b] px-5 py-4">
                    <span className="text-xs font-medium text-zinc-300">
                      Ready to configure this in your workspace?
                    </span>
                    <Link
                      href={activeArticle.relatedHref}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#1e1e26] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#282834]"
                    >
                      {activeArticle.relatedLabel}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                )}
              </div>
            ) : (
              /* SUPPORT HOME (DOKS CLONE IN DARK THEME) */
              <div className="mx-auto max-w-4xl">
                {/* Hero Header with soft dark grid */}
                <div
                  className="rounded-[20px] bg-[#08080b] px-5 py-8 sm:px-8 sm:py-10"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle at 50% 0%, rgba(0, 21, 255, 0.22), transparent 70%), linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px)",
                    backgroundSize: "100% 100%, 32px 32px, 32px 32px",
                  }}
                >
                  <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                    Documentation &amp; Support
                  </h2>
                  <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-zinc-400">
                    Welcome to RevivalStep Support. Learn how church pilot
                    groups, route privacy, attendance check-ins, and read-only
                    MCP tools work together.
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setSelectedArticleId("getting-started")}
                      className="cursor-pointer rounded-full bg-[#1e1e26] px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-[#282834]"
                    >
                      Quickstart guide
                    </button>
                    <button
                      type="button"
                      onClick={handleCopyDiagnostics}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#14141a] px-4 py-1.5 text-xs font-semibold text-zinc-200 transition hover:bg-[#1c1c24]"
                    >
                      {copiedDiag ? (
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="h-3.5 w-3.5 text-zinc-400" />
                      )}
                      {copiedDiag ? "Copied Diagnostics" : "Copy Diagnostics"}
                    </button>
                  </div>
                </div>

                {/* Popular 3 Gradient Visual Cards */}
                <section className="mt-7">
                  <h3 className="text-sm font-semibold text-white">Popular</h3>
                  <div className="mt-3.5 grid grid-cols-1 gap-5 md:grid-cols-3">
                    <button
                      type="button"
                      onClick={() => setSelectedArticleId("getting-started")}
                      className="group cursor-pointer text-left"
                    >
                      <div className="flex h-32 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0004ff] via-[#0015ff] to-blue-400 transition group-hover:scale-[1.01]">
                        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 text-white backdrop-blur-sm">
                          <Play
                            className="ml-0.5 h-6 w-6 fill-current"
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                      <p className="mt-2.5 text-sm font-semibold text-white group-hover:text-blue-300">
                        Getting started
                      </p>
                      <p className="text-xs text-zinc-400">
                        Start from the beginning
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSelectedArticleId("route-privacy")}
                      className="group cursor-pointer text-left"
                    >
                      <div className="flex h-32 items-center justify-center rounded-2xl bg-gradient-to-br from-[#6d28d9] via-[#8b5cf6] to-indigo-300 transition group-hover:scale-[1.01]">
                        <div className="flex items-center gap-1 text-white/95">
                          <Sparkles className="h-5 w-5 opacity-75" />
                          <Sparkles className="h-8 w-8" />
                          <Sparkles className="h-5 w-5 opacity-75" />
                        </div>
                      </div>
                      <p className="mt-2.5 text-sm font-semibold text-white group-hover:text-blue-300">
                        Route privacy
                      </p>
                      <p className="text-xs text-zinc-400">
                        Private GPS routes &amp; RLS rules
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSelectedArticleId("mcp-database")}
                      className="group cursor-pointer text-left"
                    >
                      <div className="flex h-32 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0f766e] via-[#10b981] to-emerald-300 transition group-hover:scale-[1.01]">
                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/20">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/30">
                            <div className="h-5 w-5 rounded-full bg-white" />
                          </div>
                        </div>
                      </div>
                      <p className="mt-2.5 text-sm font-semibold text-white group-hover:text-blue-300">
                        MCP &amp; database
                      </p>
                      <p className="text-xs text-zinc-400">
                        Read-only AI tools &amp; Postgres
                      </p>
                    </button>
                  </div>
                </section>

                {/* Main Sections 6-Card Grid */}
                <section className="mt-9">
                  <h3 className="text-sm font-semibold text-white">
                    Main sections
                  </h3>
                  <div className="mt-3.5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {[
                      {
                        id: "what-is-revivalstep",
                        title: "Getting started",
                        sub: "Overview & architecture",
                        icon: BookOpen,
                      },
                      {
                        id: "route-privacy",
                        title: "Route privacy",
                        sub: "Private notes & GPS rules",
                        icon: Users,
                      },
                      {
                        id: "attendance-checkin",
                        title: "Attendance & walks",
                        sub: "QR check-in & overrides",
                        icon: CalendarDays,
                      },
                      {
                        id: "subscribers-waitlist",
                        title: "Subscribers",
                        sub: "Waitlist & church pilots",
                        icon: ListTodo,
                      },
                      {
                        id: "mcp-database",
                        title: "MCP & Database",
                        sub: "Live schema & AI clients",
                        icon: Database,
                      },
                      {
                        id: "contact",
                        title: "Contact",
                        sub: "Send a support ticket",
                        icon: MessageSquare,
                      },
                    ].map((tile) => {
                      const Icon = tile.icon;
                      return (
                        <button
                          key={tile.id}
                          type="button"
                          onClick={() => {
                            if (tile.id === "contact") {
                              setShowContact(true);
                            } else {
                              setSelectedArticleId(tile.id);
                            }
                          }}
                          className="group flex cursor-pointer items-center gap-3.5 rounded-2xl bg-[#08080b] p-3.5 text-left transition hover:bg-[#14141c]"
                        >
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#16161c] text-zinc-300 transition group-hover:bg-[#1e1e28] group-hover:text-white">
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <div className="min-w-0">
                            <p className="truncate text-xs font-semibold text-white">
                              {tile.title}
                            </p>
                            <p className="truncate text-[11px] text-zinc-400">
                              {tile.sub}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </section>

                {/* Bottom Quick Diagnostics Strip */}
                <section className="mt-9 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#08080b] px-5 py-4">
                  <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-400">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-white">
                      <ShieldCheck className="h-4 w-4 text-emerald-400" />
                      System Healthy
                    </span>
                    <span>6 Postgres tables · 5 foreign keys</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Link
                      href="/admin/connections"
                      className="inline-flex items-center gap-1 rounded-full bg-[#16161c] px-3 py-1.5 text-xs font-semibold text-zinc-200 hover:bg-[#1e1e26]"
                    >
                      <GitBranch className="h-3.5 w-3.5 text-blue-400" />
                      Connections
                    </Link>
                    <button
                      type="button"
                      onClick={() => setShowContact(true)}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#1e1e26] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#282834]"
                    >
                      <Mail className="h-3.5 w-3.5 text-blue-400" />
                      Contact Support
                    </button>
                  </div>
                </section>
              </div>
            )}
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
