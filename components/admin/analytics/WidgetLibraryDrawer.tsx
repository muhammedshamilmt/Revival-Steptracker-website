"use client";

import React, { useMemo, useState } from "react";
import { Check, GripVertical, Plus, Search, Sparkles, X } from "lucide-react";
import {
  AnalyticsWidgetPreview,
  WIDGET_CATALOG,
  type AnalyticsWidgetId,
} from "@/components/admin/analytics/AnalyticsWidgets";

interface WidgetLibraryDrawerProps {
  open: boolean;
  onClose: () => void;
  activeWidgetIds: AnalyticsWidgetId[];
  onAddWidget: (id: AnalyticsWidgetId) => void;
  onRemoveWidget: (id: AnalyticsWidgetId) => void;
}

const CATEGORIES = ["All", "Charts", "Gauges", "Heatmaps"] as const;

export function WidgetLibraryDrawer({
  open,
  onClose,
  activeWidgetIds,
  onAddWidget,
  onRemoveWidget,
}: WidgetLibraryDrawerProps) {
  const [search, setSearch] = useState("");
  const [category, setCategory] =
    useState<(typeof CATEGORIES)[number]>("All");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return WIDGET_CATALOG.filter((w) => {
      if (category !== "All" && w.category !== category) return false;
      if (q) {
        const hay = `${w.title} ${w.subtitle} ${w.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [search, category]);

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className={`fixed inset-0 z-40 bg-black/60 backdrop-blur-xs transition-opacity duration-300 ${
          open
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      />

      {/* Right Slide-In Sidebar */}
      <aside
        aria-label="Analytics Widget Library"
        aria-hidden={!open}
        className={`fixed inset-y-0 right-0 z-50 flex w-full max-w-[390px] flex-col bg-[#08080b] p-5 shadow-2xl transition-transform duration-300 ease-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Drawer Header */}
        <div className="flex items-start justify-between gap-3 pb-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#16161c] text-zinc-200">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-sm font-semibold text-white">
                Analytics Widgets
              </h2>
              <p className="text-[11px] text-zinc-500">
                Drag onto dashboard or click + Add
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close widget sidebar"
            className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#121217] text-zinc-400 transition hover:bg-[#1e1e26] hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Search & Category Tabs */}
        <div className="space-y-3 pb-4">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500"
              aria-hidden="true"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search widgets..."
              className="w-full rounded-xl bg-[#121217] py-2 pl-9 pr-3 text-xs text-white placeholder:text-zinc-500 focus:bg-[#16161d] focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-1.5">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-xl px-2.5 py-1.5 text-[11px] font-medium transition ${
                    active
                      ? "bg-[#1e1e26] text-white"
                      : "bg-[#101014] text-zinc-400 hover:bg-[#16161c] hover:text-zinc-200"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Draggable Widget List with Live Widget Previews */}
        <div className="min-h-0 flex-1 space-y-3 overflow-y-auto pr-0.5">
          {filtered.map((item) => {
            const isAdded = activeWidgetIds.includes(item.id);
            return (
              <div
                key={item.id}
                draggable={!isAdded}
                onDragStart={(e) => {
                  e.dataTransfer.setData("text/plain", item.id);
                  e.dataTransfer.effectAllowed = "copy";
                }}
                className={`group rounded-2xl bg-[#101015] p-3 transition ${
                  isAdded
                    ? "opacity-75"
                    : "cursor-grab hover:bg-[#15151d] active:cursor-grabbing"
                }`}
              >
                <div className="mb-2.5 flex items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-1.5">
                    {!isAdded && (
                      <GripVertical
                        className="h-3.5 w-3.5 shrink-0 text-zinc-500 transition group-hover:text-zinc-300"
                        aria-hidden="true"
                      />
                    )}
                    <p className="truncate text-xs font-semibold text-white">
                      {item.title}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      isAdded ? onRemoveWidget(item.id) : onAddWidget(item.id)
                    }
                    className={`inline-flex shrink-0 items-center gap-1 rounded-xl px-2.5 py-1 text-[11px] font-semibold transition ${
                      isAdded
                        ? "bg-[#181820] text-emerald-400 hover:bg-[#22222d]"
                        : "bg-[#1e1e26] text-white hover:bg-[#2a2a36]"
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="h-3 w-3" aria-hidden="true" />
                        Added
                      </>
                    ) : (
                      <>
                        <Plus className="h-3 w-3" aria-hidden="true" />
                        Add
                      </>
                    )}
                  </button>
                </div>

                {/* Live Widget Rendered Directly in Sidebar */}
                <AnalyticsWidgetPreview id={item.id} />
              </div>
            );
          })}
        </div>

        <div className="mt-4 pt-3 text-center text-[11px] text-zinc-500">
          {activeWidgetIds.length} of {WIDGET_CATALOG.length} widgets active on canvas
        </div>
      </aside>
    </>
  );
}
