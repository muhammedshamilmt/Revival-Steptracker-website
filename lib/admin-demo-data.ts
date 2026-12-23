export type AdminRole = "Super Admin" | "Event Manager" | "Support Staff";

export interface OverviewStat {
  label: string;
  value: string;
  delta: string;
  tone: "positive" | "neutral" | "warning";
}

export interface StepTrendPoint {
  label: string;
  steps: number;
  walkers: number;
}

export interface UpcomingWalkEvent {
  id: string;
  title: string;
  church: string;
  city: string;
  dateLabel: string;
  registered: number;
  capacity: number;
  status: "Published" | "Pilot" | "Draft";
}

export interface RecentAdminActivity {
  id: string;
  actor: string;
  role: AdminRole;
  action: string;
  target: string;
  timestamp: string;
}

export interface SubscriberRecord {
  id: string;
  name: string;
  email: string;
  church: string;
  city: string;
  plan: "Church Pilot" | "Pro Walker" | "Newsletter";
  source: "hero" | "cta" | "footer" | "app";
  status: "Active" | "Trial" | "Cancelled" | "Expired";
  stepsThisMonth: number;
  joinedAt: string;
  renewalDate: string;
}

export interface AttendanceRecord {
  id: string;
  walkerName: string;
  email: string;
  churchGroup: string;
  eventTitle: string;
  checkInMethod: "QR Scan" | "Manual" | "Pending";
  status: "Attended" | "Registered" | "Absent";
  checkedInAt: string;
  stepsLogged: number;
}

export interface SupportTicket {
  id: string;
  subject: string;
  requesterName: string;
  requesterEmail: string;
  church: string;
  category: "Route Privacy" | "Event Check-in" | "Subscription" | "Step Sync";
  priority: "High" | "Medium" | "Low";
  status: "Open" | "In Progress" | "Closed";
  assignedTo: string;
  updatedAt: string;
  messages: {
    sender: "User" | "Support";
    author: string;
    time: string;
    body: string;
  }[];
}

export interface DatabaseTableMetric {
  table: string;
  schema: string;
  rows: number;
  size: string;
  rlsEnabled: boolean;
  lastVacuum: string;
  note: string;
}

export interface BackupSnapshot {
  id: string;
  label: string;
  type: "Automated Daily" | "Pre-Migration" | "Manual";
  size: string;
  duration: string;
  status: "Completed" | "Verified";
  createdAt: string;
}

export interface ConnectionIntegration {
  id: string;
  name: string;
  category: "Database" | "Health & Steps" | "Notifications" | "Billing";
  status: "Connected" | "Degraded" | "Standby";
  endpoint: string;
  maskedKey: string;
  lastSync: string;
  description: string;
}

export interface McpTokenRecord {
  id: string;
  name: string;
  client: string;
  scope: "Read-Only";
  prefix: string;
  lastUsed: string;
  requests24h: number;
  status: "Active" | "Revoked";
}

export interface McpRequestLog {
  id: string;
  tool: string;
  tokenName: string;
  status: "200 OK" | "403 Blocked";
  durationMs: number;
  timestamp: string;
  summary: string;
}

export interface AdminAccount {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  twoFactor: boolean;
  lastActive: string;
}

export interface AuditLogEntry {
  id: string;
  actor: string;
  role: AdminRole;
  action: string;
  module: string;
  timestamp: string;
}

export const OVERVIEW_STATS: OverviewStat[] = [
  {
    label: "Total Walkers",
    value: "12,480",
    delta: "+14.2% vs last month",
    tone: "positive",
  },
  {
    label: "Active Walkers Today",
    value: "1,942",
    delta: "+7.8% vs yesterday",
    tone: "positive",
  },
  {
    label: "Steps Logged (7d)",
    value: "48.6M",
    delta: "Avg 8,420 / walker",
    tone: "neutral",
  },
  {
    label: "Active Subscribers",
    value: "864",
    delta: "12 open support tickets",
    tone: "warning",
  },
];

export const WEEKLY_STEP_TRENDS: StepTrendPoint[] = [
  { label: "Mon", steps: 5820000, walkers: 1410 },
  { label: "Tue", steps: 6490000, walkers: 1580 },
  { label: "Wed", steps: 6180000, walkers: 1520 },
  { label: "Thu", steps: 7140000, walkers: 1715 },
  { label: "Fri", steps: 6890000, walkers: 1640 },
  { label: "Sat", steps: 8620000, walkers: 2045 },
  { label: "Sun", steps: 7460000, walkers: 1890 },
];

export const UPCOMING_WALK_EVENTS: UpcomingWalkEvent[] = [
  {
    id: "evt-1",
    title: "East London Dawn Prayer Walk",
    church: "Grace City Church",
    city: "London, UK",
    dateLabel: "Sat, Dec 26 · 07:00 AM",
    registered: 142,
    capacity: 180,
    status: "Published",
  },
  {
    id: "evt-2",
    title: "Kochi Harbor Neighborhood Walk",
    church: "New Hope Fellowship",
    city: "Kochi, India",
    dateLabel: "Sun, Dec 27 · 06:15 AM",
    registered: 96,
    capacity: 120,
    status: "Published",
  },
  {
    id: "evt-3",
    title: "Austin Campus Unity Mile",
    church: "Hill Country Chapel",
    city: "Austin, US",
    dateLabel: "Tue, Dec 29 · 05:30 PM",
    registered: 64,
    capacity: 100,
    status: "Pilot",
  },
  {
    id: "evt-4",
    title: "Berlin New Year Street Prayer",
    church: "Mitte Prayer Network",
    city: "Berlin, DE",
    dateLabel: "Fri, Jan 01 · 09:00 AM",
    registered: 38,
    capacity: 80,
    status: "Draft",
  },
];

export const RECENT_ACTIVITIES: RecentAdminActivity[] = [
  {
    id: "act-1",
    actor: "Sarah Thomas",
    role: "Event Manager",
    action: "Published walk event",
    target: "East London Dawn Prayer Walk",
    timestamp: "8 min ago",
  },
  {
    id: "act-2",
    actor: "Daniel Mathews",
    role: "Super Admin",
    action: "Rotated read-only MCP token",
    target: "mcp_ro_analytics_01",
    timestamp: "34 min ago",
  },
  {
    id: "act-3",
    actor: "Hannah Brooks",
    role: "Support Staff",
    action: "Resolved ticket #SUP-409",
    target: "Apple Health step sync delay",
    timestamp: "1 hr ago",
  },
  {
    id: "act-4",
    actor: "System",
    role: "Super Admin",
    action: "Verified daily Postgres snapshot",
    target: "revivalstep-prod-20261222",
    timestamp: "3 hrs ago",
  },
];

export const DEMO_SUBSCRIBERS: SubscriberRecord[] = [
  {
    id: "sub-101",
    name: "Grace City Church",
    email: "pastor@gracecity.org.uk",
    church: "Grace City Church",
    city: "London, UK",
    plan: "Church Pilot",
    source: "hero",
    status: "Active",
    stepsThisMonth: 412800,
    joinedAt: "Nov 04, 2026",
    renewalDate: "Jan 04, 2027",
  },
  {
    id: "sub-102",
    name: "Samuel Varghese",
    email: "samuel.v@newhopekochi.in",
    church: "New Hope Fellowship",
    city: "Kochi, India",
    plan: "Pro Walker",
    source: "app",
    status: "Active",
    stepsThisMonth: 248190,
    joinedAt: "Nov 18, 2026",
    renewalDate: "Jan 18, 2027",
  },
  {
    id: "sub-103",
    name: "Rachel Alvarez",
    email: "rachel@hillcountrychapel.org",
    church: "Hill Country Chapel",
    city: "Austin, US",
    plan: "Church Pilot",
    source: "cta",
    status: "Trial",
    stepsThisMonth: 185400,
    joinedAt: "Dec 06, 2026",
    renewalDate: "Jan 06, 2027",
  },
  {
    id: "sub-104",
    name: "Lukas Weber",
    email: "lukas.weber@mitteprayer.de",
    church: "Mitte Prayer Network",
    city: "Berlin, DE",
    plan: "Newsletter",
    source: "footer",
    status: "Active",
    stepsThisMonth: 92400,
    joinedAt: "Dec 12, 2026",
    renewalDate: "—",
  },
  {
    id: "sub-105",
    name: "Miriam Okafor",
    email: "miriam@livingwater.ng",
    church: "Living Water Assembly",
    city: "Lagos, NG",
    plan: "Pro Walker",
    source: "app",
    status: "Expired",
    stepsThisMonth: 64120,
    joinedAt: "Sep 22, 2026",
    renewalDate: "Dec 15, 2026",
  },
  {
    id: "sub-106",
    name: "Ethan Miller",
    email: "ethan.miller@example.com",
    church: "Oakridge Community",
    city: "Seattle, US",
    plan: "Newsletter",
    source: "footer",
    status: "Cancelled",
    stepsThisMonth: 31900,
    joinedAt: "Oct 10, 2026",
    renewalDate: "—",
  },
];

export const DEMO_ATTENDANCE: AttendanceRecord[] = [
  {
    id: "att-1",
    walkerName: "Samuel Varghese",
    email: "samuel.v@newhopekochi.in",
    churchGroup: "New Hope Fellowship",
    eventTitle: "Kochi Harbor Neighborhood Walk",
    checkInMethod: "QR Scan",
    status: "Attended",
    checkedInAt: "06:12 AM",
    stepsLogged: 8420,
  },
  {
    id: "att-2",
    walkerName: "Olivia Bennett",
    email: "olivia.b@gracecity.org.uk",
    churchGroup: "Grace City Church",
    eventTitle: "East London Dawn Prayer Walk",
    checkInMethod: "QR Scan",
    status: "Attended",
    checkedInAt: "06:58 AM",
    stepsLogged: 11250,
  },
  {
    id: "att-3",
    walkerName: "Rachel Alvarez",
    email: "rachel@hillcountrychapel.org",
    churchGroup: "Hill Country Chapel",
    eventTitle: "Austin Campus Unity Mile",
    checkInMethod: "Manual",
    status: "Attended",
    checkedInAt: "05:34 PM",
    stepsLogged: 6340,
  },
  {
    id: "att-4",
    walkerName: "Lukas Weber",
    email: "lukas.weber@mitteprayer.de",
    churchGroup: "Mitte Prayer Network",
    eventTitle: "East London Dawn Prayer Walk",
    checkInMethod: "Pending",
    status: "Registered",
    checkedInAt: "—",
    stepsLogged: 0,
  },
  {
    id: "att-5",
    walkerName: "Noah Carter",
    email: "noah.carter@example.com",
    churchGroup: "Grace City Church",
    eventTitle: "East London Dawn Prayer Walk",
    checkInMethod: "Pending",
    status: "Absent",
    checkedInAt: "—",
    stepsLogged: 0,
  },
];

export const DEMO_TICKETS: SupportTicket[] = [
  {
    id: "SUP-412",
    subject: "Confirming exact GPS routes stay hidden in city leaderboard",
    requesterName: "Pastor David Kim",
    requesterEmail: "david@gracecity.org.uk",
    church: "Grace City Church",
    category: "Route Privacy",
    priority: "High",
    status: "Open",
    assignedTo: "Hannah Brooks",
    updatedAt: "14 min ago",
    messages: [
      {
        sender: "User",
        author: "Pastor David Kim",
        time: "10:15 AM",
        body: "Before we invite 140 members for Saturday's walk, can you confirm our members' street routes and personal prayer notes are never visible to other church groups?",
      },
    ],
  },
  {
    id: "SUP-411",
    subject: "QR check-in code not scanning in low light",
    requesterName: "Meera Nair",
    requesterEmail: "meera@newhopekochi.in",
    church: "New Hope Fellowship",
    category: "Event Check-in",
    priority: "Medium",
    status: "In Progress",
    assignedTo: "Sarah Thomas",
    updatedAt: "1 hr ago",
    messages: [
      {
        sender: "User",
        author: "Meera Nair",
        time: "08:40 AM",
        body: "Two walkers at our 6:15 AM dawn walk needed manual check-in because the printed QR poster was hard to scan before sunrise.",
      },
      {
        sender: "Support",
        author: "Sarah Thomas",
        time: "09:05 AM",
        body: "We've added high-contrast QR exports and you can always mark members Attended directly from the Attendance tab.",
      },
    ],
  },
  {
    id: "SUP-409",
    subject: "Apple Health step count sync delayed by 20 minutes",
    requesterName: "Caleb Foster",
    requesterEmail: "caleb@hillcountrychapel.org",
    church: "Hill Country Chapel",
    category: "Step Sync",
    priority: "Low",
    status: "Closed",
    assignedTo: "Hannah Brooks",
    updatedAt: "Yesterday",
    messages: [
      {
        sender: "User",
        author: "Caleb Foster",
        time: "Yesterday · 4:12 PM",
        body: "My evening walk steps appeared in Apple Health right away but took ~20 minutes to show on my RevivalStep dashboard.",
      },
      {
        sender: "Support",
        author: "Hannah Brooks",
        time: "Yesterday · 4:38 PM",
        body: "Thanks for flagging! Background HealthKit refresh throttles on Low Power Mode; pulling down on the dashboard forces an immediate sync.",
      },
    ],
  },
];

export const DATABASE_TABLES: DatabaseTableMetric[] = [
  {
    table: "newsletter_subscribers",
    schema: "public",
    rows: 1842,
    size: "1.4 MB",
    rlsEnabled: true,
    lastVacuum: "Today, 04:00 UTC",
    note: "Insert-only anon RLS policy active",
  },
  {
    table: "walker_profiles",
    schema: "public",
    rows: 12480,
    size: "18.6 MB",
    rlsEnabled: true,
    lastVacuum: "Today, 04:00 UTC",
    note: "Scoped to authenticated user & church role",
  },
  {
    table: "prayer_walk_sessions",
    schema: "public",
    rows: 84310,
    size: "142.0 MB",
    rlsEnabled: true,
    lastVacuum: "Today, 04:00 UTC",
    note: "Aggregated totals exposed; routes private",
  },
  {
    table: "walk_notes_private",
    schema: "private",
    rows: 39120,
    size: "64.2 MB",
    rlsEnabled: true,
    lastVacuum: "Today, 04:00 UTC",
    note: "Strict owner-only access; excluded from admin & MCP",
  },
  {
    table: "church_events",
    schema: "public",
    rows: 214,
    size: "0.8 MB",
    rlsEnabled: true,
    lastVacuum: "Today, 04:00 UTC",
    note: "Managed by Event Manager & Super Admin",
  },
  {
    table: "event_attendance",
    schema: "public",
    rows: 9640,
    size: "4.9 MB",
    rlsEnabled: true,
    lastVacuum: "Today, 04:00 UTC",
    note: "QR & manual check-in records",
  },
];

export const BACKUP_SNAPSHOTS: BackupSnapshot[] = [
  {
    id: "bkp-1",
    label: "revivalstep-prod-20261222-0400",
    type: "Automated Daily",
    size: "231.9 MB",
    duration: "18s",
    status: "Verified",
    createdAt: "Dec 22, 2026 · 04:00 UTC",
  },
  {
    id: "bkp-2",
    label: "revivalstep-prod-20261221-0400",
    type: "Automated Daily",
    size: "229.4 MB",
    duration: "17s",
    status: "Completed",
    createdAt: "Dec 21, 2026 · 04:00 UTC",
  },
  {
    id: "bkp-3",
    label: "pre-newsletter-rls-migration",
    type: "Pre-Migration",
    size: "226.1 MB",
    duration: "16s",
    status: "Verified",
    createdAt: "Dec 19, 2026 · 09:14 UTC",
  },
];

export const CONNECTION_INTEGRATIONS: ConnectionIntegration[] = [
  {
    id: "conn-supabase",
    name: "Supabase Postgres & Auth",
    category: "Database",
    status: "Connected",
    endpoint: "https://revivalstep-prod.supabase.co",
    maskedKey: "sb_publishable_••••••••••••4f9a",
    lastSync: "Just now",
    description: "Primary database, RLS policies, and waitlist storage.",
  },
  {
    id: "conn-healthkit",
    name: "Apple HealthKit & Google Health Connect",
    category: "Health & Steps",
    status: "Connected",
    endpoint: "mobile-sdk://health-sync/v2",
    maskedKey: "hk_sync_••••••••••••••••91c2",
    lastSync: "2 min ago",
    description: "On-device step & distance ingestion with user consent.",
  },
  {
    id: "conn-push",
    name: "Expo / APNs & FCM Push",
    category: "Notifications",
    status: "Connected",
    endpoint: "https://exp.host/--/api/v2/push/send",
    maskedKey: "expo_tok_•••••••••••••••83b1",
    lastSync: "11 min ago",
    description: "Daily verse reminders and church walk event alerts.",
  },
  {
    id: "conn-billing",
    name: "App Store & Stripe Billing",
    category: "Billing",
    status: "Standby",
    endpoint: "https://api.stripe.com/v1/webhooks",
    maskedKey: "rk_live_••••••••••••••••20e7",
    lastSync: "1 hr ago",
    description: "Church pilot sponsorships and optional Pro Walker plans.",
  },
];

export const MCP_TOKENS: McpTokenRecord[] = [
  {
    id: "mcp-1",
    name: "mcp_ro_analytics_01",
    client: "Antigravity Operations Assistant",
    scope: "Read-Only",
    prefix: "rv_mcp_ro_9a4f••••••",
    lastUsed: "4 min ago",
    requests24h: 318,
    status: "Active",
  },
  {
    id: "mcp-2",
    name: "mcp_ro_events_brief",
    client: "Weekly Church Pilot Digest",
    scope: "Read-Only",
    prefix: "rv_mcp_ro_3c18••••••",
    lastUsed: "Yesterday",
    requests24h: 42,
    status: "Active",
  },
];

export const MCP_REQUEST_LOGS: McpRequestLog[] = [
  {
    id: "log-1",
    tool: "get_overview_metrics",
    tokenName: "mcp_ro_analytics_01",
    status: "200 OK",
    durationMs: 42,
    timestamp: "12:31:08",
    summary: "Returned aggregated 7-day step totals and active walker counts.",
  },
  {
    id: "log-2",
    tool: "list_upcoming_events",
    tokenName: "mcp_ro_events_brief",
    status: "200 OK",
    durationMs: 28,
    timestamp: "12:18:44",
    summary: "Returned 4 upcoming church walk events with capacity stats.",
  },
  {
    id: "log-3",
    tool: "read_private_walk_notes",
    tokenName: "mcp_ro_analytics_01",
    status: "403 Blocked",
    durationMs: 4,
    timestamp: "11:52:19",
    summary: "Blocked by policy: private walk notes are never exposed via MCP.",
  },
];

export const ADMIN_ACCOUNTS: AdminAccount[] = [
  {
    id: "adm-1",
    name: "Daniel Mathews",
    email: "daniel@revivalsteps.com",
    role: "Super Admin",
    twoFactor: true,
    lastActive: "Online now",
  },
  {
    id: "adm-2",
    name: "Sarah Thomas",
    email: "sarah@revivalsteps.com",
    role: "Event Manager",
    twoFactor: true,
    lastActive: "8 min ago",
  },
  {
    id: "adm-3",
    name: "Hannah Brooks",
    email: "hannah@revivalsteps.com",
    role: "Support Staff",
    twoFactor: false,
    lastActive: "22 min ago",
  },
];

export const AUDIT_LOGS: AuditLogEntry[] = [
  {
    id: "aud-1",
    actor: "Daniel Mathews",
    role: "Super Admin",
    action: "Updated daily step goal default to 8,000",
    module: "Settings",
    timestamp: "Dec 22, 11:40 AM",
  },
  {
    id: "aud-2",
    actor: "Sarah Thomas",
    role: "Event Manager",
    action: "Exported Kochi Harbor Walk attendance CSV",
    module: "Attendance",
    timestamp: "Dec 22, 09:15 AM",
  },
  {
    id: "aud-3",
    actor: "Hannah Brooks",
    role: "Support Staff",
    action: "Closed ticket #SUP-409 (Apple Health sync)",
    module: "Support",
    timestamp: "Dec 21, 04:38 PM",
  },
];
