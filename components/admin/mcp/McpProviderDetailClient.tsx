"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  BadgeCheck,
  Check,
  Copy,
  Lock,
  ShieldCheck,
  Sparkles,
  Terminal,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { MCP_ENDPOINT, type McpProvider } from "@/lib/mcp-demo-data";

export function McpProviderDetailClient({
  provider,
}: {
  provider: McpProvider;
}) {
  const [copied, setCopied] = useState(false);

  const configJson = JSON.stringify(
    {
      mcpServers: {
        revivalstep: {
          url: MCP_ENDPOINT,
          headers: {
            Authorization: "Bearer rv_mcp_ro_••••••••",
          },
        },
      },
    },
    null,
    2,
  );

  function handleCopyConfig() {
    navigator.clipboard?.writeText(configJson);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <AdminShell
      title={provider.name}
      subtitle={`${provider.developer} · ${provider.category} · ${provider.transport}`}
      actions={
        <Link
          href="/admin/mcp"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#101013] px-4 py-2 text-xs font-medium text-zinc-200 transition hover:bg-[#1a1a22] hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          All Providers
        </Link>
      }
    >
      <div className="space-y-6">
        <section className="rounded-[24px] bg-[#101013] p-6 sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              <div
                className={`flex h-14 w-14 items-center justify-center rounded-2xl text-base font-bold ${provider.accentClass}`}
              >
                {provider.initials}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-display text-xl font-semibold text-white">
                    {provider.name}
                  </h2>
                  <BadgeCheck className="h-5 w-5 fill-[#0015ff] text-white" />
                </div>
                <p className="mt-1 text-xs text-zinc-400">
                  {provider.shortDescription}
                </p>
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-medium text-emerald-300">
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              Read-Only · Private Notes Blocked
            </span>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-[24px] bg-[#101013] p-6 lg:col-span-6">
            <h3 className="font-display text-base font-medium text-white">
              Quick Setup Steps
            </h3>
            <ol className="mt-4 space-y-3">
              {provider.setupSteps.map((step, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 rounded-2xl bg-[#08080b] p-3.5 text-xs text-zinc-200"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0015ff] text-[11px] font-semibold text-white">
                    {idx + 1}
                  </span>
                  <span className="pt-0.5 leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>

            <h3 className="mt-6 font-display text-base font-medium text-white">
              Example Prompts
            </h3>
            <div className="mt-3 space-y-2">
              {provider.prompts.map((prompt, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2.5 rounded-2xl bg-[#08080b] p-3.5 text-xs text-zinc-300"
                >
                  <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-400" />
                  <span>&ldquo;{prompt}&rdquo;</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6 lg:col-span-6">
            <div className="rounded-[24px] bg-[#101013] p-6">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-sm font-medium text-white">
                  <Terminal className="h-4 w-4 text-blue-400" />
                  MCP Client Configuration
                </span>
                <button
                  type="button"
                  onClick={handleCopyConfig}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#0015ff] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[#0004ff]"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  {copied ? "Copied" : "Copy JSON"}
                </button>
              </div>
              <pre className="mt-4 overflow-x-auto rounded-2xl bg-[#08080b] p-4 font-mono text-xs text-zinc-200">
                {configJson}
              </pre>
            </div>

            <div className="rounded-[24px] bg-[#101013] p-6">
              <h3 className="font-display text-base font-medium text-white">
                Exposed Read-Only Tools ({provider.tools.length})
              </h3>
              <div className="mt-4 space-y-2.5">
                {provider.tools.map((tool) => (
                  <div
                    key={tool.name}
                    className="rounded-2xl bg-[#08080b] p-3.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-blue-300">
                        {tool.name}
                      </span>
                      <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                    </div>
                    <p className="mt-1 text-xs text-zinc-400">
                      {tool.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </AdminShell>
  );
}
