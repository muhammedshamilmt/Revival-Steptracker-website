"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  BadgeCheck,
  Check,
  ChevronRight,
  Copy,
  Database,
  ExternalLink,
  ListTodo,
  MoreHorizontal,
  Plus,
  ShieldCheck,
  Sparkles,
  Terminal,
  Users,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import type { McpProvider } from "@/lib/mcp-demo-data";

export function McpProviderDetailClient({
  provider,
}: {
  provider: McpProvider;
}) {
  const [connected, setConnected] = useState(false);
  const [copiedConfig, setCopiedConfig] = useState(false);
  const [copiedPromptIdx, setCopiedPromptIdx] = useState<number | null>(null);

  function handleCopyConfig() {
    navigator.clipboard?.writeText(provider.configSnippet);
    setCopiedConfig(true);
    window.setTimeout(() => setCopiedConfig(false), 1800);
  }

  function handleCopyPrompt(prompt: string, idx: number) {
    navigator.clipboard?.writeText(prompt);
    setCopiedPromptIdx(idx);
    window.setTimeout(() => setCopiedPromptIdx(null), 1600);
  }

  function handleToggleConnect() {
    const next = !connected;
    setConnected(next);
    if (next) handleCopyConfig();
  }

  return (
    <AdminShell
      title={provider.name}
      subtitle={`${provider.developer} · ${provider.category} · ${provider.transport}`}
    >
      <div className="overflow-hidden rounded-[24px] bg-[#101013]">
        {/* Top Breadcrumb Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-[#0c0c10] px-5 py-3.5 sm:px-8">
          <div className="flex items-center gap-2 text-xs text-zinc-400">
            <Link
              href="/admin/mcp"
              className="inline-flex items-center gap-1 font-medium text-zinc-400 transition hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              MCP Integrations
            </Link>
            <ChevronRight
              className="h-3.5 w-3.5 text-zinc-600"
              aria-hidden="true"
            />
            <span className="font-semibold text-white">{provider.name}</span>
          </div>

          <span className="rounded-full bg-[#16161c] px-2.5 py-0.5 font-mono text-[11px] font-medium text-zinc-300">
            v{provider.version}
          </span>
        </div>

        {/* Centered Detail Container */}
        <div className="mx-auto max-w-3xl px-5 py-8 sm:px-8">
          {/* Provider Header */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#16161e] p-3">
                <img
                  src={provider.iconSrc}
                  alt={provider.name}
                  className="h-10 w-10 object-contain"
                />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h2 className="font-display text-xl font-semibold tracking-tight text-white sm:text-2xl">
                    {provider.name}
                  </h2>
                  <BadgeCheck
                    className="h-5 w-5 fill-[#0015ff] text-[#101013]"
                    aria-label="Verified MCP Integration"
                  />
                </div>
                <p className="mt-0.5 text-xs text-zinc-400 sm:text-sm">
                  By {provider.developer} · {provider.tagline}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyConfig}
                aria-label="Copy configuration"
                title="Copy MCP config"
                className="cursor-pointer rounded-full bg-[#16161c] p-2 text-zinc-300 transition hover:bg-[#1e1e26] hover:text-white"
              >
                <MoreHorizontal className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleToggleConnect}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition ${
                  connected
                    ? "bg-emerald-600 text-white hover:bg-emerald-500"
                    : "bg-[#1e1e26] text-white hover:bg-[#282834]"
                }`}
              >
                {connected ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    Connected
                  </>
                ) : (
                  <>
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    Connect
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Prompt Showcase Banner */}
          <div className="mt-7 rounded-[20px] bg-gradient-to-br from-[#0004ff]/30 via-[#0015ff]/15 to-[#0b0d18] p-5 sm:p-7">
            <div className="space-y-3">
              {provider.prompts.map((prompt, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleCopyPrompt(prompt, idx)}
                  className="group flex w-full cursor-pointer items-start justify-between gap-3 rounded-2xl bg-[#08080b]/75 px-4 py-3 text-left text-xs leading-relaxed text-zinc-100 backdrop-blur-md transition hover:bg-[#08080b]/95 sm:text-[13px]"
                >
                  <div className="flex items-start gap-2.5">
                    <img
                      src={provider.iconSrc}
                      alt=""
                      className="mt-0.5 h-4 w-4 shrink-0 rounded-sm bg-[#16161e] p-0.5 object-contain"
                    />
                    <span>{prompt}</span>
                  </div>
                  <span className="mt-0.5 shrink-0 rounded-lg bg-[#16161c] px-2 py-0.5 text-[10px] font-medium text-zinc-300 opacity-0 transition group-hover:opacity-100">
                    {copiedPromptIdx === idx ? "Copied" : "Copy"}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Overview Description & Bullets */}
          <div className="mt-7 space-y-3 text-sm leading-relaxed text-zinc-300">
            {provider.fullDescription.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
            <ul className="space-y-1.5 pt-1 text-xs text-zinc-400 sm:text-[13px]">
              {provider.bullets.map((b, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Setup Config Snippet */}
          <div className="mt-7 rounded-2xl bg-[#08080b] p-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-white">
                <Terminal className="h-3.5 w-3.5 text-blue-400" />
                <span>Configuration ({provider.configPath})</span>
              </div>
              <button
                type="button"
                onClick={handleCopyConfig}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-[#16161c] px-2.5 py-1 text-[11px] font-semibold text-zinc-200 transition hover:bg-[#1e1e26] hover:text-white"
              >
                {copiedConfig ? (
                  <Check className="h-3 w-3 text-emerald-400" />
                ) : (
                  <Copy className="h-3 w-3 text-zinc-400" />
                )}
                {copiedConfig ? "Copied" : "Copy"}
              </button>
            </div>
            <pre className="mt-3 overflow-x-auto rounded-xl bg-[#101015] p-3.5 font-mono text-[11.5px] leading-relaxed text-zinc-200">
              <code>{provider.configSnippet}</code>
            </pre>
          </div>

          {/* Skills / Tools List */}
          <div className="mt-8">
            <div className="flex items-center gap-2 pb-3">
              <h3 className="text-base font-semibold text-white">Skills</h3>
              <span className="rounded-full bg-[#16161c] px-2 py-0.5 text-xs font-semibold text-zinc-300 tabular-nums">
                {provider.tools.length}
              </span>
            </div>

            <div className="mt-2 space-y-2">
              {provider.tools.map((tool) => (
                <div
                  key={tool.id}
                  className="flex items-start justify-between gap-4 rounded-2xl bg-[#08080b] p-4"
                >
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#16161c] text-blue-400">
                      {tool.id === "subscribers" ? (
                        <Users className="h-4 w-4" />
                      ) : tool.id === "events" ? (
                        <ListTodo className="h-4 w-4" />
                      ) : tool.id === "schema" ? (
                        <Database className="h-4 w-4" />
                      ) : (
                        <Sparkles className="h-4 w-4" />
                      )}
                    </span>
                    <div>
                      <p className="font-mono text-xs font-semibold text-white sm:text-sm">
                        {tool.name}
                      </p>
                      <p className="mt-0.5 text-xs text-zinc-400">
                        {tool.description}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full bg-[#16161c] px-2.5 py-0.5 font-mono text-[10.5px] font-medium text-zinc-300 uppercase">
                    {tool.kind}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Information Table */}
          <div className="mt-8">
            <h3 className="pb-3 text-base font-semibold text-white">
              Information
            </h3>

            <dl className="mt-2 space-y-3 rounded-2xl bg-[#08080b] p-5 text-xs sm:text-[13px]">
              <div className="grid grid-cols-3 gap-4">
                <dt className="text-zinc-500">Developer</dt>
                <dd className="col-span-2 font-medium text-white">
                  {provider.developer}
                </dd>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <dt className="text-zinc-500">Category</dt>
                <dd className="col-span-2 font-medium text-white">
                  {provider.category}
                </dd>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <dt className="text-zinc-500">Transport</dt>
                <dd className="col-span-2 font-medium text-white">
                  {provider.transport}
                </dd>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <dt className="text-zinc-500">Config Path</dt>
                <dd className="col-span-2 font-mono text-xs text-zinc-300">
                  {provider.configPath}
                </dd>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <dt className="text-zinc-500">Version</dt>
                <dd className="col-span-2 font-mono text-zinc-300">
                  {provider.version}
                </dd>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <dt className="text-zinc-500">Website</dt>
                <dd className="col-span-2">
                  <a
                    href={provider.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-blue-400 hover:underline"
                  >
                    {provider.websiteUrl.replace("https://", "")}
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          {/* Security & Data Notice */}
          <div className="mt-8 flex items-start gap-2.5 rounded-2xl bg-[#08080b] p-4 text-[11.5px] leading-relaxed text-zinc-400">
            <ShieldCheck
              className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
              aria-hidden="true"
            />
            <p>
              When connected to {provider.name}, requests are read-only and
              adhere to RevivalStep Row-Level Security policies (private walk
              notes remain excluded). You can inspect table links in{" "}
              <Link
                href="/admin/connections"
                className="font-semibold text-blue-400 hover:underline"
              >
                Developer → Connections
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
