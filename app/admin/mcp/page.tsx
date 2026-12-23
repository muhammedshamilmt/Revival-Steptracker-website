"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Check,
  Copy,
  Lock,
  Plug,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { MCP_ENDPOINT, MCP_PROVIDERS } from "@/lib/mcp-demo-data";

const MARQUEE_CLIENTS = [
  { name: "Antigravity", src: "/icons/google-antigravity-icon.png", invert: false },
  { name: "Cursor", src: "/icons/cursor-ai-code-icon.png", invert: false },
  { name: "Claude", src: "/icons/claude-ai-icon.svg", invert: false },
  { name: "Gemini", src: "/icons/google-gemini-icon.svg", invert: false },
  { name: "ChatGPT", src: "/icons/chatgpt-icon.svg", invert: true },
  { name: "Kimi", src: "/icons/kimi-ai-icon.svg", invert: false },
  { name: "Codex", src: "/icons/codex-icon.svg", invert: false },
];

const MARQUEE_HALF_ONE = [
  ...MARQUEE_CLIENTS,
  ...MARQUEE_CLIENTS,
  ...MARQUEE_CLIENTS,
];

const MARQUEE_HALF_TWO = [
  ...MARQUEE_CLIENTS.slice().reverse(),
  ...MARQUEE_CLIENTS.slice().reverse(),
  ...MARQUEE_CLIENTS.slice().reverse(),
];

export default function AdminMcpPage() {
  const [search, setSearch] = useState("");
  const [copiedUrl, setCopiedUrl] = useState(false);

  const filteredProviders = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return MCP_PROVIDERS;
    return MCP_PROVIDERS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.developer.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q),
    );
  }, [search]);

  function handleCopyEndpoint() {
    navigator.clipboard?.writeText(MCP_ENDPOINT);
    setCopiedUrl(true);
    window.setTimeout(() => setCopiedUrl(false), 1800);
  }

  return (
    <AdminShell
      title="MCP Integrations"
      subtitle="Read-only Model Context Protocol hub for AI assistants with private walk notes blocked"
    >
      <style jsx global>{`
        @keyframes mcpMarqueeLeft {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        @keyframes mcpMarqueeRight {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0%);
          }
        }
        .mcp-marquee-left {
          animation: mcpMarqueeLeft 26s linear infinite;
        }
        .mcp-marquee-right {
          animation: mcpMarqueeRight 28s linear infinite;
        }
      `}</style>

      {/* Main Cloned MCP Hub Container */}
      <div className="overflow-hidden rounded-[24px] bg-[#101013] p-5 sm:p-7">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-zinc-400">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-[#16161c] text-zinc-200">
              <Plug className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="font-medium text-zinc-400">Developer</span>
            <span className="text-zinc-600">/</span>
            <span className="font-semibold text-white">MCP Integrations</span>
          </div>

          <button
            type="button"
            onClick={handleCopyEndpoint}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#16161c] px-3.5 py-1.5 text-xs font-medium text-zinc-200 transition hover:bg-[#1e1e26] hover:text-white"
          >
            {copiedUrl ? (
              <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
            ) : (
              <Copy className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
            )}
            {copiedUrl ? "Copied MCP URL" : "Copy MCP URL"}
          </button>
        </div>

        {/* Hero Box with 2-Row Seamless Infinity Marquee */}
        <div className="relative mt-5 overflow-hidden rounded-[20px] bg-gradient-to-br from-[#0004ff]/30 via-[#0015ff]/15 to-[#0b0d18] py-6">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#0c0e1c] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#0b0d18] to-transparent" />

          {/* Marquee Row 1 */}
          <div className="mcp-marquee-left flex w-max">
            {[...MARQUEE_HALF_ONE, ...MARQUEE_HALF_ONE].map((item, idx) => (
              <div
                key={`r1-${item.name}-${idx}`}
                title={item.name}
                className="mx-2 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#12121a] p-2.5 shadow-sm transition hover:scale-105 hover:bg-[#1a1a26]"
              >
                <img
                  src={item.src}
                  alt={item.name}
                  className={`h-8 w-8 object-contain ${item.invert ? "invert" : ""}`}
                />
              </div>
            ))}
          </div>

          {/* Marquee Row 2 */}
          <div className="mcp-marquee-right mt-3.5 flex w-max">
            {[...MARQUEE_HALF_TWO, ...MARQUEE_HALF_TWO].map((item, idx) => (
              <div
                key={`r2-${item.name}-${idx}`}
                title={item.name}
                className="mx-2 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#12121a] p-2.5 shadow-sm transition hover:scale-105 hover:bg-[#1a1a26]"
              >
                <img
                  src={item.src}
                  alt={item.name}
                  className={`h-8 w-8 object-contain ${item.invert ? "invert" : ""}`}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Heading & Search Row */}
        <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-display text-xl font-semibold tracking-tight text-white sm:text-2xl">
                Browse MCP integrations
              </h2>
              <BadgeCheck
                className="h-5 w-5 fill-[#0015ff] text-[#101013]"
                aria-label="Verified MCP Clients"
              />
            </div>
            <p className="mt-1 max-w-2xl text-xs leading-relaxed text-zinc-400 sm:text-sm">
              Connect AI assistants to query aggregated prayer-walk totals,
              church events, and attendance summaries while keeping private walk
              notes blocked.
            </p>
          </div>

          <div className="relative w-full sm:w-64">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500"
              aria-hidden="true"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search providers..."
              className="w-full rounded-xl bg-[#08080b] py-2 pr-3 pl-9 text-xs text-white placeholder:text-zinc-500 focus:outline-none"
            />
          </div>
        </div>

        {/* 2-Column Provider Cards Grid */}
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {filteredProviders.map((provider) => (
            <Link
              key={provider.id}
              href={`/admin/mcp/${provider.id}`}
              className="group flex flex-col justify-between rounded-2xl bg-[#08080b] p-5 text-left transition hover:bg-[#14141b]"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#16161e] p-2">
                    <img
                      src={provider.iconSrc}
                      alt={provider.name}
                      className="h-7 w-7 object-contain"
                    />
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#16161c] px-2.5 py-0.5 text-[10.5px] font-semibold text-zinc-300 group-hover:bg-[#1a1a24] group-hover:text-blue-300">
                    <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                    {provider.transport}
                  </span>
                </div>

                <h3 className="mt-4 text-sm font-semibold text-white group-hover:text-blue-300">
                  {provider.name}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                  {provider.shortDescription}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between pt-3 text-[11px] font-medium text-zinc-500">
                <span>
                  By {provider.developer} · {provider.category}
                </span>
                <span className="inline-flex items-center gap-1 font-semibold text-blue-400 transition group-hover:translate-x-0.5">
                  Configure
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* How RevivalStep MCP Helps Section (Cloned 2-card showcase) */}
        <section className="mt-10 pt-4">
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#16161c] px-2.5 py-1 text-[11px] font-semibold text-zinc-200">
            <Sparkles className="h-3 w-3 text-blue-400" aria-hidden="true" />
            How RevivalStep MCP Helps
          </span>

          <div className="mt-4 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <h3 className="max-w-lg font-display text-2xl font-semibold leading-tight tracking-tight text-white sm:text-[28px]">
              Work flows better when everything stays connected.
            </h3>
            <p className="max-w-sm text-xs leading-relaxed text-zinc-400">
              RevivalStep MCP removes friction from church pilot coordination
              with simple, read-only tools your AI clients can adapt to any
              workflow.
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Left Card: Organized Workspaces */}
            <div>
              <div className="flex h-[270px] items-center justify-center rounded-[20px] bg-gradient-to-br from-[#1b221e] via-[#141917] to-[#0d100f] p-6 sm:p-8">
                <div className="w-full max-w-[330px] rounded-2xl bg-[#101015] p-4 shadow-md">
                  <div className="flex items-center justify-between pb-3">
                    <div className="flex items-center gap-2 text-xs font-semibold text-white">
                      <span>To-do</span>
                      <span className="h-3 w-3 rounded-full bg-[#1e1e26]" />
                      <span className="text-[11px] text-zinc-400">3</span>
                    </div>
                    <div className="flex -space-x-1.5">
                      {[
                        { label: "G", cls: "bg-emerald-500" },
                        { label: "N", cls: "bg-sky-500" },
                        { label: "H", cls: "bg-amber-500" },
                        { label: "M", cls: "bg-rose-500" },
                      ].map((b) => (
                        <span
                          key={b.label}
                          className={`flex h-5 w-5 items-center justify-center rounded-full text-[9px] font-bold text-white ${b.cls}`}
                        >
                          {b.label}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1.5 pt-1 text-[11.5px]">
                    <div className="flex items-center justify-between rounded-xl bg-[#08080b] px-3 py-2">
                      <span className="font-medium text-zinc-200">
                        Finalize Dawn Walk Route
                      </span>
                      <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                        Completed
                      </span>
                    </div>
                    <div className="flex items-center justify-between rounded-xl bg-[#08080b] px-3 py-2">
                      <span className="font-medium text-zinc-200">
                        QR Check-in Poster Print
                      </span>
                      <span className="rounded-md bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold text-amber-300">
                        Ongoing
                      </span>
                    </div>
                    <div className="flex items-center justify-between rounded-xl bg-[#08080b] px-3 py-2">
                      <span className="font-medium text-zinc-200">
                        Weekly Verse Push Schedule
                      </span>
                      <span className="rounded-md bg-[#1a1a24] px-2 py-0.5 text-[10px] font-semibold text-blue-300">
                        To-do
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <Link
                href="/admin/mcp/guides/organized-workspaces"
                className="group mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-blue-300"
              >
                Organized Workspaces
                <ArrowRight
                  className="h-3.5 w-3.5 text-zinc-400 transition group-hover:translate-x-0.5 group-hover:text-blue-300"
                  aria-hidden="true"
                />
              </Link>
              <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                Bring church tasks, pilot rosters, and walk event details
                together. Keep everything structured, searchable, and synced.
              </p>
            </div>

            {/* Right Card: Connected AI Providers */}
            <div>
              <div className="flex h-[270px] items-center justify-center rounded-[20px] bg-gradient-to-br from-[#141724] via-[#10131e] to-[#0b0d15] p-6 sm:p-8">
                <div className="relative flex w-full max-w-[300px] flex-col items-center">
                  <div
                    aria-hidden="true"
                    className="absolute top-5 bottom-8 w-px bg-white/15"
                  />

                  {[
                    {
                      id: "antigravity",
                      name: "Antigravity MCP",
                      icon: "/icons/google-antigravity-icon.png",
                      badge: "IDE",
                    },
                    {
                      id: "cursor",
                      name: "Cursor MCP",
                      icon: "/icons/cursor-ai-code-icon.png",
                      badge: "Editor",
                    },
                    {
                      id: "claude",
                      name: "Claude MCP",
                      icon: "/icons/claude-ai-icon.svg",
                      badge: "CLI",
                    },
                  ].map((item, idx) => (
                    <Link
                      key={item.id}
                      href={`/admin/mcp/${item.id}`}
                      className={`relative z-10 flex w-full items-center justify-between rounded-xl bg-[#101015] px-3.5 py-2.5 shadow-sm transition hover:bg-[#181822] ${
                        idx > 0 ? "mt-3" : ""
                      }`}
                    >
                      <div className="flex items-center gap-2.5 text-xs font-medium text-white">
                        <img
                          src={item.icon}
                          alt={item.name}
                          className="h-4 w-4 object-contain"
                        />
                        <span>{item.name}</span>
                      </div>
                      <span className="rounded-md bg-[#16161c] px-1.5 py-0.5 text-[10px] font-medium text-zinc-400">
                        {item.badge}
                      </span>
                    </Link>
                  ))}

                  <Link
                    href="/admin/mcp/guides/connected-providers"
                    aria-label="Explore all MCP providers"
                    className="relative z-10 mt-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#1e1e26] text-white shadow-sm transition hover:bg-[#282834]"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <Link
                href="/admin/mcp/guides/connected-providers"
                className="group mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-blue-300"
              >
                Connected AI Providers
                <ArrowRight
                  className="h-3.5 w-3.5 text-zinc-400 transition group-hover:translate-x-0.5 group-hover:text-blue-300"
                  aria-hidden="true"
                />
              </Link>
              <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                Connect Antigravity, Cursor, Kimi, ChatGPT, Gemini, and Claude
                to RevivalStep MCP with one shared schema and permission layer.
              </p>
            </div>
          </div>
        </section>

        {/* Strict Read-Only Policy Banner */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-emerald-500/10 px-5 py-4">
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-5 w-5 shrink-0 text-emerald-400" />
            <div>
              <p className="text-xs font-medium text-white">
                MCP v1 · Strict Read-Only Mode Active
              </p>
              <p className="mt-0.5 text-[11px] text-emerald-200/80">
                Private walk notes and raw GPS routes are excluded from all MCP
                tools.
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-black/40 px-3 py-1 text-[11px] font-medium text-emerald-300">
            <Lock className="h-3 w-3" />
            Private Notes Excluded
          </span>
        </div>
      </div>
    </AdminShell>
  );
}
