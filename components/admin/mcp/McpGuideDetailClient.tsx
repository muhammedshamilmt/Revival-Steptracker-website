"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  Play,
  Sparkles,
  Terminal,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import type { McpGuidePost } from "@/lib/mcp-guides-data";
import { MCP_PROVIDERS } from "@/lib/mcp-demo-data";

type DemoTaskStatus = "To-do" | "Ongoing" | "Completed";

const INITIAL_DEMO_TASKS: {
  id: string;
  title: string;
  church: string;
  dot: string;
  status: DemoTaskStatus;
}[] = [
  {
    id: "d1",
    title: "Finalize Dawn Walk Route",
    church: "Grace City",
    dot: "bg-emerald-500",
    status: "Completed",
  },
  {
    id: "d2",
    title: "QR Check-in Poster Print",
    church: "New Hope",
    dot: "bg-blue-400",
    status: "Ongoing",
  },
  {
    id: "d3",
    title: "Weekly Verse Push Schedule",
    church: "Hill Country",
    dot: "bg-amber-500",
    status: "To-do",
  },
];

const DEMO_QUERY_OUTPUTS: Record<
  string,
  { tool: string; summary: string; rows: string[] }
> = {
  antigravity: {
    tool: "revivalstep.schema.connections()",
    summary: "6 public tables · 5 foreign keys · 100% RLS enabled",
    rows: [
      "church_groups (48 rows) → walker_profiles (12,480 rows)",
      "church_events (214 rows) → event_attendance (9,640 rows)",
      "private.walk_notes_private → strictly excluded",
    ],
  },
  claude: {
    tool: "revivalstep.events.upcoming()",
    summary: "Next walk: East London Dawn Prayer Walk (142 / 180)",
    rows: [
      "Grace City Church · Sat, Dec 26 · 07:00 AM",
      "New Hope Fellowship · Sun, Dec 27 · 06:15 AM",
      "Hill Country Chapel · Tue, Dec 29 · 05:30 PM",
    ],
  },
  cursor: {
    tool: "revivalstep.attendance.summary()",
    summary: "Pilot average attendance: 88% across 4 church groups",
    rows: [
      "Grace City Church: 91% checked in",
      "New Hope Fellowship: 89% checked in",
      "Hill Country Chapel: 84% checked in",
    ],
  },
  gemini: {
    tool: "revivalstep.overview.metrics()",
    summary: "48.6M steps logged (7d) · 1,942 active walkers today",
    rows: [
      "Newsletter captures: 1,842 verified",
      "Active subscribers: 864 across pilot & pro",
      "Open support tickets: 2",
    ],
  },
};

export function McpGuideDetailClient({ post }: { post: McpGuidePost }) {
  const [demoTasks, setDemoTasks] = useState(INITIAL_DEMO_TASKS);
  const [selectedProviderId, setSelectedProviderId] = useState("antigravity");
  const [demoRanCount, setDemoRanCount] = useState(1);
  const [copiedStep, setCopiedStep] = useState<number | null>(null);

  function handleCopyStepCode(stepNumber: number, code: string) {
    navigator.clipboard?.writeText(code);
    setCopiedStep(stepNumber);
    window.setTimeout(() => setCopiedStep(null), 1800);
  }

  function cycleStatus(id: string) {
    const order: DemoTaskStatus[] = ["To-do", "Ongoing", "Completed"];
    setDemoTasks((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        const next = order[(order.indexOf(t.status) + 1) % order.length];
        return { ...t, status: next };
      }),
    );
  }

  const activeProvider =
    MCP_PROVIDERS.find((p) => p.id === selectedProviderId) ?? MCP_PROVIDERS[0];
  const activeDemoOutput =
    DEMO_QUERY_OUTPUTS[selectedProviderId] ?? DEMO_QUERY_OUTPUTS.antigravity;

  return (
    <AdminShell
      title={post.title}
      subtitle={`${post.readTime} · ${post.publishedAt} · ${post.author}`}
    >
      <article className="overflow-hidden rounded-[24px] bg-[#101013] px-5 py-8 sm:px-10 sm:py-12">
        <div className="mx-auto max-w-2xl">
          {/* Top Go Back Pill */}
          <Link
            href="/admin/mcp"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#16161c] px-3 py-1 text-xs font-medium text-zinc-300 transition hover:bg-[#1e1e26] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Go Back
          </Link>

          <h2 className="mt-6 font-display text-2xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
            {post.title}
          </h2>

          <div className="mt-4 space-y-2">
            <p className="text-xs text-zinc-500">
              {post.readTime} · {post.publishedAt}
            </p>
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1e1e26] text-[10px] font-bold text-white">
                R
              </span>
              <span className="text-xs font-medium text-zinc-300">
                {post.author}
              </span>
            </div>
          </div>

          {/* Hero Visual + Interactive Live Demo */}
          <div
            className={`mt-7 rounded-[20px] bg-gradient-to-br ${post.heroGradient} p-5 sm:p-8`}
          >
            {post.slug === "organized-workspaces" ? (
              <div className="mx-auto max-w-md rounded-2xl bg-[#101015] p-4 shadow-lg">
                <div className="flex items-center justify-between pb-3">
                  <div>
                    <p className="text-xs font-semibold text-white">
                      Interactive Workspace Demo
                    </p>
                    <p className="text-[11px] text-zinc-400">
                      Click any status pill to cycle progress
                    </p>
                  </div>
                  <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10.5px] font-semibold text-emerald-300">
                    {demoTasks.filter((t) => t.status === "Completed").length}/
                    {demoTasks.length} Done
                  </span>
                </div>

                <div className="space-y-1 pt-1 text-xs">
                  {demoTasks.map((task) => (
                    <div
                      key={task.id}
                      className="flex items-center justify-between gap-3 rounded-xl bg-[#08080b] px-3 py-2.5"
                    >
                      <div className="flex min-w-0 items-center gap-2">
                        <span
                          className={`h-2 w-2 shrink-0 rounded-full ${task.dot}`}
                        />
                        <span className="truncate font-medium text-white">
                          {task.title}
                        </span>
                        <span className="text-[10.5px] text-zinc-500">
                          · {task.church}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => cycleStatus(task.id)}
                        className={`shrink-0 cursor-pointer rounded-md px-2.5 py-1 text-[10.5px] font-semibold transition ${
                          task.status === "Completed"
                            ? "bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25"
                            : task.status === "Ongoing"
                              ? "bg-amber-500/15 text-amber-300 hover:bg-amber-500/25"
                              : "bg-[#1a1a24] text-blue-300 hover:bg-[#222230]"
                        }`}
                      >
                        {task.status}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="mx-auto max-w-lg rounded-2xl bg-[#101015] p-4 shadow-lg">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {MCP_PROVIDERS.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setSelectedProviderId(p.id)}
                        title={p.name}
                        className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl p-1.5 transition ${
                          selectedProviderId === p.id
                            ? "bg-[#22222e]"
                            : "bg-[#16161c] opacity-65 hover:opacity-100"
                        }`}
                      >
                        <img
                          src={p.iconSrc}
                          alt={p.name}
                          className="h-4 w-4 object-contain"
                        />
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setDemoRanCount((c) => c + 1)}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#1e1e26] px-3 py-1.5 text-[11px] font-semibold text-white transition hover:bg-[#282834]"
                  >
                    <Play className="h-3 w-3 text-blue-400" aria-hidden="true" />
                    Run Demo
                  </button>
                </div>

                <div className="mt-2 space-y-2 text-xs">
                  <div className="flex items-center justify-between text-[11px] text-zinc-400">
                    <span className="font-semibold text-white">
                      {activeProvider.name} → {activeDemoOutput.tool}
                    </span>
                    <span className="inline-flex items-center gap-1 text-emerald-400">
                      <CheckCircle2 className="h-3 w-3" />
                      Run #{demoRanCount}
                    </span>
                  </div>
                  <p className="rounded-xl bg-[#08080b] px-3 py-2 text-[11.5px] font-medium text-zinc-200">
                    {activeDemoOutput.summary}
                  </p>
                  <ul className="space-y-1 pl-1 text-[11px] text-zinc-400">
                    {activeDemoOutput.rows.map((r, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <Check className="h-3 w-3 text-blue-400" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>

          <p className="mt-8 text-sm leading-relaxed text-zinc-300 sm:text-[15px]">
            {post.lead}
          </p>

          {/* Metrics Strip */}
          <div className="mt-6 grid grid-cols-3 gap-3 rounded-2xl bg-[#08080b] p-4 text-center">
            {post.highlights.map((h) => (
              <div key={h.label}>
                <p className="text-lg font-semibold text-white sm:text-xl">
                  {h.value}
                </p>
                <p className="text-[11px] text-zinc-400">{h.label}</p>
              </div>
            ))}
          </div>

          {/* Detailed Article Sections */}
          <div className="mt-8 space-y-8">
            {post.sections.map((sec) => (
              <section key={sec.heading}>
                <h3 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
                  {sec.heading}
                </h3>
                <div className="mt-2.5 space-y-3 text-sm leading-relaxed text-zinc-300">
                  {sec.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
                {sec.callout && (
                  <blockquote className="mt-4 rounded-2xl bg-[#14141b] px-4 py-3 text-xs font-medium text-blue-300">
                    {sec.callout}
                  </blockquote>
                )}
              </section>
            ))}
          </div>

          {/* Step-by-Step Setup Guide */}
          <section className="mt-10 pt-4">
            <div className="flex items-center gap-2">
              <Terminal className="h-4 w-4 text-blue-400" aria-hidden="true" />
              <h3 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
                Step-by-step setup guide
              </h3>
            </div>
            <p className="mt-1 text-xs text-zinc-400">
              Follow these steps to configure and verify this workflow in your
              RevivalStep workspace.
            </p>

            <div className="mt-5 space-y-4">
              {post.setupSteps.map((step) => (
                <div key={step.stepNumber} className="rounded-2xl bg-[#08080b] p-4 sm:p-5">
                  <div className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1e1e26] text-xs font-semibold text-white">
                      {step.stepNumber}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h4 className="text-sm font-semibold text-white">
                        {step.title}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                        {step.description}
                      </p>

                      {step.code && (
                        <div className="mt-3 rounded-xl bg-[#101015] p-3">
                          <div className="mb-1.5 flex items-center justify-between">
                            <span className="text-[10.5px] font-semibold text-zinc-500">
                              Snippet
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                handleCopyStepCode(step.stepNumber, step.code!)
                              }
                              className="inline-flex cursor-pointer items-center gap-1 rounded-md bg-[#16161c] px-2 py-0.5 text-[10.5px] font-semibold text-zinc-300 hover:bg-[#1e1e26]"
                            >
                              {copiedStep === step.stepNumber ? (
                                <Check className="h-3 w-3 text-emerald-400" />
                              ) : (
                                <Copy className="h-3 w-3" />
                              )}
                              {copiedStep === step.stepNumber
                                ? "Copied"
                                : "Copy"}
                            </button>
                          </div>
                          <pre className="overflow-x-auto text-[11.5px] leading-relaxed text-zinc-200">
                            <code>{step.code}</code>
                          </pre>
                        </div>
                      )}

                      {step.tip && (
                        <p className="mt-2.5 text-[11.5px] text-zinc-400">
                          <span className="font-semibold text-white">Tip:</span>{" "}
                          {step.tip}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Footer Navigation */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-3 pt-4">
            <Link
              href="/admin/mcp"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#16161c] px-4 py-2 text-xs font-semibold text-zinc-200 hover:bg-[#1e1e26]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              All MCP Integrations
            </Link>
            <Link
              href="/admin/connections"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#1e1e26] px-4 py-2 text-xs font-semibold text-white hover:bg-[#282834]"
            >
              <Sparkles className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
              Inspect Schema Connections
            </Link>
          </div>
        </div>
      </article>
    </AdminShell>
  );
}
