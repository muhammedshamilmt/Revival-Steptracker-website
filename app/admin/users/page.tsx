"use client";

import React, { useMemo, useState } from "react";
import {
  Check,
  CheckCircle2,
  Copy,
  Download,
  KeyRound,
  Lock,
  Pencil,
  Plus,
  Search,
  ShieldAlert,
  ShieldCheck,
  UserCheck,
  UserPlus,
  Users,
  UserX,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { AdminModal } from "@/components/admin/shared/AdminModal";
import { CustomSelect } from "@/components/admin/shared/CustomSelect";
import { RoundCheckbox } from "@/components/admin/shared/RoundCheckbox";

type UserRole =
  | "Pro Walker"
  | "Pilot Walker"
  | "Church Member"
  | "Group Host";

type UserStatus = "Active" | "Invited" | "Suspended";

type RoleTab =
  | "all"
  | "Pro Walker"
  | "Pilot Walker"
  | "Church Member"
  | "Group Host"
  | "suspended";

interface AdminUserRecord {
  id: string;
  name: string;
  email: string;
  avatarGradient: string;
  role: UserRole;
  churchGroup: string;
  city: string;
  twoFactor: boolean;
  status: UserStatus;
  walksCompleted: number;
  lastActive: string;
  joinedAt: string;
}

const INITIAL_USERS: AdminUserRecord[] = [
  {
    id: "usr-1",
    name: "Daniel Mathews",
    email: "daniel@revivalsteps.com",
    avatarGradient: "from-indigo-400 via-blue-500 to-sky-400",
    role: "Group Host",
    churchGroup: "All Groups · Pilot 1",
    city: "London, UK",
    twoFactor: true,
    status: "Active",
    walksCompleted: 48,
    lastActive: "Online now",
    joinedAt: "Jan 12, 2026",
  },
  {
    id: "usr-2",
    name: "Sarah Thomas",
    email: "sarah@revivalsteps.com",
    avatarGradient: "from-rose-400 via-fuchsia-500 to-indigo-500",
    role: "Pro Walker",
    churchGroup: "New Hope Fellowship",
    city: "Kochi, IN",
    twoFactor: true,
    status: "Active",
    walksCompleted: 34,
    lastActive: "8 min ago",
    joinedAt: "Feb 04, 2026",
  },
  {
    id: "usr-3",
    name: "Hannah George",
    email: "hannah.g@gracecity.org.uk",
    avatarGradient: "from-amber-400 via-orange-400 to-rose-400",
    role: "Pilot Walker",
    churchGroup: "Grace City Church",
    city: "London, UK",
    twoFactor: true,
    status: "Active",
    walksCompleted: 29,
    lastActive: "19 min ago",
    joinedAt: "Feb 18, 2026",
  },
  {
    id: "usr-4",
    name: "Marcus Reed",
    email: "marcus@hillcountryaustin.org",
    avatarGradient: "from-emerald-400 via-teal-500 to-sky-500",
    role: "Pro Walker",
    churchGroup: "Hill Country Chapel",
    city: "Austin, US",
    twoFactor: true,
    status: "Active",
    walksCompleted: 22,
    lastActive: "1 hr ago",
    joinedAt: "Mar 03, 2026",
  },
  {
    id: "usr-5",
    name: "Hannah Brooks",
    email: "hannah@revivalsteps.com",
    avatarGradient: "from-violet-400 via-purple-500 to-indigo-500",
    role: "Church Member",
    churchGroup: "All Groups · Pilot 1",
    city: "Manchester, UK",
    twoFactor: false,
    status: "Active",
    walksCompleted: 14,
    lastActive: "22 min ago",
    joinedAt: "Mar 19, 2026",
  },
  {
    id: "usr-6",
    name: "Lukas Weber",
    email: "lukas@mitteprayer.de",
    avatarGradient: "from-sky-400 via-indigo-400 to-violet-500",
    role: "Pilot Walker",
    churchGroup: "Mitte Prayer Network",
    city: "Berlin, DE",
    twoFactor: true,
    status: "Active",
    walksCompleted: 19,
    lastActive: "3 hrs ago",
    joinedAt: "Apr 07, 2026",
  },
  {
    id: "usr-7",
    name: "Priya Menon",
    email: "priya.menon@newhopekochi.in",
    avatarGradient: "from-pink-400 via-rose-400 to-amber-300",
    role: "Church Member",
    churchGroup: "New Hope Fellowship",
    city: "Kochi, IN",
    twoFactor: false,
    status: "Invited",
    walksCompleted: 0,
    lastActive: "Invite sent 2d ago",
    joinedAt: "Dec 21, 2026",
  },
  {
    id: "usr-8",
    name: "Caleb Foster",
    email: "caleb@gracecity.org.uk",
    avatarGradient: "from-zinc-400 via-slate-500 to-zinc-600",
    role: "Church Member",
    churchGroup: "Grace City Church",
    city: "London, UK",
    twoFactor: false,
    status: "Suspended",
    walksCompleted: 6,
    lastActive: "Nov 14, 2026",
    joinedAt: "May 11, 2026",
  },
];

const ROLE_TABS: { id: RoleTab; label: string }[] = [
  { id: "all", label: "All Users" },
  { id: "Pro Walker", label: "Pro Walker" },
  { id: "Pilot Walker", label: "Pilot Walker" },
  { id: "Church Member", label: "Church Member" },
  { id: "Group Host", label: "Group Host" },
  { id: "suspended", label: "Suspended" },
];

const CHURCH_OPTIONS = [
  { value: "all", label: "All Church Groups" },
  { value: "All Groups · Pilot 1", label: "All Groups · Pilot 1" },
  { value: "Grace City Church", label: "Grace City Church (London)" },
  { value: "New Hope Fellowship", label: "New Hope Fellowship (Kochi)" },
  { value: "Hill Country Chapel", label: "Hill Country Chapel (Austin)" },
  { value: "Mitte Prayer Network", label: "Mitte Prayer Network (Berlin)" },
];

const ROLE_OPTIONS: { value: UserRole; label: string }[] = [
  { value: "Pro Walker", label: "Pro Walker" },
  { value: "Pilot Walker", label: "Pilot Walker" },
  { value: "Church Member", label: "Church Member" },
  { value: "Group Host", label: "Group Host" },
];

const STATUS_OPTIONS: { value: string; label: string }[] = [
  { value: "all", label: "All Statuses" },
  { value: "Active", label: "Active" },
  { value: "Invited", label: "Invited" },
  { value: "Suspended", label: "Suspended" },
];

const STATUS_DOT: Record<UserStatus, string> = {
  Active: "bg-emerald-400",
  Invited: "bg-amber-400",
  Suspended: "bg-rose-400",
};

function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");
}

export default function AdminUsersPage() {
  const [users, setUsers] = useState<AdminUserRecord[]>(INITIAL_USERS);
  const [activeTab, setActiveTab] = useState<RoleTab>("all");
  const [search, setSearch] = useState("");
  const [churchFilter, setChurchFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [copiedPath, setCopiedPath] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Add / Edit User Modal
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<AdminUserRecord | null>(null);
  const [nameInput, setNameInput] = useState("");
  const [emailInput, setEmailInput] = useState("");
  const [roleInput, setRoleInput] = useState<UserRole>("Pro Walker");
  const [churchInput, setChurchInput] = useState("Grace City Church");
  const [cityInput, setCityInput] = useState("London, UK");
  const [statusInput, setStatusInput] = useState<UserStatus>("Active");
  const [twoFactorInput, setTwoFactorInput] = useState(true);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  const filteredUsers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return users.filter((u) => {
      if (activeTab === "suspended") {
        if (u.status !== "Suspended") return false;
      } else {
        if (activeTab !== "all" && u.role !== activeTab) return false;
      }
      if (churchFilter !== "all" && u.churchGroup !== churchFilter) {
        return false;
      }
      if (statusFilter !== "all" && u.status !== statusFilter) {
        return false;
      }
      if (q) {
        const hay =
          `${u.name} ${u.email} ${u.role} ${u.churchGroup} ${u.city}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [users, activeTab, churchFilter, statusFilter, search]);

  const tabCounts = useMemo(
    () => ({
      all: users.length,
      "Pro Walker": users.filter((u) => u.role === "Pro Walker").length,
      "Pilot Walker": users.filter((u) => u.role === "Pilot Walker").length,
      "Church Member": users.filter((u) => u.role === "Church Member").length,
      "Group Host": users.filter((u) => u.role === "Group Host").length,
      suspended: users.filter((u) => u.status === "Suspended").length,
    }),
    [users]
  );

  const stats = useMemo(() => {
    const activeCount = users.filter((u) => u.status === "Active").length;
    const twoFaCount = users.filter((u) => u.twoFactor).length;
    const invitedCount = users.filter((u) => u.status === "Invited").length;
    const twoFaPct =
      users.length > 0 ? Math.round((twoFaCount / users.length) * 100) : 0;
    return {
      total: users.length,
      activeCount,
      twoFaCount,
      twoFaPct,
      invitedCount,
    };
  }, [users]);

  const allSelected =
    filteredUsers.length > 0 &&
    filteredUsers.every((u) => selectedIds.includes(u.id));

  const toggleSelectAll = () => {
    if (allSelected) {
      const visibleSet = new Set(filteredUsers.map((u) => u.id));
      setSelectedIds((prev) => prev.filter((id) => !visibleSet.has(id)));
    } else {
      setSelectedIds((prev) =>
        Array.from(new Set([...prev, ...filteredUsers.map((u) => u.id)]))
      );
    }
  };

  const toggleRow = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleBulkStatus = (nextStatus: UserStatus) => {
    if (selectedIds.length === 0) return;
    const count = selectedIds.length;
    setUsers((prev) =>
      prev.map((u) =>
        selectedIds.includes(u.id) ? { ...u, status: nextStatus } : u
      )
    );
    setSelectedIds([]);
    showToast(`${count} user(s) marked ${nextStatus}`);
  };

  const handleToggleUserStatus = (u: AdminUserRecord) => {
    const nextStatus: UserStatus =
      u.status === "Suspended" ? "Active" : "Suspended";
    setUsers((prev) =>
      prev.map((row) =>
        row.id === u.id ? { ...row, status: nextStatus } : row
      )
    );
    showToast(`${u.name} marked ${nextStatus}`);
  };

  const openInviteModal = () => {
    setEditing(null);
    setNameInput("");
    setEmailInput("");
    setRoleInput("Pro Walker");
    setChurchInput("Grace City Church");
    setCityInput("London, UK");
    setStatusInput("Invited");
    setTwoFactorInput(true);
    setModalOpen(true);
  };

  const openEditModal = (u: AdminUserRecord) => {
    setEditing(u);
    setNameInput(u.name);
    setEmailInput(u.email);
    setRoleInput(u.role);
    setChurchInput(u.churchGroup);
    setCityInput(u.city);
    setStatusInput(u.status);
    setTwoFactorInput(u.twoFactor);
    setModalOpen(true);
  };

  const handleSaveUser = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = nameInput.trim();
    const trimmedEmail = emailInput.trim().toLowerCase();
    if (!trimmedName || !trimmedEmail.includes("@")) {
      showToast("Please enter a valid name and email address");
      return;
    }

    if (editing) {
      setUsers((prev) =>
        prev.map((u) =>
          u.id === editing.id
            ? {
                ...u,
                name: trimmedName,
                email: trimmedEmail,
                role: roleInput,
                churchGroup: churchInput,
                city: cityInput.trim() || "London, UK",
                status: statusInput,
                twoFactor: twoFactorInput,
              }
            : u
        )
      );
      showToast(`Updated ${trimmedName}`);
    } else {
      const created: AdminUserRecord = {
        id: `usr-${Date.now()}`,
        name: trimmedName,
        email: trimmedEmail,
        avatarGradient: "from-indigo-400 via-sky-400 to-emerald-400",
        role: roleInput,
        churchGroup: churchInput,
        city: cityInput.trim() || "London, UK",
        twoFactor: twoFactorInput,
        status: statusInput,
        walksCompleted: 0,
        lastActive: statusInput === "Invited" ? "Invite sent just now" : "Online now",
        joinedAt: "Dec 23, 2026",
      };
      setUsers((prev) => [created, ...prev]);
      showToast(`Invited ${trimmedName} (${roleInput})`);
    }
    setModalOpen(false);
  };

  const handleExportCsv = () => {
    const header = "Name,Email,Tier,Church Group,City,2FA,Status,Walks";
    const rows = filteredUsers.map(
      (u) =>
        `"${u.name}","${u.email}","${u.role}","${u.churchGroup}","${u.city}","${u.twoFactor ? "Enabled" : "Disabled"}","${u.status}",${u.walksCompleted}`
    );
    const blob = new Blob([[header, ...rows].join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "revivalstep-users.csv";
    a.click();
    URL.revokeObjectURL(url);
    showToast(`Exported ${filteredUsers.length} user(s) to CSV`);
  };

  const handleCopyPath = async () => {
    try {
      await navigator.clipboard.writeText("/admin/users");
      setCopiedPath(true);
      setTimeout(() => setCopiedPath(false), 1600);
      showToast("Copied route /admin/users");
    } catch {
      showToast("Route: /admin/users");
    }
  };

  return (
    <AdminShell
      title="Users"
      subtitle="Manage RevivalStep app users, prayer walkers, church groups, and account status"
      titleActions={
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#121217] px-3.5 py-2 text-xs font-medium text-zinc-200 transition hover:bg-[#1e1e26] hover:text-white"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Export CSV
          </button>
          <button
            type="button"
            onClick={openInviteModal}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#1e1e26] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#2a2a36]"
          >
            <UserPlus className="h-3.5 w-3.5" aria-hidden="true" />
            Add User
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

      {/* Top KPI Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-[20px] bg-[#08080b] p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-zinc-400">
              Total Users
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#14141a] text-zinc-300">
              <Users className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
          <p className="mt-3 text-2xl font-semibold tracking-tight text-white tabular-nums">
            {stats.total}
          </p>
          <p className="mt-1 text-[11px] text-zinc-500">
            Across 4 Pilot 1 church networks
          </p>
        </div>

        <div className="rounded-[20px] bg-[#08080b] p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-zinc-400">
              Active Users
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#14141a] text-emerald-400">
              <UserCheck className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
          <p className="mt-3 text-2xl font-semibold tracking-tight text-white tabular-nums">
            {stats.activeCount}
          </p>
          <p className="mt-1 text-[11px] text-zinc-500">
            Verified app accounts
          </p>
        </div>

        <div className="rounded-[20px] bg-[#08080b] p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-zinc-400">
              2FA Coverage
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#14141a] text-indigo-400">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
          <p className="mt-3 text-2xl font-semibold tracking-tight text-white tabular-nums">
            {stats.twoFaPct}%
          </p>
          <p className="mt-1 text-[11px] text-zinc-500">
            {stats.twoFaCount} of {stats.total} accounts secured
          </p>
        </div>

        <div className="rounded-[20px] bg-[#08080b] p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-zinc-400">
              Pending Invites
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#14141a] text-amber-400">
              <KeyRound className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
          <p className="mt-3 text-2xl font-semibold tracking-tight text-white tabular-nums">
            {stats.invitedCount}
          </p>
          <p className="mt-1 text-[11px] text-zinc-500">
            Awaiting first sign-in
          </p>
        </div>
      </div>

      {/* Main Users Table Card */}
      <div className="mt-5 overflow-hidden rounded-[24px] bg-[#08080b] p-4 sm:p-5">
        {/* Search & Dropdown Filters */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
          <div className="relative min-w-[240px] flex-1 sm:max-w-xs">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500"
              aria-hidden="true"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search users, tiers, churches..."
              className="w-full rounded-xl bg-[#121217] py-2 pl-9 pr-3 text-xs text-white placeholder:text-zinc-500 focus:bg-[#16161d] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <CustomSelect
              ariaLabel="Filter by user tier"
              size="sm"
              rounded="xl"
              value={activeTab}
              onChange={(val) => setActiveTab(val as RoleTab)}
              className="w-44"
              options={ROLE_TABS.map((tab) => ({
                value: tab.id,
                label: `${tab.label} (${tabCounts[tab.id]})`,
              }))}
            />

            <CustomSelect
              ariaLabel="Filter by church group"
              size="sm"
              rounded="xl"
              value={churchFilter}
              onChange={setChurchFilter}
              className="w-48"
              options={CHURCH_OPTIONS}
            />

            <CustomSelect
              ariaLabel="Filter by status"
              size="sm"
              rounded="xl"
              value={statusFilter}
              onChange={setStatusFilter}
              className="w-36"
              options={STATUS_OPTIONS}
            />
          </div>
        </div>

        {/* Bulk Action Bar */}
        {selectedIds.length > 0 && (
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#121218] px-4 py-2.5">
            <span className="text-xs font-medium text-zinc-200 tabular-nums">
              {selectedIds.length} user(s) selected
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => handleBulkStatus("Active")}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#1e1e26] px-3 py-1.5 text-xs font-medium text-emerald-300 transition hover:bg-[#2a2a36]"
              >
                <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Set Active
              </button>
              <button
                type="button"
                onClick={() => handleBulkStatus("Suspended")}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#1e1e26] px-3 py-1.5 text-xs font-medium text-rose-300 transition hover:bg-[#2a2a36]"
              >
                <UserX className="h-3.5 w-3.5" aria-hidden="true" />
                Suspend
              </button>
              <button
                type="button"
                onClick={() => setSelectedIds([])}
                className="rounded-xl bg-[#16161d] px-3 py-1.5 text-xs font-medium text-zinc-400 transition hover:bg-[#1e1e26] hover:text-white"
              >
                Clear
              </button>
            </div>
          </div>
        )}

        {/* Users Table */}
        <div className="overflow-x-auto rounded-2xl bg-[#0c0c10]">
          <table className="w-full min-w-[820px] border-collapse text-left">
            <thead>
              <tr className="bg-[#111116] text-[11px] font-semibold tracking-wide text-zinc-400">
                <th className="w-10 px-4 py-3">
                  <RoundCheckbox
                    checked={allSelected}
                    onChange={toggleSelectAll}
                    ariaLabel="Select all visible users"
                  />
                </th>
                <th className="px-4 py-3">User</th>
                <th className="px-4 py-3">Tier</th>
                <th className="px-4 py-3">Church Group</th>
                <th className="px-4 py-3">2FA</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Walks</th>
                <th className="px-4 py-3">Last Active</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="text-xs">
              {filteredUsers.length === 0 ? (
                <tr>
                  <td
                    colSpan={9}
                    className="px-4 py-14 text-center text-xs text-zinc-500"
                  >
                    No users match your current search or filter criteria.
                  </td>
                </tr>
              ) : (
                filteredUsers.map((u) => {
                  const isSelected = selectedIds.includes(u.id);
                  return (
                    <tr
                      key={u.id}
                      className={`transition ${
                        isSelected
                          ? "bg-[#181822]"
                          : "hover:bg-[#121218]"
                      }`}
                    >
                      <td className="px-4 py-3.5">
                        <RoundCheckbox
                          checked={isSelected}
                          onChange={() => toggleRow(u.id)}
                          ariaLabel={`Select ${u.name}`}
                        />
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-3">
                          <span
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${u.avatarGradient} text-[11px] font-semibold text-white`}
                          >
                            {getInitials(u.name)}
                          </span>
                          <div className="min-w-0">
                            <p className="truncate font-semibold text-white">
                              {u.name}
                            </p>
                            <p className="truncate text-[11px] text-zinc-500">
                              {u.email}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="inline-flex items-center rounded-lg bg-[#16161e] px-2.5 py-1 text-[11px] font-medium text-zinc-200">
                          {u.role}
                        </span>
                      </td>
                      <td className="px-4 py-3.5">
                        <p className="font-medium text-zinc-200">
                          {u.churchGroup}
                        </p>
                        <p className="text-[11px] text-zinc-500">{u.city}</p>
                      </td>
                      <td className="px-4 py-3.5">
                        {u.twoFactor ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-400">
                            <ShieldCheck
                              className="h-3 w-3"
                              aria-hidden="true"
                            />
                            Enabled
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#181820] px-2.5 py-0.5 text-[11px] font-medium text-zinc-400">
                            <ShieldAlert
                              className="h-3 w-3"
                              aria-hidden="true"
                            />
                            Off
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="inline-flex items-center gap-1.5 text-zinc-200">
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${STATUS_DOT[u.status]}`}
                          />
                          {u.status}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-right font-medium text-zinc-200 tabular-nums">
                        {u.walksCompleted}
                      </td>
                      <td className="px-4 py-3.5 text-zinc-400">
                        <p>{u.lastActive}</p>
                        <p className="text-[10px] text-zinc-600">
                          Joined {u.joinedAt}
                        </p>
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => openEditModal(u)}
                            title={`Edit ${u.name}`}
                            aria-label={`Edit ${u.name}`}
                            className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#14141a] text-zinc-400 transition hover:bg-[#1e1e26] hover:text-white"
                          >
                            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleToggleUserStatus(u)}
                            title={
                              u.status === "Suspended"
                                ? "Restore access"
                                : "Suspend user"
                            }
                            aria-label={
                              u.status === "Suspended"
                                ? `Restore ${u.name}`
                                : `Suspend ${u.name}`
                            }
                            className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#14141a] text-zinc-400 transition hover:bg-[#1e1e26] hover:text-white"
                          >
                            {u.status === "Suspended" ? (
                              <UserCheck
                                className="h-3.5 w-3.5 text-emerald-400"
                                aria-hidden="true"
                              />
                            ) : (
                              <UserX
                                className="h-3.5 w-3.5 text-rose-400"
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

        {/* Footer Status Strip */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[11px] text-zinc-500">
          <span>
            Showing {filteredUsers.length} of {users.length} users
          </span>
          <button
            type="button"
            onClick={handleCopyPath}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#121217] px-2.5 py-1 text-[11px] font-medium text-zinc-400 transition hover:bg-[#1e1e26] hover:text-white"
          >
            <Lock className="h-3 w-3" aria-hidden="true" />
            <span>/admin/users</span>
            {copiedPath ? (
              <Check className="h-3 w-3 text-emerald-400" aria-hidden="true" />
            ) : (
              <Copy className="h-3 w-3" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Add / Edit User Modal */}
      <AdminModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? `Edit ${editing.name}` : "Add RevivalStep User"}
        subtitle="Configure user tier, church group assignment, and account security."
      >
        <form onSubmit={handleSaveUser} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="user-name"
                className="block text-xs font-medium text-zinc-300"
              >
                Full Name
              </label>
              <input
                id="user-name"
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="e.g. Hannah George"
                className="mt-1.5 w-full rounded-xl bg-[#121217] px-3.5 py-2.5 text-xs text-white placeholder:text-zinc-500 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="user-email"
                className="block text-xs font-medium text-zinc-300"
              >
                Email Address
              </label>
              <input
                id="user-email"
                type="email"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="leader@church.org"
                className="mt-1.5 w-full rounded-xl bg-[#121217] px-3.5 py-2.5 text-xs text-white placeholder:text-zinc-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <span className="block text-xs font-medium text-zinc-300">
                User Tier
              </span>
              <CustomSelect
                ariaLabel="Select role"
                value={roleInput}
                onChange={(val) => setRoleInput(val as UserRole)}
                className="mt-1.5"
                options={ROLE_OPTIONS}
              />
            </div>

            <div>
              <span className="block text-xs font-medium text-zinc-300">
                Church Group
              </span>
              <CustomSelect
                ariaLabel="Select church group"
                value={churchInput}
                onChange={setChurchInput}
                className="mt-1.5"
                options={CHURCH_OPTIONS.filter((o) => o.value !== "all")}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="user-city"
                className="block text-xs font-medium text-zinc-300"
              >
                City / Region
              </label>
              <input
                id="user-city"
                type="text"
                value={cityInput}
                onChange={(e) => setCityInput(e.target.value)}
                placeholder="e.g. London, UK"
                className="mt-1.5 w-full rounded-xl bg-[#121217] px-3.5 py-2.5 text-xs text-white placeholder:text-zinc-500 focus:outline-none"
              />
            </div>

            <div>
              <span className="block text-xs font-medium text-zinc-300">
                Account Status
              </span>
              <CustomSelect
                ariaLabel="Select status"
                value={statusInput}
                onChange={(val) => setStatusInput(val as UserStatus)}
                className="mt-1.5"
                options={[
                  { value: "Active", label: "Active" },
                  { value: "Invited", label: "Invited" },
                  { value: "Suspended", label: "Suspended" },
                ]}
              />
            </div>
          </div>

          <div className="flex items-center justify-between rounded-xl bg-[#121217] px-4 py-3">
            <div>
              <p className="text-xs font-semibold text-white">
                Require Two-Factor Auth (2FA)
              </p>
              <p className="text-[11px] text-zinc-500">
                Enforce authenticator verification on console sign-in.
              </p>
            </div>
            <RoundCheckbox
              checked={twoFactorInput}
              onChange={() => setTwoFactorInput((prev) => !prev)}
              ariaLabel="Require Two-Factor Authentication"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="rounded-xl bg-[#141419] px-4 py-2 text-xs font-medium text-zinc-400 transition hover:bg-[#1e1e26] hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#1e1e26] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#2a2a36]"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              {editing ? "Save Changes" : "Add User"}
            </button>
          </div>
        </form>
      </AdminModal>
    </AdminShell>
  );
}
