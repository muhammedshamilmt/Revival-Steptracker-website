"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import {
 ArrowUpRight,
 BadgeCheck,
 Bell,
 CheckCircle2,
 CreditCard,
 Info,
 LogOut,
 PanelLeft,
 Plus,
 SlidersHorizontal,
 Users,
 Zap,
} from "lucide-react";
import { AdminSidebar } from "@/components/admin/AdminSidebar";

const TOP_NAV_ITEMS = [
 { id: "overview", label: "Overview", href: "/admin" },
 { id: "subscribers", label: "Subscribers", href: "/admin/subscribers" },
 { id: "attendance", label: "Attendance", href: "/admin/attendance" },
 { id: "analytics", label: "Analytics", href: "/admin/analytics" },
 { id: "events", label: "Events", href: "/admin/events" },
 { id: "users", label: "Users", href: "/admin/users" },
 { id: "notifications", label: "Notifications", href: "/admin/notifications" },
 { id: "support", label: "Support", href: "/admin/support" },
 { id: "contact", label: "Contact", href: "/admin/contact" },
 { id: "settings", label: "Settings", href: "/admin/settings" },
 { id: "database", label: "Database", href: "/admin/database" },
 { id: "connections", label: "Connections", href: "/admin/connections" },
 { id: "mcp", label: "MCP", href: "/admin/mcp" },
];

const DEMO_NOTIFICATIONS = [
 {
 id: "n1",
 title: "East London Dawn Walk reached 142/180 walkers",
 time: "8 min ago",
 },
 {
 id: "n2",
 title: "New high-priority privacy question (#SUP-412)",
 time: "14 min ago",
 },
 {
 id: "n3",
 title: "Daily Postgres backup verified (231.9 MB)",
 time: "3 hrs ago",
 },
];

function getActiveNavId(pathname: string): string {
 if (pathname === "/admin") return "overview";
 const match = TOP_NAV_ITEMS.find(
 (item) => item.href !== "/admin" && pathname.startsWith(item.href),
 );
 return match?.id ?? "overview";
}

interface AdminShellProps {
 title: string;
 subtitle: string;
 actions?: ReactNode;
 titleActions?: ReactNode;
 children: ReactNode;
}

export function AdminShell({
 title,
 subtitle,
 actions,
 titleActions,
 children,
}: AdminShellProps) {
 const pathname = usePathname();
 const activeNavId = getActiveNavId(pathname);
 const [desktopSidebarOpen, setDesktopSidebarOpen] = useState(true);
 const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
 const [notifOpen, setNotifOpen] = useState(false);
 const [profileOpen, setProfileOpen] = useState(false);
 const [selectedGroupId, setSelectedGroupId] = useState("all");
 const [toast, setToast] = useState<string | null>(null);

 const triggerToast = (msg: string) => {
 setToast(msg);
 window.setTimeout(() => {
 setToast((prev) => (prev === msg ? null : prev));
 }, 2800);
 };

 useEffect(() => {
 const handleShortcut = (e: KeyboardEvent) => {
 if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "b") {
 e.preventDefault();
 setDesktopSidebarOpen((prev) => !prev);
 } else if (e.key === "Escape" && mobileSidebarOpen) {
 setMobileSidebarOpen(false);
 }
 };
 window.addEventListener("keydown", handleShortcut);
 return () => window.removeEventListener("keydown", handleShortcut);
 }, [mobileSidebarOpen]);

 const handleSelectGroup = (groupId: string) => {
 setSelectedGroupId(groupId);
 triggerToast(
 groupId === "all"
 ? "Showing all pilot church groups"
 : `Filtered view to ${groupId.replace("-", " ")}`,
 );
 };

 return (
 <div
 className={`min-h-screen w-full text-foreground lg:h-screen lg:overflow-hidden ${
 desktopSidebarOpen ? "bg-[#07070a]" : "bg-black"
 }`}
 >
 <div className="flex min-h-screen w-full lg:h-full">
 {/* Desktop Full-Height Flush Sidebar */}
 {desktopSidebarOpen && (
 <div className="hidden h-full shrink-0 lg:block">
 <AdminSidebar
 activeNavId={activeNavId}
 selectedGroupId={selectedGroupId}
 onSelectGroup={handleSelectGroup}
 onCloseSidebar={() => setDesktopSidebarOpen(false)}
 />
 </div>
 )}

 {/* Mobile Slide-Over Sidebar Drawer */}
 {mobileSidebarOpen && (
 <div className="fixed inset-0 z-50 flex lg:hidden">
 <button
 type="button"
 aria-label="Close sidebar overlay"
 onClick={() => setMobileSidebarOpen(false)}
 className="fixed inset-0 bg-black/75 backdrop-blur-xs"
 />
 <div className="relative z-10 h-full shadow-2xl">
 <AdminSidebar
 activeNavId={activeNavId}
 selectedGroupId={selectedGroupId}
 onSelectGroup={handleSelectGroup}
 onCloseSidebar={() => setMobileSidebarOpen(false)}
 onNavigate={() => setMobileSidebarOpen(false)}
 />
 </div>
 </div>
 )}

 {/* Right Independent Scroll Viewport (Cloned rounded-l-[28px] shell) */}
 <div
 className={`min-w-0 flex-1 bg-black lg:h-full lg:overflow-y-auto lg:overscroll-contain ${
 desktopSidebarOpen
 ? "lg:rounded-l-[28px] lg:"
 : ""
 }`}
 >
 {/* RevivalStep Atmospheric Blue Gradient Header */}
 <div className="relative min-h-full">
 <div
 aria-hidden="true"
 className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(46%_85%_at_12%_0%,rgba(0,21,255,0.28),transparent_72%),radial-gradient(46%_85%_at_88%_0%,rgba(0,4,255,0.26),transparent_72%)]"
 />

 <div className="relative z-10 px-4 pt-5 pb-12 sm:px-6 lg:px-8">
 {/* Top Navigation Bar */}
 <header className="relative z-20 flex flex-wrap items-center justify-between gap-4">
 {/* Left: Mobile Toggle / Desktop Re-open Sidebar + Brand (Navbar mode) */}
 <div className="flex items-center gap-2.5">
 <button
 type="button"
 onClick={() => setMobileSidebarOpen(true)}
 aria-expanded={mobileSidebarOpen}
 aria-label="Open sidebar menu"
 className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl bg-white/10 text-white backdrop-blur-md transition hover:bg-white/15 lg:hidden"
 >
 <PanelLeft className="h-4 w-4" aria-hidden="true" />
 </button>

 {!desktopSidebarOpen && (
 <>
 <button
 type="button"
 onClick={() => setDesktopSidebarOpen(true)}
 aria-label="Open sidebar"
 title="Open sidebar (⌘B)"
 className="hidden h-9 w-9 cursor-pointer items-center justify-center rounded-xl bg-white/10 text-white backdrop-blur-md transition hover:bg-white/15 lg:flex"
 >
 <PanelLeft className="h-4 w-4" aria-hidden="true" />
 </button>

 <Link
 href="/admin"
 className="flex items-center gap-2.5 text-white focus:outline-none"
 >
 <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#121216] p-1.5 ">
 <Image
 src="/images/logo/logo.png"
 alt="RevivalStep logo"
 width={32}
 height={32}
 className="h-full w-full rounded-full object-contain"
 />
 </span>
 <span className="font-display text-lg font-semibold tracking-tight text-white">
 RevivalStep
 </span>
 </Link>
 </>
 )}
 </div>

 {/* Center Pill Nav (shown only in Navbar mode when sidebar is collapsed) */}
 {!desktopSidebarOpen && (
 <nav
 aria-label="Admin navigation"
 className="order-3 flex w-full items-center justify-start gap-1 overflow-x-auto pb-1 sm:order-2 sm:w-auto sm:justify-center sm:pb-0"
 >
 {TOP_NAV_ITEMS.map((item) => {
 const isActive = item.id === activeNavId;
 return (
 <Link
 key={item.id}
 href={item.href}
 aria-current={isActive ? "page" : undefined}
 className={`shrink-0 rounded-full px-3.5 py-2 text-xs font-medium transition ${
 isActive
 ? "bg-[#1e1e26] px-4 text-white"
 : "text-zinc-300 hover:bg-white/10 hover:text-white"
 }`}
 >
 {item.label}
 </Link>
 );
 })}
 </nav>
 )}

 {/* Right Utilities */}
 <div className="order-2 flex items-center gap-2.5 sm:order-3">
 {actions}

 <Link
 href="/"
 className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-2 text-xs font-medium text-white backdrop-blur-md transition hover:bg-white/15"
 >
 <span className="hidden sm:inline">Website</span>
 <ArrowUpRight className="h-3.5 w-3.5 text-blue-400" />
 </Link>

 <div className="relative">
 <button
 type="button"
 onClick={() => {
 setNotifOpen((prev) => !prev);
 setProfileOpen(false);
 }}
 aria-expanded={notifOpen}
 aria-label="Notifications"
 className="relative flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md transition hover:bg-white/15"
 >
 <Bell className="h-4 w-4" aria-hidden="true" />
 <span className="absolute top-2 right-2.5 h-1.5 w-1.5 rounded-full bg-[#1e1e26]" />
 </button>

 {notifOpen && (
 <div className="absolute right-0 mt-2 w-80 rounded-2xl bg-[#101013] p-3.5 text-white shadow-2xl">
 <div className="flex items-center justify-between pb-2">
 <span className="text-xs font-semibold text-white">
 RevivalStep Alerts
 </span>
 <button
 type="button"
 onClick={() => setNotifOpen(false)}
 className="cursor-pointer text-[11px] font-medium text-zinc-400 hover:text-white"
 >
 Close
 </button>
 </div>
 <ul className="mt-2 ">
 {DEMO_NOTIFICATIONS.map((n) => (
 <li
 key={n.id}
 className="flex items-start gap-2.5 py-2.5 text-xs"
 >
 <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-400" />
 <div>
 <p className="font-medium text-zinc-200">
 {n.title}
 </p>
 <p className="mt-0.5 text-[11px] text-zinc-500">
 {n.time}
 </p>
 </div>
 </li>
 ))}
 </ul>
 <div className="mt-2 pt-2">
 <Link
 href="/admin/notifications"
 onClick={() => setNotifOpen(false)}
 className="block rounded-xl bg-[#16161c] py-2 text-center text-[11px] font-semibold text-zinc-200 transition hover:bg-[#1e1e26] hover:text-white"
 >
 View all notifications
 </Link>
 </div>
 </div>
 )}
 </div>

 {/* Admin Avatar & Profile Dropdown */}
 <div className="relative">
 <button
 type="button"
 onClick={() => {
 setProfileOpen((prev) => !prev);
 setNotifOpen(false);
 }}
 aria-expanded={profileOpen}
 aria-label="Open profile menu"
 className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-gradient-to-br from-[#0015ff] to-blue-400 text-xs font-semibold text-white transition hover:opacity-90"
 >
 DM
 </button>

 {profileOpen && (
 <div className="absolute right-0 z-50 mt-2.5 w-72 rounded-[22px] bg-[#101015] p-2.5 text-white shadow-2xl">
 {/* Top User Header Card */}
 <div className="flex items-center justify-between gap-3 rounded-2xl bg-[#16161e] p-3.5">
 <div className="min-w-0">
 <p className="truncate text-sm font-semibold text-white">
 Daniel Mathews
 </p>
 <p className="truncate text-xs text-zinc-400">
 daniel@revivalsteps.com
 </p>
 </div>
 <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#0015ff] to-blue-400 text-xs font-semibold text-white">
 DM
 </div>
 </div>

 {/* Primary Menu Items */}
 <div className="mt-2 space-y-0.5">
 <Link
 href="/admin/settings"
 onClick={() => setProfileOpen(false)}
 className="flex items-center gap-3 rounded-xl bg-[#1a1a23] px-3 py-2.5 text-xs font-medium text-white transition hover:bg-[#22222e]"
 >
 <BadgeCheck className="h-4 w-4 shrink-0 text-zinc-200" aria-hidden="true" />
 <span>Profile</span>
 </Link>

 <Link
 href="/admin/events"
 onClick={() => setProfileOpen(false)}
 className="flex items-center justify-between rounded-xl px-3 py-2.5 text-xs font-medium text-zinc-300 transition hover:bg-[#1a1a23] hover:text-white"
 >
 <span className="flex items-center gap-3">
 <Users className="h-4 w-4 shrink-0 text-zinc-400" aria-hidden="true" />
 <span>Community</span>
 </span>
 <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#1a1a23] text-zinc-400">
 <Plus className="h-3 w-3" aria-hidden="true" />
 </span>
 </Link>

 <Link
 href="/admin/subscribers"
 onClick={() => setProfileOpen(false)}
 className="flex items-center justify-between rounded-xl px-3 py-2.5 text-xs font-medium text-zinc-300 transition hover:bg-[#1a1a23] hover:text-white"
 >
 <span className="flex items-center gap-3">
 <CreditCard className="h-4 w-4 shrink-0 text-zinc-400" aria-hidden="true" />
 <span>Subscription</span>
 </span>
 <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold tracking-wide text-emerald-400">
 <Zap className="h-2.5 w-2.5 fill-emerald-400" aria-hidden="true" />
 PRO
 </span>
 </Link>

 <Link
 href="/admin/settings"
 onClick={() => setProfileOpen(false)}
 className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-medium text-zinc-300 transition hover:bg-[#1a1a23] hover:text-white"
 >
 <SlidersHorizontal className="h-4 w-4 shrink-0 text-zinc-400" aria-hidden="true" />
 <span>Settings</span>
 </Link>
 </div>

 {/* Footer Menu Items */}
 <div className="mt-2 space-y-0.5 pt-1">
 <Link
 href="/admin/support"
 onClick={() => setProfileOpen(false)}
 className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-medium text-zinc-300 transition hover:bg-[#1a1a23] hover:text-white"
 >
 <Info className="h-4 w-4 shrink-0 text-zinc-400" aria-hidden="true" />
 <span>Help center</span>
 </Link>

 <Link
 href="/login"
 onClick={() => setProfileOpen(false)}
 className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-medium text-zinc-300 transition hover:bg-[#1a1a23] hover:text-rose-400"
 >
 <LogOut className="h-4 w-4 shrink-0 text-zinc-400" aria-hidden="true" />
 <span>Sign out</span>
 </Link>
 </div>
 </div>
 )}
 </div>
 </div>
 </header>

 {/* Page Title & Subtitle */}
 <div className="mt-6 mb-6 flex flex-wrap items-end justify-between gap-4">
 <div>
 <h1 className="font-display text-2xl font-medium tracking-tight text-white sm:text-3xl">
 {title}
 </h1>
 <p className="mt-1 text-xs text-zinc-400 sm:text-sm">
 {subtitle}
 </p>
 </div>
 {titleActions && (
 <div className="flex items-center gap-2">{titleActions}</div>
 )}
 </div>

 {children}
 </div>
 </div>
 </div>
 </div>

 {/* Accessible Toast */}
 {toast && (
 <div
 role="status"
 aria-live="polite"
 className="fixed top-6 left-1/2 z-[100] flex -translate-x-1/2 items-center gap-2.5 rounded-full bg-[#121216]/95 px-4 py-2 text-xs font-medium text-white shadow-[0_14px_36px_rgba(0,0,0,0.75)] backdrop-blur-md"
 >
 <span className="h-2 w-2 rounded-full bg-[#1e1e26]" />
 <span>{toast}</span>
 </div>
 )}
 </div>
 );
}
