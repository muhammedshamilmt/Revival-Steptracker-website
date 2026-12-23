export interface SupportDocSection {
  heading: string;
  body: string;
  bullets?: string[];
  code?: string;
  tip?: string;
}

export interface SupportDocArticle {
  id: string;
  group: string;
  title: string;
  subtitle: string;
  readTime: string;
  intro: string;
  sections: SupportDocSection[];
  relatedHref?: string;
  relatedLabel?: string;
}

export const SUPPORT_DOC_GROUPS = [
  "Getting Started",
  "Walks & Privacy",
  "Developer & MCP",
] as const;

export const SUPPORT_ARTICLES: SupportDocArticle[] = [
  {
    id: "getting-started",
    group: "Getting Started",
    title: "Quickstart guide",
    subtitle: "Set up your RevivalStep pilot workspace",
    readTime: "3 min read",
    intro:
      "RevivalStep connects personal prayer walks, church pilot groups, and aggregated city participation while keeping every user's exact GPS route private.",
    sections: [
      {
        heading: "1. Configure Pilot Step Goals",
        body: "Set the default daily step goal and anomaly threshold for church pilot participants in Settings.",
        bullets: [
          "Default daily step goal starts at 8,000 steps",
          "Exact GPS routes are never exposed in public or group leaderboards",
          "Shared testimonies pass through moderation before appearing in city feeds",
        ],
        tip: "Adjust these defaults anytime from Administration → Settings.",
      },
      {
        heading: "2. Review Subscribers & Waitlist",
        body: "Track Church Pilot leads, Pro Walkers, and website newsletter captures from the Subscribers directory.",
      },
    ],
    relatedHref: "/admin/settings",
    relatedLabel: "Open Settings",
  },
  {
    id: "what-is-revivalstep",
    group: "Getting Started",
    title: "What is RevivalStep",
    subtitle: "Architecture & privacy model",
    readTime: "2 min read",
    intro:
      "RevivalStep is a prayer-walk and step tracker companion designed for individual believers, local churches, and city prayer networks.",
    sections: [
      {
        heading: "Privacy by Design",
        body: "Personal street coverage maps and private prayer notes belong exclusively to each walker. Public and group views only aggregate combined totals.",
      },
    ],
    relatedHref: "/admin",
    relatedLabel: "Open Overview",
  },
  {
    id: "route-privacy",
    group: "Walks & Privacy",
    title: "Route privacy & notes",
    subtitle: "How private GPS routes stay protected",
    readTime: "4 min read",
    intro:
      "Admins, church leaders, and MCP assistants can view aggregated participation metrics, never individual street-by-street routes or private prayer notes.",
    sections: [
      {
        heading: "Database Enforcement",
        body: "Row-Level Security (RLS) isolates private.walk_notes_private to the owning user, blocking admin console and MCP reads.",
        code: `-- Private walk notes are strictly owner-only
alter table private.walk_notes_private enable row level security;`,
      },
    ],
    relatedHref: "/admin/database",
    relatedLabel: "Inspect Database",
  },
  {
    id: "attendance-checkin",
    group: "Walks & Privacy",
    title: "Attendance & QR check-in",
    subtitle: "Managing church prayer-walk events",
    readTime: "3 min read",
    intro:
      "Track live check-ins for scheduled church prayer walks using QR scans or manual P/L/E/A overrides in the Attendance sheet.",
    sections: [
      {
        heading: "Quick Overrides & CSV Export",
        body: "Filter by Present, Late, Excused, or Absent, apply bulk status updates, and export event rosters as CSV.",
      },
    ],
    relatedHref: "/admin/attendance",
    relatedLabel: "Open Attendance",
  },
  {
    id: "subscribers-waitlist",
    group: "Walks & Privacy",
    title: "Subscribers & waitlist",
    subtitle: "Newsletter & church pilot signups",
    readTime: "2 min read",
    intro:
      "Website waitlist and newsletter forms store emails via POST /api/newsletter with insert-only anon RLS permissions in Supabase.",
    sections: [
      {
        heading: "Bulk Import & Filtering",
        body: "Use the Subscribers directory to filter by Church Pilot, Pro Walker, or Newsletter, and import CSV rosters.",
      },
    ],
    relatedHref: "/admin/subscribers",
    relatedLabel: "Open Subscribers",
  },
  {
    id: "mcp-database",
    group: "Developer & MCP",
    title: "MCP & Database",
    subtitle: "Read-only AI access & schema explorer",
    readTime: "4 min read",
    intro:
      "Connect AI assistants like Google Antigravity, Claude Desktop, Cursor, or Gemini CLI to read aggregated RevivalStep metrics safely.",
    sections: [
      {
        heading: "Read-Only Token Policy",
        body: "All MCP tools are read-only and exclude private walk notes. Inspect table relations in Developer → Connections.",
        code: `{
  "mcpServers": {
    "revivalstep": {
      "url": "https://mcp.revivalsteps.com/v1/mcp"
    }
  }
}`,
      },
    ],
    relatedHref: "/admin/mcp",
    relatedLabel: "Open MCP Hub",
  },
];
