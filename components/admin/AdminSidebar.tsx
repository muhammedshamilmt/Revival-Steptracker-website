"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
    Archive,
    BarChart2,
    Bell,
    Box,
    CheckSquare,
    Database,
    GitBranch,
    Hash,
    History,
    Home,
    KeyRound,
    LayoutGrid,
    LifeBuoy,
    ListTodo,
    Mail,
    PanelLeftClose,
    Search,
    Settings,
    Star,
    TrendingUp,
    User,
    Users,
} from "lucide-react";
import { CustomSelect } from "@/components/admin/shared/CustomSelect";

export interface SidebarNavItem {
    id: string;
    label: string;
    todoId: string;
    href?: string;
    icon:
    | "home"
    | "users"
    | "hash"
    | "tasks"
    | "settings"
    | "grid"
    | "chart"
    | "trending"
    | "star"
    | "box"
    | "history"
    | "archive"
    | "database"
    | "key"
    | "todo"
    | "git-branch"
    | "support"
    | "contact"
    | "bell";
}

interface SidebarSection {
    id: string;
    heading: string;
    hasTeamSelector?: boolean;
    items: SidebarNavItem[];
}

const SIDEBAR_SECTIONS: SidebarSection[] = [
    {
        id: "revivalstep",
        heading: "RevivalStep",
        items: [
            {
                id: "overview",
                label: "Overview",
                todoId: "ADM-01",
                href: "/admin",
                icon: "home",
            },
            {
                id: "subscribers",
                label: "Subscribers",
                todoId: "ADM-02",
                href: "/admin/subscribers",
                icon: "users",
            },
        ],
    },
    {
        id: "cycle",
        heading: "Team / Cycle",
        hasTeamSelector: true,
        items: [
            {
                id: "attendance",
                label: "Attendance",
                todoId: "ADM-07",
                href: "/admin/attendance",
                icon: "chart",
            },
            {
                id: "analytics",
                label: "Analytics",
                todoId: "ANL-01",
                href: "/admin/analytics",
                icon: "trending",
            },
            {
                id: "events",
                label: "Events",
                todoId: "EVT-01",
                href: "/admin/events",
                icon: "star",
            },
        ],
    },
    {
        id: "admin",
        heading: "Administration",
        items: [
            {
                id: "users",
                label: "Users",
                todoId: "ADM-06",
                href: "/admin/users",
                icon: "key",
            },
            {
                id: "contact",
                label: "Contact",
                todoId: "CON-01",
                href: "/admin/contact",
                icon: "contact",
            },
            {
                id: "notifications",
                label: "Notifications",
                todoId: "NTF-01",
                href: "/admin/notifications",
                icon: "bell",
            },
            {
                id: "settings",
                label: "Settings",
                todoId: "CAL-07",
                href: "/admin/settings",
                icon: "settings",
            },
        ],
    },
    {
        id: "developer",
        heading: "Developer",
        items: [
            {
                id: "database",
                label: "Database",
                todoId: "DEV-00",
                href: "/admin/database",
                icon: "database",
            },
            {
                id: "connections",
                label: "Connections",
                todoId: "DEV-01",
                href: "/admin/connections",
                icon: "git-branch",
            },
            {
                id: "mcp",
                label: "MCP",
                todoId: "DEV-02",
                href: "/admin/mcp",
                icon: "box",
            },
            {
                id: "support",
                label: "Support",
                todoId: "SUP-01",
                href: "/admin/support",
                icon: "support",
            },
        ],
    },
];

const PILOT_GROUPS = [
    { value: "all", label: "All Groups · Pilot 1" },
    { value: "grace-city", label: "Grace City Church (London)" },
    { value: "new-hope", label: "New Hope Fellowship (Kochi)" },
    { value: "hill-country", label: "Hill Country Chapel (Austin)" },
    { value: "mitte", label: "Mitte Prayer Network (Berlin)" },
];

function NavIcon({
    icon,
    active,
}: {
    icon: SidebarNavItem["icon"];
    active: boolean;
}) {
    const cls = `h-4 w-4 shrink-0 ${active ? "text-white" : "text-zinc-400"}`;
    switch (icon) {
        case "home":
            return <Home className={cls} aria-hidden="true" />;
        case "users":
            return <Users className={cls} aria-hidden="true" />;
        case "hash":
            return <Hash className={cls} aria-hidden="true" />;
        case "tasks":
            return <CheckSquare className={cls} aria-hidden="true" />;
        case "settings":
            return <Settings className={cls} aria-hidden="true" />;
        case "grid":
            return <LayoutGrid className={cls} aria-hidden="true" />;
        case "chart":
            return <BarChart2 className={cls} aria-hidden="true" />;
        case "trending":
            return <TrendingUp className={cls} aria-hidden="true" />;
        case "star":
            return <Star className={cls} aria-hidden="true" />;
        case "box":
            return <Box className={cls} aria-hidden="true" />;
        case "history":
            return <History className={cls} aria-hidden="true" />;
        case "archive":
            return <Archive className={cls} aria-hidden="true" />;
        case "database":
            return <Database className={cls} aria-hidden="true" />;
        case "key":
            return <KeyRound className={cls} aria-hidden="true" />;
        case "todo":
            return <ListTodo className={cls} aria-hidden="true" />;
        case "git-branch":
            return <GitBranch className={cls} aria-hidden="true" />;
        case "support":
            return <LifeBuoy className={cls} aria-hidden="true" />;
        case "contact":
            return <Mail className={cls} aria-hidden="true" />;
        case "bell":
            return <Bell className={cls} aria-hidden="true" />;
    }
}

interface AdminSidebarProps {
    activeNavId: string;
    selectedGroupId: string;
    onSelectGroup: (groupId: string) => void;
    onCloseSidebar: () => void;
    onNavigate?: () => void;
}

export function AdminSidebar({
    activeNavId,
    selectedGroupId,
    onSelectGroup,
    onCloseSidebar,
    onNavigate,
}: AdminSidebarProps) {
    const [query, setQuery] = useState("");
    const adminEmail = "daniel@revivalsteps.com";
    const searchInputRef = useRef<HTMLInputElement>(null);

    // Focus sidebar search with `/` shortcut when not typing in another field
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
            const target = e.target as HTMLElement | null;
            const tag = target?.tagName;
            if (
                tag === "INPUT" ||
                tag === "TEXTAREA" ||
                tag === "SELECT" ||
                target?.isContentEditable
            ) {
                return;
            }
            e.preventDefault();
            searchInputRef.current?.focus();
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, []);

    const filteredSections = useMemo(() => {
        const q = query.trim().toLowerCase();
        if (!q) return SIDEBAR_SECTIONS;
        return SIDEBAR_SECTIONS.map((sec) => {
            const headingMatches = sec.heading.toLowerCase().includes(q);
            return {
                ...sec,
                items: sec.items.filter(
                    (item) =>
                        headingMatches ||
                        item.label.toLowerCase().includes(q) ||
                        item.todoId.toLowerCase().includes(q),
                ),
            };
        }).filter((sec) => sec.items.length > 0);
    }, [query]);

    return (
        <aside
            aria-label="Admin sidebar navigation"
            className="flex h-full w-[264px] flex-col bg-[#07070a] px-2.5 py-2.5 text-zinc-200"
        >
            {/* Top Identity Chrome Bar (Cloned from Samajam-Dashboard in dark theme) */}
            <div className="mb-2.5 flex items-center justify-between gap-1.5 px-1 pt-0.5">
                <div className="flex min-w-0 items-center gap-1.5">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#1e1e26] text-white shadow-xs">
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            className="h-4 w-4"
                            aria-hidden="true"
                        >
                            <path
                                d="M12 3l7.5 4.3v9.4L12 21l-7.5-4.3V7.3L12 3z"
                                fill="currentColor"
                                fillOpacity="0.2"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinejoin="round"
                            />
                            <path
                                d="M12 12l7.5-4.3M12 12v9M12 12L4.5 7.7"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                            />
                        </svg>
                    </span>
                    <span className="text-sm font-light text-zinc-600">/</span>
                    <div
                        title={adminEmail}
                        className="flex min-w-0 items-center gap-1.5 rounded-full bg-[#101013] px-2.5 py-1 text-xs font-medium text-zinc-200 "
                    >
                        <User
                            className="h-3.5 w-3.5 shrink-0 text-zinc-400"
                            aria-hidden="true"
                        />
                        <span className="truncate">{adminEmail}</span>
                    </div>
                </div>

                <button
                    type="button"
                    onClick={onCloseSidebar}
                    aria-label="Collapse sidebar"
                    title="Collapse sidebar (⌘B)"
                    className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg text-zinc-400 transition hover:bg-white/[0.06] hover:text-white"
                >
                    <PanelLeftClose className="h-4 w-4" aria-hidden="true" />
                </button>
            </div>

            {/* Inner Navigation Card */}
            <div className="flex min-h-0 flex-1 flex-col rounded-[18px] bg-[#0e0e12] p-2.5 ">
                {/* Search Input with `/` shortcut pill */}
                <div className="relative mb-3">
                    <Search
                        className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500"
                        aria-hidden="true"
                    />
                    <input
                        ref={searchInputRef}
                        type="search"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search..."
                        aria-label="Search sidebar menu"
                        className="w-full rounded-xl bg-[#16161c] py-1.5 pr-8 pl-8 text-[13px] text-white placeholder:text-zinc-500 focus:bg-[#1a1a22] focus:outline-none"
                    />
                    <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-1/2 right-2 -translate-y-1/2 rounded-md bg-[#0a0a0d] px-1.5 py-0.5 font-mono text-[10px] font-medium text-zinc-400 "
                    >
                        /
                    </span>
                </div>

                {/* Scrollable Sections */}
                <nav
                    aria-label="Sidebar sections"
                    className="min-h-0 flex-1 space-y-4 overflow-y-auto pr-0.5"
                >
                    {filteredSections.length === 0 && (
                        <p className="rounded-xl bg-[#141419] px-3 py-6 text-center text-[12px] text-zinc-400 ">
                            No menu items match &ldquo;{query.trim()}&rdquo;.
                        </p>
                    )}

                    {filteredSections.map((sec) => (
                        <div key={sec.id} className="space-y-1">
                            <p className="px-2 pb-0.5 text-[11px] font-medium text-zinc-500">
                                {sec.heading}
                            </p>

                            {/* Branch-style Elevated Selector using CustomSelect */}
                            {sec.hasTeamSelector && (
                                <CustomSelect
                                    ariaLabel="Filter or highlight pilot group"
                                    size="sm"
                                    rounded="xl"
                                    iconVariant="chevrons"
                                    leftIcon={
                                        <GitBranch
                                            className="h-3.5 w-3.5 text-zinc-400"
                                            aria-hidden="true"
                                        />
                                    }
                                    value={selectedGroupId}
                                    onChange={onSelectGroup}
                                    className="mb-1.5"
                                    options={PILOT_GROUPS}
                                />
                            )}

                            <ul className="space-y-0.5">
                                {sec.items.map((item) => {
                                    const isActive = item.id === activeNavId;
                                    const sharedClasses = `flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-[13px] transition ${isActive
                                        ? "bg-[#1e1e26] font-semibold text-white"
                                        : "font-medium text-zinc-400 hover:bg-white/[0.06] hover:text-white"
                                        }`;

                                    return (
                                        <li key={item.id}>
                                            <Link
                                                href={item.href ?? "/admin"}
                                                onClick={onNavigate}
                                                aria-current={isActive ? "page" : undefined}
                                                className={sharedClasses}
                                            >
                                                <NavIcon icon={item.icon} active={isActive} />
                                                <span className="truncate">{item.label}</span>
                                            </Link>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    ))}
                </nav>

                {/* Bottom Highlight Action Card */}
                <div className="mt-3 pt-2">
                    <Link
                        href="/"
                        className="flex w-full items-center gap-2.5 rounded-xl bg-[#16161c] px-3 py-2.5 text-left text-[13px] font-medium text-zinc-200 transition hover:bg-[#1e1e26] hover:text-white"
                    >
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#1a1a24] text-blue-400">
                            <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                        </span>
                        <span className="truncate">View Public Site</span>
                    </Link>
                </div>
            </div>
        </aside>
    );
}
