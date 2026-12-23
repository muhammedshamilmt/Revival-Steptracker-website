"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Bot,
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
import {
  MCP_REQUEST_LOGS,
  MCP_TOKENS,
  type McpTokenRecord,
} from "@/lib/admin-demo-data";
import { MCP_ENDPOINT, MCP_PROVIDERS } from "@/lib/mcp-demo-data";

const MARQUEE_CLIENTS = [
  { name: "Antigravity", initials: "AG", badge: "bg-[#0015ff] text-white" },
  { name: "Cursor", initials: "CR", badge: "bg-emerald-500/20 text-emerald-300" },
  { name: "Claude", initials: "CL", badge: "bg-amber-500/20 text-amber-300" },
  { name: "Gemini", initials: "GM", badge: "bg-blue-500/20 text-blue-300" },
  { name: "ChatGPT", initials: "OA", badge: "bg-zinc-700 text-white" },
  { name: "Kimi", initials: "KM", badge: "bg-indigo-500/25 text-indigo-200" },
  { name: "Codex", initials: "CX", badge: "bg-cyan-500/20 text-cyan-300" },
];

export default function AdminMcpPage() {
  const [search, setSearch] = useState("");
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [tokens, setTokens] = useState<McpTokenRecord[]>(MCP_TOKENS);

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

  function toggleToken(id: string) {
    setTokens((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, status: t.status === "Active" ? "Revoked" : "Active" }
          : t,
      ),
    );
  }

  function createDemoToken() {
    const next: McpTokenRecord = {
      id: `mcp-${Date.now()}`,
      name: `mcp_ro_client_${tokens.length + 1}`,
      client: "Custom AI Assistant",
      scope: "Read-Only",
      prefix: "rv_mcp_ro_7e2b••••••",
      lastUsed: "Never",
      requests24h: 0,
      status: "Active",
    };
    setTokens((prev) => [next, ...prev]);
  }

  return (
    <AdminShell
      title="MCP Integrations"
      subtitle="Read-only Model Context Protocol hub for AI assistants with private walk notes blocked"
      actions={
        <button
          type="button"
          onClick={createDemoToken}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#0015ff] px-4 py-2 text-xs font-medium text-white hover:bg-[#0004ff]"
        >
          <Plus className="h-3.5 w-3.5" />
          New Read-Only Token
        </button>
      }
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
            {[...MARQUEE_CLIENTS, ...MARQUEE_CLIENTS, ...MARQUEE_CLIENTS].map(
              (item, idx) => (
                <div
                  key={`r1-${item.name}-${idx}`}
                  title={item.name}
                  className="mx-2 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#101015]/95 p-2 shadow-sm transition hover:scale-105"
                >
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-xl text-xs font-bold ${item.badge}`}
                  >
                    {item.initials}
                  </span>
                </div>
              ),
            )}
          </div>

          {/* Marquee Row 2 */}
          <div className="mcp-marquee-right mt-3.5 flex w-max">
            {[
              ...MARQUEE_CLIENTS.slice().reverse(),
              ...MARQUEE_CLIENTS.slice().reverse(),
              ...MARQUEE_CLIENTS.slice().reverse(),
            ].map((item, idx) => (
              <div
                key={`r2-${item.name}-${idx}`}
                title={item.name}
                className="mx-2 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#101015]/95 p-2 shadow-sm transition hover:scale-105"
              >
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-xl text-xs font-bold ${item.badge}`}
                >
                  {item.initials}
                </span>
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
                className="h-5 w-5 fill-[#0015ff] text-white"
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
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl text-sm font-bold ${provider.accentClass}`}
                  >
                    {provider.initials}
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#16161c] px-2.5 py-0.5 text-[10.5px] font-semibold text-zinc-300 group-hover:bg-[#0015ff]/20 group-hover:text-blue-300">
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

      {/* Tokens */}
      <section className="mt-6 rounded-[24px] bg-[#101013] p-6">
        <div className="flex items-center gap-2">
          <Bot className="h-4 w-4 text-blue-400" />
          <h2 className="font-display text-base font-medium text-white">
            Issued Access Tokens
          </h2>
        </div>

        <div className="mt-4 space-y-3">
          {tokens.map((tok) => (
            <div
              key={tok.id}
              className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#08080b] p-4"
            >
              <div>
                <div className="flex items-center gap-2">
                  <p className="font-mono text-xs font-medium text-white">
                    {tok.name}
                  </p>
                  <span className="rounded-full bg-[#0015ff]/20 px-2 py-0.5 text-[10px] font-medium text-blue-300">
                    {tok.scope}
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-zinc-400">
                  {tok.client} ·{" "}
                  <span className="font-mono text-zinc-300">{tok.prefix}</span>
                </p>
              </div>

              <div className="flex items-center gap-4 text-xs">
                <div className="text-right">
                  <p className="text-zinc-200 tabular-nums">
                    {tok.requests24h} req / 24h
                  </p>
                  <p className="text-[11px] text-zinc-500">
                    Last used {tok.lastUsed}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => toggleToken(tok.id)}
                  className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-medium transition-colors ${
                    tok.status === "Active"
                      ? "bg-red-500/15 text-red-300 hover:bg-red-500/25"
                      : "bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25"
                  }`}
                >
                  {tok.status === "Active" ? "Revoke" : "Restore"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Request Logs */}
      <section className="mt-6 rounded-[24px] bg-[#101013] p-6">
        <h2 className="font-display text-base font-medium text-white">
          Recent MCP Request Logs
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-xs">
            <thead>
              <tr className="text-zinc-400">
                <th className="pb-3 font-medium">Tool</th>
                <th className="pb-3 font-medium">Token</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 text-right font-medium">Latency</th>
                <th className="pb-3 pl-4 font-medium">Summary</th>
                <th className="pb-3 text-right font-medium">Time</th>
              </tr>
            </thead>
            <tbody>
              {MCP_REQUEST_LOGS.map((log) => (
                <tr key={log.id}>
                  <td className="py-3.5 pr-4 font-mono text-white">
                    {log.tool}
                  </td>
                  <td className="py-3.5 pr-4 font-mono text-zinc-400">
                    {log.tokenName}
                  </td>
                  <td className="py-3.5 pr-4">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-medium ${
                        log.status === "200 OK"
                          ? "bg-emerald-500/15 text-emerald-300"
                          : "bg-red-500/15 text-red-300"
                      }`}
                    >
                      {log.status}
                    </span>
                  </td>
                  <td className="py-3.5 text-right text-zinc-400 tabular-nums">
                    {log.durationMs}ms
                  </td>
                  <td className="py-3.5 pl-4 text-zinc-300">{log.summary}</td>
                  <td className="py-3.5 text-right text-zinc-500 tabular-nums">
                    {log.timestamp}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </AdminShell>
  );
}
