"use client";

import { useMemo, useState } from "react";
import {
  Building2,
  Check,
  CheckCircle2,
  ChevronRight,
  Copy,
  Download,
  FileSpreadsheet,
  Footprints,
  Link2,
  Lock,
  Mail,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  Table2,
  Triangle,
  Upload,
  User,
  UserCheck,
  UserX,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { AdminModal } from "@/components/admin/shared/AdminModal";
import { CustomSelect } from "@/components/admin/shared/CustomSelect";
import { RoundCheckbox } from "@/components/admin/shared/RoundCheckbox";
import {
  DEMO_SUBSCRIBERS,
  type SubscriberRecord,
} from "@/lib/admin-demo-data";

type SheetTab = "all" | "Church Pilot" | "Pro Walker" | "Newsletter" | "inactive";

const SAMPLE_SUBSCRIBERS_CSV = `Name,Email,Church,Plan
Hannah George,hannah.g@gracecity.org.uk,Grace City Church,Church Pilot
Marcus Reed,marcus.reed@example.com,Hill Country Chapel,Pro Walker
Priya Menon,priya.menon@newhopekochi.in,New Hope Fellowship,Newsletter`;

const PLAN_DOT_CLASS: Record<SubscriberRecord["plan"], string> = {
  "Church Pilot": "bg-[#0015ff]",
  "Pro Walker": "bg-emerald-500",
  Newsletter: "bg-amber-500",
};

function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");
}

export default function AdminSubscribersPage() {
  const [subscribers, setSubscribers] =
    useState<SubscriberRecord[]>(DEMO_SUBSCRIBERS);
  const [activeTab, setActiveTab] = useState<SheetTab>("all");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [copiedPath, setCopiedPath] = useState(false);

  // Add / Edit Modal
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<SubscriberRecord | null>(null);
  const [nameInput, setNameInput] = useState("");
  const [emailInput, setEmailInput] = useState("");
  const [churchInput, setChurchInput] = useState("");
  const [cityInput, setCityInput] = useState("");
  const [planInput, setPlanInput] =
    useState<SubscriberRecord["plan"]>("Church Pilot");

  // Bulk CSV Import Modal
  const [csvOpen, setCsvOpen] = useState(false);
  const [csvText, setCsvText] = useState(SAMPLE_SUBSCRIBERS_CSV);

  const filteredSubscribers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return subscribers.filter((s) => {
      const isInactive = s.status === "Cancelled" || s.status === "Expired";
      if (activeTab === "inactive") {
        if (!isInactive) return false;
      } else {
        if (isInactive && statusFilter === "all") return false;
        if (activeTab !== "all" && s.plan !== activeTab) return false;
      }
      if (statusFilter !== "all" && s.status !== statusFilter) return false;
      if (q) {
        const hay =
          `${s.id} ${s.name} ${s.email} ${s.church} ${s.city} ${s.plan}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [subscribers, activeTab, statusFilter, search]);

  const activeCount = useMemo(
    () =>
      subscribers.filter((s) => s.status === "Active" || s.status === "Trial")
        .length,
    [subscribers],
  );

  const newsletterCount = useMemo(
    () => subscribers.filter((s) => s.plan === "Newsletter").length,
    [subscribers],
  );

  const allFilteredSelected =
    filteredSubscribers.length > 0 &&
    filteredSubscribers.every((s) => selectedIds.includes(s.id));

  function toggleSelectAll() {
    if (allFilteredSelected) {
      const visible = new Set(filteredSubscribers.map((s) => s.id));
      setSelectedIds((prev) => prev.filter((id) => !visible.has(id)));
    } else {
      setSelectedIds((prev) =>
        Array.from(new Set([...prev, ...filteredSubscribers.map((s) => s.id)])),
      );
    }
  }

  function toggleRow(id: string) {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  }

  function handleBulkStatus(makeActive: boolean) {
    if (selectedIds.length === 0) return;
    const set = new Set(selectedIds);
    setSubscribers((prev) =>
      prev.map((s) =>
        set.has(s.id)
          ? { ...s, status: makeActive ? "Active" : "Cancelled" }
          : s,
      ),
    );
    setSelectedIds([]);
  }

  function handleCopyPath() {
    navigator.clipboard?.writeText("/admin/subscribers");
    setCopiedPath(true);
    window.setTimeout(() => setCopiedPath(false), 1600);
  }

  function openAddModal() {
    setEditing(null);
    setNameInput("");
    setEmailInput("");
    setChurchInput("");
    setCityInput("London, UK");
    setPlanInput(
      activeTab !== "all" && activeTab !== "inactive"
        ? activeTab
        : "Church Pilot",
    );
    setFormOpen(true);
  }

  function openEditModal(s: SubscriberRecord) {
    setEditing(s);
    setNameInput(s.name);
    setEmailInput(s.email);
    setChurchInput(s.church);
    setCityInput(s.city);
    setPlanInput(s.plan);
    setFormOpen(true);
  }

  function handleSaveSubscriber(e: React.FormEvent) {
    e.preventDefault();
    if (!nameInput.trim() || !emailInput.trim()) return;
    if (editing) {
      setSubscribers((prev) =>
        prev.map((s) =>
          s.id === editing.id
            ? {
                ...s,
                name: nameInput.trim(),
                email: emailInput.trim().toLowerCase(),
                church: churchInput.trim() || "Independent Walker",
                city: cityInput.trim() || "Global",
                plan: planInput,
              }
            : s,
        ),
      );
    } else {
      const next: SubscriberRecord = {
        id: `sub-${101 + subscribers.length}`,
        name: nameInput.trim(),
        email: emailInput.trim().toLowerCase(),
        church: churchInput.trim() || "Independent Walker",
        city: cityInput.trim() || "Global",
        plan: planInput,
        source: "app",
        status: "Active",
        stepsThisMonth: 0,
        joinedAt: "Dec 22, 2026",
        renewalDate: planInput === "Newsletter" ? "—" : "Jan 22, 2027",
      };
      setSubscribers((prev) => [next, ...prev]);
    }
    setFormOpen(false);
  }

  function handleToggleSingleStatus(s: SubscriberRecord) {
    const isActive = s.status === "Active" || s.status === "Trial";
    setSubscribers((prev) =>
      prev.map((row) =>
        row.id === s.id
          ? { ...row, status: isActive ? "Cancelled" : "Active" }
          : row,
      ),
    );
  }

  const existingEmails = useMemo(
    () => new Set(subscribers.map((s) => s.email.trim().toLowerCase())),
    [subscribers],
  );

  const parsedCsvRows = useMemo(() => {
    const lines = csvText
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length === 0) return [];
    const startIdx = lines[0].toLowerCase().includes("email") ? 1 : 0;
    const seen = new Set<string>();

    return lines.slice(startIdx).map((line, idx) => {
      const [
        rawName = "",
        rawEmail = "",
        rawChurch = "Independent Walker",
        rawPlan = "Newsletter",
      ] = line.split(",").map((c) => c.trim());
      const email = rawEmail.toLowerCase();
      const plan: SubscriberRecord["plan"] =
        rawPlan === "Church Pilot" ||
        rawPlan === "Pro Walker" ||
        rawPlan === "Newsletter"
          ? rawPlan
          : "Newsletter";
      const hasRequired = Boolean(rawName && email && email.includes("@"));
      const isDuplicate =
        Boolean(email) && (existingEmails.has(email) || seen.has(email));
      if (email) seen.add(email);
      return {
        key: idx,
        name: rawName,
        email,
        church: rawChurch || "Independent Walker",
        plan,
        isDuplicate,
        valid: hasRequired && !isDuplicate,
      };
    });
  }, [csvText, existingEmails]);

  function handleImportCsv() {
    const valid = parsedCsvRows.filter((r) => r.valid);
    if (valid.length === 0) return;
    const added: SubscriberRecord[] = valid.map((r, i) => ({
      id: `sub-${Date.now()}-${i}`,
      name: r.name,
      email: r.email,
      church: r.church,
      city: "Global",
      plan: r.plan,
      source: "footer",
      status: "Active",
      stepsThisMonth: 0,
      joinedAt: "Dec 22, 2026",
      renewalDate: r.plan === "Newsletter" ? "—" : "Jan 22, 2027",
    }));
    setSubscribers((prev) => [...added, ...prev]);
    setCsvOpen(false);
  }

  function handleExportCsv() {
    const header = "ID,Name,Email,Church,City,Plan,Status,Monthly Steps";
    const rows = filteredSubscribers.map(
      (s) =>
        `"${s.id}","${s.name}","${s.email}","${s.church}","${s.city}","${s.plan}","${s.status}",${s.stepsThisMonth}`,
    );
    const blob = new Blob([[header, ...rows].join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "revivalstep-subscribers-directory.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  const tabs: { id: SheetTab; label: string }[] = [
    { id: "all", label: "All Subscribers" },
    { id: "Church Pilot", label: "Church Pilot" },
    { id: "Pro Walker", label: "Pro Walker" },
    { id: "Newsletter", label: "Newsletter" },
    { id: "inactive", label: "Inactive" },
  ];

  return (
    <AdminShell
      title="Subscribers"
      subtitle="Spreadsheet directory for church pilot plans, Pro Walkers, and newsletter captures"
    >
      {/* Floating Borderless Sheet over RevivalStep Gradient */}
      <div className="overflow-hidden rounded-[24px] bg-[#101013] shadow-[0_24px_70px_rgba(0,0,0,0.6)]">
        {/* Breadcrumb Header Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-[#0c0c10] px-5 py-3 sm:px-7">
          <div className="flex flex-wrap items-center gap-1.5 text-xs text-zinc-400">
            <span className="font-medium text-zinc-200">Admin</span>
            <ChevronRight className="h-3.5 w-3.5 text-zinc-600" aria-hidden="true" />
            <span>Directory</span>
            <ChevronRight className="h-3.5 w-3.5 text-zinc-600" aria-hidden="true" />
            <span className="font-mono font-medium text-white">
              /subscribers
            </span>
            <button
              type="button"
              onClick={handleCopyPath}
              aria-label="Copy subscribers route path"
              title="Copy route"
              className="ml-1 cursor-pointer rounded-md p-1 text-zinc-400 transition hover:bg-white/[0.06] hover:text-white"
            >
              {copiedPath ? (
                <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCsvOpen(true)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#16161c] px-3.5 py-1.5 text-xs font-medium text-zinc-200 transition hover:bg-[#1e1e26] hover:text-white"
            >
              <Upload className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
              Bulk CSV Import
            </button>
            <button
              type="button"
              onClick={openAddModal}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#0015ff] px-4 py-1.5 text-xs font-medium text-white transition hover:bg-[#0004ff]"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              Add Subscriber
            </button>
          </div>
        </div>

        {/* Title, Subtitle & 3 Stat Pills */}
        <div className="px-5 pt-6 pb-6 sm:px-7">
          <div className="flex items-center gap-2.5">
            <h2
              id="subscribers-table-title"
              className="font-display text-2xl font-semibold tracking-tight text-white sm:text-[26px]"
            >
              Subscriber Management Directory
            </h2>
            <Lock
              className="h-4 w-4 text-zinc-500"
              aria-label="Super Admin & Event Manager Access"
            />
          </div>
          <p className="mt-1.5 text-sm text-zinc-400">
            Manage church pilot groups, Pro Walker subscriptions, and website
            newsletter signups in one sheet.
          </p>

          {/* 3 Rounded Stat Pills */}
          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#16161c] px-3 py-1.5 text-xs font-medium text-zinc-200">
              <span className="flex -space-x-1.5" aria-hidden="true">
                {["DM", "ST", "HB"].map((init) => (
                  <span
                    key={init}
                    className="flex h-5 w-5 items-center justify-center rounded-full bg-[#0015ff] text-[9px] font-semibold text-white"
                  >
                    {init}
                  </span>
                ))}
              </span>
              4 church pilot leads
            </span>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#16161c] px-3 py-1.5 text-xs font-medium text-zinc-200 tabular-nums">
              <Table2 className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
              {activeCount} active records
            </span>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#16161c] px-3 py-1.5 text-xs font-medium text-zinc-200 tabular-nums">
              <Triangle
                className="h-3 w-3 text-emerald-400"
                aria-hidden="true"
              />
              {newsletterCount} newsletter signups
            </span>
          </div>

          {/* Segmented Tabs + Search / Filter Row */}
          <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="tablist"
              aria-label="Filter subscribers by plan or status"
              className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-[#08080b] p-1"
            >
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-medium transition ${
                      isActive
                        ? "bg-[#1a1a24] text-white"
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative flex-1 sm:w-60 sm:flex-initial">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search name, email, church..."
                  aria-label="Search subscribers"
                  className="w-full rounded-xl bg-[#08080b] py-1.5 pr-3 pl-8 text-xs text-white placeholder:text-zinc-500 focus:bg-[#14141a] focus:outline-none"
                />
              </div>

              <CustomSelect
                ariaLabel="Filter by status"
                size="sm"
                rounded="xl"
                value={statusFilter}
                onChange={setStatusFilter}
                className="w-36"
                options={[
                  { value: "all", label: "All Statuses" },
                  { value: "Active", label: "Active" },
                  { value: "Trial", label: "Trial" },
                  { value: "Expired", label: "Expired" },
                  { value: "Cancelled", label: "Cancelled" },
                ]}
              />

              <button
                type="button"
                onClick={() => setSubscribers(DEMO_SUBSCRIBERS)}
                aria-label="Reset demo subscribers"
                title="Reset demo rows"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl bg-[#16161c] text-zinc-300 transition hover:bg-[#1e1e26] hover:text-white"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={handleExportCsv}
                aria-label="Export subscribers CSV"
                title="Export CSV"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl bg-[#16161c] text-zinc-300 transition hover:bg-[#1e1e26] hover:text-white"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Bulk Selection Strip */}
          {selectedIds.length > 0 && (
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#0015ff]/15 px-4 py-2 text-xs">
              <span className="font-semibold text-blue-200 tabular-nums">
                {selectedIds.length} subscriber(s) selected
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleBulkStatus(true)}
                  className="cursor-pointer rounded-lg bg-emerald-500/20 px-2.5 py-1 font-semibold text-emerald-300 hover:bg-emerald-500/30"
                >
                  Activate
                </button>
                <button
                  type="button"
                  onClick={() => handleBulkStatus(false)}
                  className="cursor-pointer rounded-lg bg-red-500/20 px-2.5 py-1 font-semibold text-red-300 hover:bg-red-500/30"
                >
                  Deactivate
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedIds([])}
                  className="cursor-pointer px-2 py-1 font-medium text-zinc-400 hover:text-white"
                >
                  Clear
                </button>
              </div>
            </div>
          )}

          {/* Spreadsheet-Style Table (Borderless Dark Grid) */}
          <div
            tabIndex={0}
            role="region"
            aria-labelledby="subscribers-table-title"
            className="mt-4 overflow-x-auto rounded-2xl bg-[#08080b]"
          >
            <table className="w-full min-w-[880px] text-left text-sm">
              <thead className="bg-[#0d0d12] text-xs font-medium text-zinc-400">
                <tr>
                  <th className="w-36 px-4 py-3 font-medium">
                    <div className="flex items-center gap-3">
                      <RoundCheckbox
                        checked={allFilteredSelected}
                        onChange={toggleSelectAll}
                        ariaLabel="Select all visible subscribers"
                      />
                      <span>ID</span>
                    </div>
                  </th>
                  <th className="min-w-56 px-4 py-3 font-medium">
                    <div className="flex items-center gap-1.5">
                      <User className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
                      <span>Subscriber</span>
                    </div>
                  </th>
                  <th className="min-w-44 px-4 py-3 font-medium">
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-1.5">
                        <Building2
                          className="h-3.5 w-3.5 text-zinc-500"
                          aria-hidden="true"
                        />
                        <span>Church / Plan</span>
                      </span>
                      <Link2
                        className="h-3.5 w-3.5 text-zinc-600"
                        aria-hidden="true"
                      />
                    </div>
                  </th>
                  <th className="min-w-32 px-4 py-3 font-medium">
                    <div className="flex items-center gap-1.5">
                      <Mail className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
                      <span>Source</span>
                    </div>
                  </th>
                  <th className="min-w-36 px-4 py-3 font-medium">
                    <div className="flex items-center gap-1.5">
                      <Footprints
                        className="h-3.5 w-3.5 text-zinc-500"
                        aria-hidden="true"
                      />
                      <span>Monthly Steps</span>
                    </div>
                  </th>
                  <th className="min-w-36 px-4 py-3 text-right font-medium">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="text-[13px]">
                {filteredSubscribers.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-4 py-12 text-center text-sm text-zinc-500"
                    >
                      No subscribers match the current filter.
                    </td>
                  </tr>
                ) : (
                  filteredSubscribers.map((s, idx) => {
                    const isChecked = selectedIds.includes(s.id);
                    const isActive =
                      s.status === "Active" || s.status === "Trial";
                    return (
                      <tr
                        key={s.id}
                        className={`transition hover:bg-white/[0.04] ${
                          isChecked
                            ? "bg-[#0015ff]/10"
                            : idx % 2 === 1
                              ? "bg-white/[0.015]"
                              : ""
                        }`}
                      >
                        <th className="px-4 py-2.5 font-mono text-xs font-semibold text-zinc-400">
                          <div className="flex items-center gap-3">
                            <RoundCheckbox
                              checked={isChecked}
                              onChange={() => toggleRow(s.id)}
                              ariaLabel={`Select ${s.name}`}
                            />
                            <span>{s.id.toUpperCase()}</span>
                          </div>
                        </th>

                        <td className="px-4 py-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex min-w-0 items-center gap-2.5">
                              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#16161e] text-[10px] font-semibold text-blue-300">
                                {getInitials(s.name)}
                              </span>
                              <div className="min-w-0">
                                <p className="truncate font-medium text-white">
                                  {s.name}
                                </p>
                                <p className="truncate text-[11px] text-zinc-400">
                                  {s.email}
                                </p>
                              </div>
                            </div>
                            {!isActive && (
                              <span className="rounded-full bg-zinc-800 px-2 py-0.5 text-[10px] font-semibold text-zinc-400">
                                {s.status}
                              </span>
                            )}
                          </div>
                        </td>

                        <td className="px-4 py-2.5">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#16161c] px-2.5 py-0.5 text-xs font-medium text-zinc-200">
                            <span
                              className={`h-2 w-2 rounded-full ${PLAN_DOT_CLASS[s.plan]}`}
                            />
                            {s.plan}
                          </span>
                          <p className="mt-0.5 text-[11px] text-zinc-500">
                            {s.church} · {s.city}
                          </p>
                        </td>

                        <td className="px-4 py-2.5 text-xs text-zinc-400">
                          via {s.source}
                        </td>

                        <td className="px-4 py-2.5 tabular-nums">
                          <div className="flex items-center gap-2">
                            <CheckCircle2
                              className={`h-4 w-4 shrink-0 ${
                                isActive ? "text-emerald-400" : "text-zinc-600"
                              }`}
                              aria-hidden="true"
                            />
                            <span className="font-semibold text-zinc-200">
                              {s.stepsThisMonth.toLocaleString()}
                            </span>
                          </div>
                        </td>

                        <td className="px-4 py-2.5 text-right">
                          <div className="inline-flex items-center justify-end gap-1.5">
                            <button
                              type="button"
                              onClick={() => openEditModal(s)}
                              aria-label={`Edit ${s.name}`}
                              className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-[#16161c] px-2.5 py-1 text-xs font-medium text-zinc-200 transition hover:bg-[#1e1e26] hover:text-white"
                            >
                              <Pencil className="h-3 w-3" aria-hidden="true" />
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => handleToggleSingleStatus(s)}
                              aria-label={
                                isActive
                                  ? `Deactivate ${s.name}`
                                  : `Activate ${s.name}`
                              }
                              title={isActive ? "Deactivate" : "Reactivate"}
                              className="cursor-pointer rounded-lg bg-[#16161c] p-1.5 text-zinc-400 transition hover:bg-[#1e1e26] hover:text-white"
                            >
                              {isActive ? (
                                <UserX className="h-3.5 w-3.5" aria-hidden="true" />
                              ) : (
                                <UserCheck
                                  className="h-3.5 w-3.5 text-emerald-400"
                                  aria-hidden="true"
                                />
                              )}
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Add / Edit Subscriber Modal */}
      <AdminModal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        title={editing ? `Edit ${editing.name}` : "Add New Subscriber"}
        subtitle="Demo subscriber record stored in local state."
      >
        <form onSubmit={handleSaveSubscriber} className="space-y-4">
          <div>
            <label
              htmlFor="sub-form-name"
              className="mb-1 block text-xs font-medium text-zinc-300"
            >
              Name or Church
            </label>
            <input
              id="sub-form-name"
              type="text"
              required
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              placeholder="e.g. Grace City Church"
              className="w-full rounded-xl bg-[#08080b] px-3.5 py-2 text-sm text-white placeholder:text-zinc-500 focus:outline-none"
            />
          </div>
          <div>
            <label
              htmlFor="sub-form-email"
              className="mb-1 block text-xs font-medium text-zinc-300"
            >
              Email Address
            </label>
            <input
              id="sub-form-email"
              type="email"
              required
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              placeholder="pastor@gracecity.org.uk"
              className="w-full rounded-xl bg-[#08080b] px-3.5 py-2 text-sm text-white placeholder:text-zinc-500 focus:outline-none"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="sub-form-church"
                className="mb-1 block text-xs font-medium text-zinc-300"
              >
                Church / Group
              </label>
              <input
                id="sub-form-church"
                type="text"
                value={churchInput}
                onChange={(e) => setChurchInput(e.target.value)}
                placeholder="Optional"
                className="w-full rounded-xl bg-[#08080b] px-3.5 py-2 text-sm text-white placeholder:text-zinc-500 focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="sub-form-city"
                className="mb-1 block text-xs font-medium text-zinc-300"
              >
                City
              </label>
              <input
                id="sub-form-city"
                type="text"
                value={cityInput}
                onChange={(e) => setCityInput(e.target.value)}
                placeholder="London, UK"
                className="w-full rounded-xl bg-[#08080b] px-3.5 py-2 text-sm text-white placeholder:text-zinc-500 focus:outline-none"
              />
            </div>
          </div>
          <div>
            <span className="mb-1.5 block text-xs font-medium text-zinc-300">
              Plan
            </span>
            <CustomSelect
              ariaLabel="Subscriber Plan"
              size="md"
              rounded="xl"
              value={planInput}
              onChange={(val) =>
                setPlanInput(val as SubscriberRecord["plan"])
              }
              options={[
                { value: "Church Pilot", label: "Church Pilot" },
                { value: "Pro Walker", label: "Pro Walker" },
                { value: "Newsletter", label: "Newsletter" },
              ]}
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              className="cursor-pointer rounded-full bg-[#16161c] px-4 py-2 text-xs font-medium text-zinc-300 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="cursor-pointer rounded-full bg-[#0015ff] px-5 py-2 text-xs font-medium text-white hover:bg-[#0004ff]"
            >
              {editing ? "Save Changes" : "Add Subscriber"}
            </button>
          </div>
        </form>
      </AdminModal>

      {/* Bulk CSV Import Modal */}
      <AdminModal
        open={csvOpen}
        onClose={() => setCsvOpen(false)}
        title="Bulk CSV Subscriber Import"
        subtitle="Paste rows (Name, Email, Church, Plan) to preview and add demo subscribers."
      >
        <div className="space-y-4">
          <textarea
            rows={4}
            value={csvText}
            onChange={(e) => setCsvText(e.target.value)}
            className="w-full rounded-xl bg-[#08080b] p-3 font-mono text-xs text-white focus:outline-none"
          />

          <div className="max-h-44 overflow-auto rounded-xl bg-[#08080b]">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#14141a] text-zinc-400">
                <tr>
                  <th className="px-3 py-2">Name</th>
                  <th className="px-3 py-2">Email</th>
                  <th className="px-3 py-2">Plan</th>
                  <th className="px-3 py-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {parsedCsvRows.map((row) => (
                  <tr key={row.key}>
                    <td className="px-3 py-1.5 font-medium text-white">
                      {row.name || "—"}
                    </td>
                    <td className="px-3 py-1.5 text-zinc-300">
                      {row.email || "—"}
                    </td>
                    <td className="px-3 py-1.5 text-zinc-300">{row.plan}</td>
                    <td className="px-3 py-1.5">
                      {row.valid ? (
                        <span className="font-semibold text-emerald-400">
                          Ready
                        </span>
                      ) : row.isDuplicate ? (
                        <span className="font-semibold text-amber-400">
                          Duplicate
                        </span>
                      ) : (
                        <span className="font-semibold text-red-400">
                          Missing
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={() => setCsvOpen(false)}
              className="cursor-pointer rounded-full bg-[#16161c] px-4 py-2 text-xs font-medium text-zinc-300 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleImportCsv}
              disabled={parsedCsvRows.filter((r) => r.valid).length === 0}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#0015ff] px-4 py-2 text-xs font-medium text-white hover:bg-[#0004ff] disabled:opacity-40"
            >
              <FileSpreadsheet className="h-3.5 w-3.5" aria-hidden="true" />
              Import {parsedCsvRows.filter((r) => r.valid).length} Subscribers
            </button>
          </div>
        </div>
      </AdminModal>
    </AdminShell>
  );
}
