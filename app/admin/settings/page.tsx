"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  BadgeCheck,
  CalendarDays,
  Laptop,
  Plus,
  RefreshCw,
  RotateCcw,
  Trash2,
  UploadCloud,
  X,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { AdminModal } from "@/components/admin/shared/AdminModal";
import { CustomDatePicker } from "@/components/admin/shared/CustomDatePicker";
import { CustomSelect } from "@/components/admin/shared/CustomSelect";
import {
  ADMIN_ACCOUNTS,
  AUDIT_LOGS,
  type AdminAccount,
} from "@/lib/admin-demo-data";

type SettingsTab = "general" | "cycle" | "holidays" | "roles" | "access";

interface DemoSession {
  id: string;
  device: string;
  location: string;
  current: boolean;
}

interface DemoHoliday {
  id: string;
  date: string;
  name: string;
}

const INITIAL_SESSIONS: DemoSession[] = [
  {
    id: "dev-1",
    device: "MacBook Pro · Chrome 131",
    location: "London, UK · Active now",
    current: true,
  },
  {
    id: "dev-2",
    device: "iPhone 16 Pro · RevivalStep Staff",
    location: "Kochi, India · 2 hrs ago",
    current: false,
  },
];

const INITIAL_HOLIDAYS: DemoHoliday[] = [
  { id: "h1", date: "2026-12-25", name: "Christmas Day Pause" },
  { id: "h2", date: "2027-01-01", name: "New Year Watch" },
];

const INITIAL_GROUPS = [
  { id: "grace-city", name: "Grace City Church (London)", dotClass: "bg-[#1e1e26]" },
  { id: "new-hope", name: "New Hope Fellowship (Kochi)", dotClass: "bg-emerald-500" },
  { id: "hill-country", name: "Hill Country Chapel (Austin)", dotClass: "bg-amber-500" },
  { id: "mitte", name: "Mitte Prayer Network (Berlin)", dotClass: "bg-blue-400" },
];

function ToggleSwitch({
  checked,
  onChange,
  ariaLabel,
}: {
  checked: boolean;
  onChange: () => void;
  ariaLabel: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      onClick={onChange}
      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-colors focus:outline-none ${
        checked ? "bg-[#1e1e26]" : "bg-[#1e1e28]"
      }`}
    >
      <span
        className={`h-5 w-5 rounded-full bg-white transition-transform ${
          checked ? "translate-x-5" : "translate-x-0"
        }`}
      />
    </button>
  );
}

export default function AdminSettingsPage() {
  const [activeTab, setActiveTab] = useState<SettingsTab>("general");
  const [orgName, setOrgName] = useState("RevivalStep");
  const [pilotYear, setPilotYear] = useState("2026-2027");
  const [dailyStepGoal, setDailyStepGoal] = useState("8000");
  const [anomalyLimit, setAnomalyLimit] = useState("45000");
  const [enforcePrivateRoutes, setEnforcePrivateRoutes] = useState(true);
  const [moderateRequests, setModerateRequests] = useState(true);
  const [dailyVersePush, setDailyVersePush] = useState(true);
  const [emblemUrl, setEmblemUrl] = useState("/images/logo/logo.png");
  const [isDragging, setIsDragging] = useState(false);

  const [generalWeeksPerCycle, setGeneralWeeksPerCycle] = useState("2");
  const [groupOrder, setGroupOrder] = useState(INITIAL_GROUPS);
  const [holidays, setHolidays] = useState<DemoHoliday[]>(INITIAL_HOLIDAYS);
  const [newHolidayDate, setNewHolidayDate] = useState("2027-02-14");
  const [newHolidayName, setNewHolidayName] = useState("");

  const [rolePresets, setRolePresets] = useState([
    "Super Admin",
    "Event Manager",
    "Support Staff",
    "Church Coordinator",
  ]);
  const [topicPresets, setTopicPresets] = useState([
    "Neighborhood Peace & Blessing",
    "Youth & Local Families",
    "Unity Across City Churches",
  ]);
  const [newRole, setNewRole] = useState("");
  const [newTopic, setNewTopic] = useState("");

  const [admins, setAdmins] = useState<AdminAccount[]>(ADMIN_ACCOUNTS);
  const [newAdminName, setNewAdminName] = useState("");
  const [newAdminEmail, setNewAdminEmail] = useState("");
  const [sessions, setSessions] = useState<DemoSession[]>(INITIAL_SESSIONS);

  const [resetModalOpen, setResetModalOpen] = useState(false);
  const [savedBanner, setSavedBanner] = useState(false);

  const tabMeta: { id: SettingsTab; label: string; badge?: string | number }[] =
    [
      { id: "general", label: "General & Goals" },
      {
        id: "cycle",
        label: "Pilot Cycle",
        badge: `${generalWeeksPerCycle}+1`,
      },
      { id: "holidays", label: "Skip Dates", badge: holidays.length },
      { id: "roles", label: "Roles & Topics", badge: rolePresets.length },
      { id: "access", label: "Access & Sessions", badge: sessions.length },
    ];

  const activeTabLabel =
    tabMeta.find((t) => t.id === activeTab)?.label ?? "General & Goals";

  const cyclePreviewSlots = useMemo(() => {
    const cycleNum = Number(generalWeeksPerCycle) || 2;
    const cycleLen = cycleNum + 1;
    const slots: { label: string; dotClass?: string; isGroup: boolean }[] = [];
    let gIdx = 0;
    for (let i = 0; i < 6; i++) {
      if (i % cycleLen < cycleNum) {
        slots.push({ label: `Wk ${i + 1}: Global Walk`, isGroup: false });
      } else {
        const grp = groupOrder[gIdx % groupOrder.length];
        gIdx += 1;
        slots.push({
          label: `Wk ${i + 1}: ${grp.name.split(" (")[0]}`,
          dotClass: grp.dotClass,
          isGroup: true,
        });
      }
    }
    return slots;
  }, [generalWeeksPerCycle, groupOrder]);

  function handleSave() {
    setSavedBanner(true);
    window.setTimeout(() => setSavedBanner(false), 2400);
  }

  function processEmblem(file: File) {
    if (!file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") setEmblemUrl(reader.result);
    };
    reader.readAsDataURL(file);
  }

  function moveGroup(idx: number, dir: "up" | "down") {
    const swap = dir === "up" ? idx - 1 : idx + 1;
    if (swap < 0 || swap >= groupOrder.length) return;
    const next = [...groupOrder];
    [next[idx], next[swap]] = [next[swap], next[idx]];
    setGroupOrder(next);
  }

  function handleResetDefaults() {
    setOrgName("RevivalStep");
    setPilotYear("2026-2027");
    setDailyStepGoal("8000");
    setAnomalyLimit("45000");
    setEnforcePrivateRoutes(true);
    setModerateRequests(true);
    setDailyVersePush(true);
    setGroupOrder(INITIAL_GROUPS);
    setHolidays(INITIAL_HOLIDAYS);
    setSessions(INITIAL_SESSIONS);
    setResetModalOpen(false);
    handleSave();
  }

  return (
    <AdminShell
      title="Settings"
      subtitle="App step goals, pilot cycle rotation, privacy defaults, and admin access"
    >
      {/* Main Floating Borderless Settings Workspace (Cloned from Samajam SettingsManagementClient) */}
      <div className="min-h-[calc(100dvh-11rem)] rounded-[24px] bg-[#101013] pb-8">
        {/* Blue Mesh Cover Banner */}
        <div className="p-4 pb-0 sm:p-5 sm:pb-0">
          <div className="h-32 w-full rounded-[20px] bg-gradient-to-r from-[#0004ff] via-[#0015ff] to-[#1a1f36] sm:h-36" />
        </div>

        {/* Overlapping Profile & Action Bar */}
        <div className="px-5 sm:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-end gap-4">
              <div className="-mt-10 flex rounded-2xl bg-[#101013] p-1 sm:-mt-12">
                <span className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl bg-[#08080b] p-2 sm:h-20 sm:w-20">
                  <Image
                    src={emblemUrl}
                    alt="RevivalStep emblem"
                    width={64}
                    height={64}
                    className="h-full w-full rounded-xl object-contain"
                  />
                </span>
              </div>
              <div className="pb-1">
                <div className="flex items-center gap-1.5">
                  <span className="font-display text-lg font-semibold text-white sm:text-xl">
                    {orgName}
                  </span>
                  <BadgeCheck
                    className="h-5 w-5 fill-[#0015ff] text-[#101013]"
                    aria-label="Verified Admin"
                  />
                </div>
                <p className="text-xs text-zinc-400">
                  daniel@revivalsteps.com · Pilot Year {pilotYear}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {savedBanner && (
                <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-[11px] font-medium text-emerald-300">
                  Settings saved
                </span>
              )}
              <button
                type="button"
                onClick={handleResetDefaults}
                aria-label="Reset settings"
                title="Refresh defaults"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl bg-[#16161c] text-zinc-300 transition hover:bg-[#1e1e26] hover:text-white"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("general")}
                className="cursor-pointer rounded-xl bg-[#16161c] px-4 py-2 text-xs font-medium text-zinc-200 transition hover:bg-[#1e1e26] hover:text-white"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSave}
                className="cursor-pointer rounded-xl bg-[#1e1e26] px-4 py-2 text-xs font-medium text-white transition hover:bg-[#282834]"
              >
                Save changes
              </button>
            </div>
          </div>

          {/* Breadcrumb + Heading + Horizontal Pill Tabs */}
          <div className="mt-7 flex flex-col gap-4 pb-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs text-zinc-500">
                Settings <span className="mx-1">/</span>{" "}
                <span className="text-zinc-300">{activeTabLabel}</span>
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-white">
                Settings
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Settings sections"
              className="flex flex-wrap items-center gap-1"
            >
              {tabMeta.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium transition ${
                      isActive
                        ? "bg-[#1e1e26] font-semibold text-white"
                        : "text-zinc-400 hover:bg-white/[0.06] hover:text-white"
                    }`}
                  >
                    <span>{tab.label}</span>
                    {tab.badge !== undefined && (
                      <span
                        className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] font-semibold tabular-nums ${
                          isActive
                            ? "bg-white/20 text-white"
                            : "bg-[#1a1a22] text-zinc-300"
                        }`}
                      >
                        {tab.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Contextual Callout Banner */}
          <div className="mt-2 flex flex-col gap-3 rounded-2xl bg-[#14141b] px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-white">
                Active Pilot Goal: {Number(dailyStepGoal).toLocaleString()} steps/day · Routes Private
              </p>
              <p className="text-xs text-zinc-400">
                {holidays.length} skip date(s) configured · {rolePresets.length} roles &amp; {topicPresets.length} prayer topics ready
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={handleSave}
                className="cursor-pointer rounded-xl bg-[#16161c] px-3.5 py-1.5 text-xs font-medium text-zinc-200 transition hover:bg-[#1e1e26] hover:text-white"
              >
                Sync Rules
              </button>
              <Link
                href="/admin"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#1e1e26] px-3.5 py-1.5 text-xs font-medium text-white transition hover:bg-[#282834]"
              >
                Open Overview
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Two-Column Settings Rows */}
          <div className="mt-4 space-y-6 py-2">
            {activeTab === "general" && (
              <>
                {/* Row 1: App Profile & Step Goals */}
                <div className="grid grid-cols-1 gap-4 rounded-2xl bg-[#08080b] p-5 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <h3 className="text-sm font-semibold text-white">
                      App profile &amp; step goals
                    </h3>
                    <p className="mt-1 text-xs text-zinc-400">
                      Configure workspace title, pilot year, daily step goal, and
                      anomaly flag threshold.
                    </p>
                  </div>
                  <div className="space-y-3 lg:col-span-7 lg:max-w-lg">
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="set-org"
                          className="mb-1 block text-xs font-medium text-zinc-400"
                        >
                          Workspace Name
                        </label>
                        <input
                          id="set-org"
                          type="text"
                          value={orgName}
                          onChange={(e) => setOrgName(e.target.value)}
                          className="w-full rounded-xl bg-[#14141a] px-3.5 py-2 text-sm text-white focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="set-year"
                          className="mb-1 block text-xs font-medium text-zinc-400"
                        >
                          Pilot Year
                        </label>
                        <input
                          id="set-year"
                          type="text"
                          value={pilotYear}
                          onChange={(e) => setPilotYear(e.target.value)}
                          className="w-full rounded-xl bg-[#14141a] px-3.5 py-2 font-mono text-sm text-white focus:outline-none"
                        />
                      </div>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="set-goal"
                          className="mb-1 block text-xs font-medium text-zinc-400"
                        >
                          Default Daily Step Goal
                        </label>
                        <input
                          id="set-goal"
                          type="number"
                          value={dailyStepGoal}
                          onChange={(e) => setDailyStepGoal(e.target.value)}
                          className="w-full rounded-xl bg-[#14141a] px-3.5 py-2 text-sm text-white tabular-nums focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="set-anom"
                          className="mb-1 block text-xs font-medium text-zinc-400"
                        >
                          Anomaly Threshold (steps/day)
                        </label>
                        <input
                          id="set-anom"
                          type="number"
                          value={anomalyLimit}
                          onChange={(e) => setAnomalyLimit(e.target.value)}
                          className="w-full rounded-xl bg-[#14141a] px-3.5 py-2 text-sm text-white tabular-nums focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Row 2: Workspace Emblem Upload */}
                <div className="grid grid-cols-1 gap-4 rounded-2xl bg-[#08080b] p-5 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <h3 className="text-sm font-semibold text-white">
                      Workspace emblem
                    </h3>
                    <p className="mt-1 text-xs text-zinc-400">
                      Upload a logo or portrait shown in the admin console and
                      pilot invites.
                    </p>
                  </div>
                  <div className="lg:col-span-7 lg:max-w-lg">
                    <label
                      onDragOver={(e) => {
                        e.preventDefault();
                        setIsDragging(true);
                      }}
                      onDragLeave={() => setIsDragging(false)}
                      onDrop={(e) => {
                        e.preventDefault();
                        setIsDragging(false);
                        const file = e.dataTransfer.files?.[0];
                        if (file) processEmblem(file);
                      }}
                      className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl px-6 py-6 text-center transition ${
                        isDragging
                          ? "bg-[#16161c]"
                          : "bg-[#14141a] hover:bg-[#191922]"
                      }`}
                    >
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#08080b] text-blue-400">
                        <UploadCloud className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <p className="mt-2.5 text-xs text-zinc-300">
                        <span className="font-semibold text-white underline">
                          Click to upload
                        </span>{" "}
                        or drag and drop
                      </p>
                      <p className="mt-1 text-[11px] text-zinc-500">
                        SVG, PNG, JPG (max 800×400px)
                      </p>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          if (f) processEmblem(f);
                        }}
                        className="sr-only"
                      />
                    </label>
                  </div>
                </div>

                {/* Row 3: Privacy & Moderation Switches */}
                <div className="grid grid-cols-1 gap-4 rounded-2xl bg-[#08080b] p-5 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <h3 className="text-sm font-semibold text-white">
                      Privacy &amp; prayer walk rules
                    </h3>
                    <p className="mt-1 text-xs text-zinc-400">
                      Control route privacy, testimony moderation, and daily
                      Scripture reminders.
                    </p>
                  </div>
                  <div className="space-y-4 lg:col-span-7 lg:max-w-lg">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-white">
                            Enforce private GPS routes
                          </span>
                          <span className="rounded-md bg-[#1a1a24] px-2 py-0.5 text-[11px] font-semibold text-blue-300">
                            Required
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs text-zinc-400">
                          Only combined church, city, and country totals appear
                          publicly.
                        </p>
                      </div>
                      <ToggleSwitch
                        checked={enforcePrivateRoutes}
                        onChange={() => setEnforcePrivateRoutes((p) => !p)}
                        ariaLabel="Enforce private GPS routes"
                      />
                    </div>

                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span className="text-sm font-medium text-white">
                          Moderate shared prayer requests
                        </span>
                        <p className="mt-0.5 text-xs text-zinc-400">
                          Review shared testimonies before they appear in city
                          feeds.
                        </p>
                      </div>
                      <ToggleSwitch
                        checked={moderateRequests}
                        onChange={() => setModerateRequests((p) => !p)}
                        ariaLabel="Moderate shared prayer requests"
                      />
                    </div>

                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span className="text-sm font-medium text-white">
                          Daily Bible verse push reminders
                        </span>
                        <p className="mt-0.5 text-xs text-zinc-400">
                          Send morning Scripture &amp; prayer topic alerts to
                          opted-in walkers.
                        </p>
                      </div>
                      <ToggleSwitch
                        checked={dailyVersePush}
                        onChange={() => setDailyVersePush((p) => !p)}
                        ariaLabel="Daily Bible verse push reminders"
                      />
                    </div>
                  </div>
                </div>

                {/* Row 4: Devices */}
                <div className="grid grid-cols-1 gap-4 rounded-2xl bg-[#08080b] p-5 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <h3 className="text-sm font-semibold text-white">Devices</h3>
                    <p className="mt-1 text-xs text-zinc-400">
                      Active organiser sessions connected to the RevivalStep
                      admin console.
                    </p>
                  </div>
                  <div className="space-y-2.5 lg:col-span-7 lg:max-w-lg">
                    {sessions.map((s) => (
                      <div
                        key={s.id}
                        className="flex items-center justify-between gap-3 rounded-2xl bg-[#14141a] px-4 py-3"
                      >
                        <div className="flex items-center gap-3">
                          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#08080b] text-zinc-300">
                            <Laptop className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <div>
                            <p className="text-xs font-semibold text-white">
                              {s.device}
                            </p>
                            <p className="text-[11px] text-zinc-400">
                              {s.location}
                            </p>
                          </div>
                        </div>
                        {s.current ? (
                          <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                            This device
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() =>
                              setSessions((prev) =>
                                prev.filter((item) => item.id !== s.id),
                              )
                            }
                            className="cursor-pointer text-xs font-semibold text-rose-400 hover:text-rose-300"
                          >
                            Terminate
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {activeTab === "cycle" && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 gap-4 rounded-2xl bg-[#08080b] p-5 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <h3 className="text-sm font-semibold text-white">
                      Church pilot rotation cycle
                    </h3>
                    <p className="mt-1 text-xs text-zinc-400">
                      Configure how many global prayer-walk weeks run between
                      featured church pilot spotlights.
                    </p>
                  </div>
                  <div className="space-y-4 lg:col-span-7 lg:max-w-lg">
                    <CustomSelect
                      ariaLabel="Global weeks per cycle"
                      size="md"
                      value={generalWeeksPerCycle}
                      onChange={setGeneralWeeksPerCycle}
                      options={[
                        { value: "1", label: "1 Global → 1 Church Spotlight" },
                        { value: "2", label: "2 Global → 1 Church Spotlight" },
                        { value: "3", label: "3 Global → 1 Church Spotlight" },
                      ]}
                    />

                    <div className="rounded-2xl bg-[#14141a] p-4">
                      <p className="mb-2.5 text-[11px] font-semibold tracking-wider text-zinc-400 uppercase">
                        Live 6-Week Cycle Preview
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {cyclePreviewSlots.map((slot, idx) => (
                          <span
                            key={idx}
                            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
                              slot.isGroup
                                ? "bg-[#1a1a24] text-blue-200"
                                : "bg-[#08080b] text-zinc-300"
                            }`}
                          >
                            {slot.dotClass && (
                              <span
                                className={`h-2 w-2 rounded-full ${slot.dotClass}`}
                              />
                            )}
                            {slot.label}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 rounded-2xl bg-[#08080b] p-5 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <h3 className="text-sm font-semibold text-white">
                      Church group rotation order
                    </h3>
                    <p className="mt-1 text-xs text-zinc-400">
                      Reorder pilot churches to control upcoming spotlight
                      walks.
                    </p>
                  </div>
                  <div className="space-y-2 lg:col-span-7 lg:max-w-lg">
                    {groupOrder.map((grp, idx) => (
                      <div
                        key={grp.id}
                        className="flex items-center justify-between rounded-2xl bg-[#14141a] px-4 py-3 text-xs"
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="font-mono text-zinc-500">
                            #{idx + 1}
                          </span>
                          <span
                            className={`h-2.5 w-2.5 rounded-full ${grp.dotClass}`}
                          />
                          <span className="font-semibold text-white">
                            {grp.name}
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            disabled={idx === 0}
                            onClick={() => moveGroup(idx, "up")}
                            aria-label={`Move ${grp.name} up`}
                            className="cursor-pointer rounded-lg bg-[#08080b] p-1.5 text-zinc-300 hover:text-white disabled:opacity-30"
                          >
                            <ArrowUp className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            disabled={idx === groupOrder.length - 1}
                            onClick={() => moveGroup(idx, "down")}
                            aria-label={`Move ${grp.name} down`}
                            className="cursor-pointer rounded-lg bg-[#08080b] p-1.5 text-zinc-300 hover:text-white disabled:opacity-30"
                          >
                            <ArrowDown className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "holidays" && (
              <div className="grid grid-cols-1 gap-4 rounded-2xl bg-[#08080b] p-5 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <h3 className="text-sm font-semibold text-white">
                    Skip dates &amp; holiday pauses
                  </h3>
                  <p className="mt-1 text-xs text-zinc-400">
                    Scheduled church walks automatically shift past configured
                    holiday dates.
                  </p>
                </div>
                <div className="space-y-4 lg:col-span-7 lg:max-w-lg">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!newHolidayName.trim() || !newHolidayDate) return;
                      setHolidays((prev) =>
                        [
                          ...prev,
                          {
                            id: `h-${Date.now()}`,
                            date: newHolidayDate,
                            name: newHolidayName.trim(),
                          },
                        ].sort((a, b) => a.date.localeCompare(b.date)),
                      );
                      setNewHolidayName("");
                    }}
                    className="grid gap-2.5 sm:grid-cols-12"
                  >
                    <CustomDatePicker
                      ariaLabel="Holiday date"
                      format="iso"
                      value={newHolidayDate}
                      onChange={setNewHolidayDate}
                      className="sm:col-span-4"
                      buttonClassName="py-2 bg-[#14141a]"
                    />
                    <input
                      type="text"
                      required
                      value={newHolidayName}
                      onChange={(e) => setNewHolidayName(e.target.value)}
                      placeholder="Holiday reason..."
                      className="rounded-xl bg-[#14141a] px-3 py-2 text-xs text-white placeholder:text-zinc-500 focus:outline-none sm:col-span-5"
                    />
                    <button
                      type="submit"
                      className="inline-flex cursor-pointer items-center justify-center gap-1 rounded-xl bg-[#1e1e26] px-3 py-2 text-xs font-medium text-white hover:bg-[#282834] sm:col-span-3"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Add
                    </button>
                  </form>

                  <div className="space-y-2">
                    {holidays.map((hol) => (
                      <div
                        key={hol.id}
                        className="flex items-center justify-between gap-3 rounded-2xl bg-[#14141a] px-4 py-3 text-xs"
                      >
                        <div className="flex items-center gap-2.5">
                          <CalendarDays className="h-4 w-4 text-amber-400" />
                          <div>
                            <p className="font-semibold text-white">
                              {hol.name}
                            </p>
                            <p className="font-mono text-[11px] text-zinc-400">
                              {hol.date}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            setHolidays((prev) =>
                              prev.filter((h) => h.id !== hol.id),
                            )
                          }
                          aria-label={`Remove ${hol.name}`}
                          className="cursor-pointer rounded-lg p-1.5 text-zinc-400 hover:bg-rose-500/15 hover:text-rose-300"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "roles" && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 gap-4 rounded-2xl bg-[#08080b] p-5 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <h3 className="text-sm font-semibold text-white">
                      Moderator role presets
                    </h3>
                    <p className="mt-1 text-xs text-zinc-400">
                      Roles assignable to church leaders and support staff.
                    </p>
                  </div>
                  <div className="space-y-3 lg:col-span-7 lg:max-w-lg">
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        const val = newRole.trim();
                        if (!val || rolePresets.includes(val)) return;
                        setRolePresets((prev) => [...prev, val]);
                        setNewRole("");
                      }}
                      className="flex gap-2"
                    >
                      <input
                        type="text"
                        value={newRole}
                        onChange={(e) => setNewRole(e.target.value)}
                        placeholder="Add role..."
                        className="flex-1 rounded-xl bg-[#14141a] px-3.5 py-2 text-xs text-white placeholder:text-zinc-500 focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="cursor-pointer rounded-xl bg-[#1e1e26] px-4 py-2 text-xs font-medium text-white hover:bg-[#282834]"
                      >
                        Add Role
                      </button>
                    </form>
                    <div className="flex flex-wrap gap-2">
                      {rolePresets.map((role) => (
                        <span
                          key={role}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#14141a] px-3 py-1.5 text-xs font-medium text-zinc-200"
                        >
                          {role}
                          <button
                            type="button"
                            onClick={() =>
                              setRolePresets((prev) =>
                                prev.filter((r) => r !== role),
                              )
                            }
                            aria-label={`Remove ${role}`}
                            className="cursor-pointer text-zinc-400 hover:text-rose-400"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 rounded-2xl bg-[#08080b] p-5 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <h3 className="text-sm font-semibold text-white">
                      Daily prayer topic presets
                    </h3>
                    <p className="mt-1 text-xs text-zinc-400">
                      Guided prayer topics shown in the mobile app before each
                      walk.
                    </p>
                  </div>
                  <div className="space-y-3 lg:col-span-7 lg:max-w-lg">
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        const val = newTopic.trim();
                        if (!val || topicPresets.includes(val)) return;
                        setTopicPresets((prev) => [...prev, val]);
                        setNewTopic("");
                      }}
                      className="flex gap-2"
                    >
                      <input
                        type="text"
                        value={newTopic}
                        onChange={(e) => setNewTopic(e.target.value)}
                        placeholder="Add prayer topic..."
                        className="flex-1 rounded-xl bg-[#14141a] px-3.5 py-2 text-xs text-white placeholder:text-zinc-500 focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="cursor-pointer rounded-xl bg-[#1e1e26] px-4 py-2 text-xs font-medium text-white hover:bg-[#282834]"
                      >
                        Add Topic
                      </button>
                    </form>
                    <div className="space-y-2">
                      {topicPresets.map((topic) => (
                        <div
                          key={topic}
                          className="flex items-center justify-between gap-2 rounded-2xl bg-[#14141a] px-4 py-2.5 text-xs"
                        >
                          <span className="font-medium text-zinc-200">
                            {topic}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setTopicPresets((prev) =>
                                prev.filter((t) => t !== topic),
                              )
                            }
                            aria-label={`Remove ${topic}`}
                            className="cursor-pointer rounded-lg p-1 text-zinc-400 hover:bg-rose-500/15 hover:text-rose-300"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "access" && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 gap-4 rounded-2xl bg-[#08080b] p-5 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <h3 className="text-sm font-semibold text-white">
                      Admin Accounts &amp; Roles
                    </h3>
                    <p className="mt-1 text-xs text-zinc-400">
                      Super Admin, Event Manager, and Support Staff accounts.
                    </p>
                  </div>
                  <div className="space-y-3 lg:col-span-7 lg:max-w-lg">
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (!newAdminEmail.trim()) return;
                        setAdmins((prev) => [
                          ...prev,
                          {
                            id: `adm-${Date.now()}`,
                            name: newAdminName.trim() || newAdminEmail.trim(),
                            email: newAdminEmail.trim().toLowerCase(),
                            role: "Event Manager",
                            twoFactor: true,
                            lastActive: "Invited",
                          },
                        ]);
                        setNewAdminName("");
                        setNewAdminEmail("");
                      }}
                      className="grid gap-2 sm:grid-cols-12"
                    >
                      <input
                        type="text"
                        value={newAdminName}
                        onChange={(e) => setNewAdminName(e.target.value)}
                        placeholder="Name"
                        className="rounded-xl bg-[#14141a] px-3 py-2 text-xs text-white placeholder:text-zinc-500 focus:outline-none sm:col-span-4"
                      />
                      <input
                        type="email"
                        required
                        value={newAdminEmail}
                        onChange={(e) => setNewAdminEmail(e.target.value)}
                        placeholder="admin@revivalsteps.com"
                        className="rounded-xl bg-[#14141a] px-3 py-2 text-xs text-white placeholder:text-zinc-500 focus:outline-none sm:col-span-5"
                      />
                      <button
                        type="submit"
                        className="inline-flex cursor-pointer items-center justify-center gap-1 rounded-xl bg-[#1e1e26] px-3 py-2 text-xs font-medium text-white hover:bg-[#282834] sm:col-span-3"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        Add
                      </button>
                    </form>

                    <div className="space-y-2">
                      {admins.map((acc) => (
                        <div
                          key={acc.id}
                          className="flex items-center justify-between rounded-2xl bg-[#14141a] px-4 py-3 text-xs"
                        >
                          <div>
                            <p className="font-semibold text-white">
                              {acc.name}
                            </p>
                            <p className="text-[11px] text-zinc-400">
                              {acc.email} · {acc.role}
                            </p>
                          </div>
                          <span className="rounded-full bg-[#1a1a24] px-2.5 py-0.5 text-[10px] font-medium text-blue-300">
                            {acc.twoFactor ? "2FA On" : "2FA Optional"}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Audit Log */}
                <div className="rounded-2xl bg-[#08080b] p-5">
                  <h3 className="font-display text-sm font-semibold text-white">
                    Admin Audit Log
                  </h3>
                  <div className="mt-3 overflow-x-auto">
                    <table className="w-full min-w-[600px] text-left text-xs">
                      <thead className="text-zinc-400">
                        <tr>
                          <th className="pb-2.5 font-medium">Actor</th>
                          <th className="pb-2.5 font-medium">Module</th>
                          <th className="pb-2.5 font-medium">Action</th>
                          <th className="pb-2.5 text-right font-medium">
                            Timestamp
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {AUDIT_LOGS.map((entry) => (
                          <tr key={entry.id}>
                            <td className="py-2.5 pr-4 font-medium text-white">
                              {entry.actor}
                            </td>
                            <td className="py-2.5 pr-4">
                              <span className="rounded-full bg-[#14141a] px-2.5 py-0.5 text-[11px] text-zinc-300">
                                {entry.module}
                              </span>
                            </td>
                            <td className="py-2.5 pr-4 text-zinc-300">
                              {entry.action}
                            </td>
                            <td className="py-2.5 text-right text-zinc-500">
                              {entry.timestamp}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Danger / Reset Row */}
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#08080b] p-5">
                  <div>
                    <h3 className="text-sm font-semibold text-rose-400">
                      Reset settings
                    </h3>
                    <p className="mt-0.5 text-xs text-zinc-400">
                      Restore step goals, pilot rotation, and presets back to
                      defaults.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setResetModalOpen(true)}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-rose-500/15 px-4 py-2 text-xs font-semibold text-rose-300 transition hover:bg-rose-500/25"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    Reset All Settings
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Reset Confirmation Modal */}
      <AdminModal
        open={resetModalOpen}
        onClose={() => setResetModalOpen(false)}
        title="Reset Settings to Defaults?"
        subtitle="Restores default 8,000 step goal, skip dates, and presets."
      >
        <div className="space-y-4">
          <p className="text-xs leading-relaxed text-zinc-300">
            Any custom skip dates, role presets, or step goal edits will be
            replaced with the initial RevivalStep demo defaults.
          </p>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setResetModalOpen(false)}
              className="cursor-pointer rounded-full bg-[#16161c] px-4 py-2 text-xs font-medium text-zinc-300 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleResetDefaults}
              className="cursor-pointer rounded-full bg-rose-600 px-5 py-2 text-xs font-medium text-white hover:bg-rose-500"
            >
              Confirm Reset
            </button>
          </div>
        </div>
      </AdminModal>
    </AdminShell>
  );
}
