export interface McpToolItem {
  id: string;
  name: string;
  description: string;
  kind: "read-only";
}

export interface McpProvider {
  id: string;
  name: string;
  developer: string;
  tagline: string;
  category: string;
  transport: string;
  version: string;
  configPath: string;
  websiteUrl: string;
  shortDescription: string;
  fullDescription: string[];
  bullets: string[];
  iconSrc: string;
  tools: McpToolItem[];
  prompts: string[];
  configSnippet: string;
}

export const MCP_ENDPOINT = "https://mcp.revivalsteps.com/v1/mcp";

function buildConfigSnippet(url: string) {
  return JSON.stringify(
    {
      mcpServers: {
        revivalstep: {
          url,
          headers: {
            Authorization: "Bearer rv_mcp_ro_••••••••",
          },
        },
      },
    },
    null,
    2,
  );
}

export const MCP_PROVIDERS: McpProvider[] = [
  {
    id: "antigravity",
    name: "Google Antigravity",
    developer: "Google",
    tagline: "Autonomous Agent IDE",
    category: "Agent IDE",
    transport: "HTTP / OAuth",
    version: "1.4.0",
    configPath: "~/.gemini/antigravity/mcp_config.json",
    websiteUrl: "https://antigravity.google",
    shortDescription:
      "Query aggregated step counts, church pilot readiness, and attendance summaries directly in agent workflows.",
    fullDescription: [
      "Connect Google Antigravity to your RevivalStep read-only MCP server to inspect aggregated prayer-walk participation, church pilot attendance, and subscriber growth without touching production write paths.",
      "Every query enforces RevivalStep's privacy boundary: exact GPS routes and personal walk notes remain strictly excluded.",
    ],
    bullets: [
      "Read-only access to overview metrics, church events, and attendance summaries",
      "Scoped Bearer token authentication with instant revocation",
      "Zero access to private.walk_notes_private or individual GPS polylines",
    ],
    iconSrc: "/icons/google-antigravity-icon.png",
    tools: [
      {
        id: "overview",
        name: "get_overview_metrics",
        description: "Returns aggregated 7-day & 30-day step totals and active walker counts.",
        kind: "read-only",
      },
      {
        id: "events",
        name: "list_upcoming_events",
        description: "Lists published church prayer-walk events with capacity stats.",
        kind: "read-only",
      },
      {
        id: "attendance",
        name: "get_attendance_summary",
        description: "Returns QR and manual check-in counts per church group.",
        kind: "read-only",
      },
    ],
    prompts: [
      "Summarize this week's RevivalStep church pilot attendance and capacity.",
      "Which city groups have the highest prayer-walk participation this month?",
      "Check how many newsletter subscribers signed up from the hero vs footer forms.",
    ],
    configSnippet: buildConfigSnippet(MCP_ENDPOINT),
  },
  {
    id: "claude",
    name: "Claude Desktop",
    developer: "Anthropic",
    tagline: "Desktop AI Assistant",
    category: "AI Assistant",
    transport: "Streamable HTTP",
    version: "1.2.1",
    configPath: "~/Library/Application Support/Claude/claude_desktop_config.json",
    websiteUrl: "https://claude.ai",
    shortDescription:
      "Generate weekly church pilot briefings and attendance CSV summaries without exposing private walk notes.",
    fullDescription: [
      "Use Claude Desktop with the RevivalStep MCP connector to draft weekly church coordinator updates, summarize attendance trends, and review pilot subscriber plans.",
      "All responses are backed by read-only endpoints that aggregate church, city, and country metrics.",
    ],
    bullets: [
      "Instant weekly church pilot briefings from live aggregated metrics",
      "Read-only subscriber breakdown across Church Pilot, Pro Walker, and Newsletter",
      "Enforces Row-Level Security and blocks private walk notes",
    ],
    iconSrc: "/icons/claude-ai-icon.svg",
    tools: [
      {
        id: "overview",
        name: "get_overview_metrics",
        description: "Returns aggregated step totals and active subscriber counts.",
        kind: "read-only",
      },
      {
        id: "subscribers",
        name: "list_subscribers_summary",
        description: "Returns plan breakdown across Church Pilot, Pro Walker, and Newsletter.",
        kind: "read-only",
      },
      {
        id: "events",
        name: "list_upcoming_events",
        description: "Lists upcoming church prayer walks and registration progress.",
        kind: "read-only",
      },
    ],
    prompts: [
      "Draft a weekly update for Grace City Church based on their pilot attendance.",
      "Compare newsletter signups across hero, CTA, and footer sources.",
    ],
    configSnippet: buildConfigSnippet(MCP_ENDPOINT),
  },
  {
    id: "cursor",
    name: "Cursor",
    developer: "Anysphere",
    tagline: "AI Code Editor",
    category: "Code Editor",
    transport: "SSE / Bearer",
    version: "1.1.0",
    configPath: "~/.cursor/mcp.json",
    websiteUrl: "https://cursor.com",
    shortDescription:
      "Inspect RevivalStep Postgres schema metadata and read-only pilot metrics while developing features.",
    fullDescription: [
      "Attach Cursor to RevivalStep's read-only MCP endpoint to inspect public table schemas, RLS policy counts, and support queue summaries right inside your editor.",
    ],
    bullets: [
      "Inspect public Postgres tables and foreign-key relations",
      "Review open and in-progress support tickets",
      "Strict read-only enforcement with private schema excluded",
    ],
    iconSrc: "/icons/cursor-ai-code-icon.png",
    tools: [
      {
        id: "schema",
        name: "inspect_public_schema",
        description: "Lists public tables, column types, and RLS status (excludes private schema).",
        kind: "read-only",
      },
      {
        id: "overview",
        name: "get_overview_metrics",
        description: "Returns aggregated step totals and active walker counts.",
        kind: "read-only",
      },
      {
        id: "support",
        name: "list_support_tickets",
        description: "Returns open and in-progress support ticket summaries.",
        kind: "read-only",
      },
    ],
    prompts: [
      "Check which public tables have RLS enabled in RevivalStep.",
      "List open high-priority support tickets from church leaders.",
    ],
    configSnippet: buildConfigSnippet(MCP_ENDPOINT),
  },
  {
    id: "gemini",
    name: "Gemini CLI",
    developer: "Google",
    tagline: "Terminal AI Agent",
    category: "Terminal Agent",
    transport: "Streamable HTTP",
    version: "1.0.4",
    configPath: "~/.gemini/settings.json",
    websiteUrl: "https://ai.google.dev",
    shortDescription:
      "Run terminal queries for city-level participation totals and church event capacities.",
    fullDescription: [
      "Query RevivalStep metrics directly from your terminal using Gemini CLI and a scoped read-only MCP token.",
    ],
    bullets: [
      "Fast terminal summaries for active walkers and upcoming church events",
      "Token-based auth with full request audit logging",
      "Zero write mutations or private note access",
    ],
    iconSrc: "/icons/google-gemini-icon.svg",
    tools: [
      {
        id: "overview",
        name: "get_overview_metrics",
        description: "Returns aggregated step totals and active walker counts.",
        kind: "read-only",
      },
      {
        id: "events",
        name: "list_upcoming_events",
        description: "Lists upcoming church prayer-walk events and capacities.",
        kind: "read-only",
      },
    ],
    prompts: [
      "Show upcoming church walks that are above 75% registration capacity.",
      "Give me today's active walker count across all pilot cities.",
    ],
    configSnippet: buildConfigSnippet(MCP_ENDPOINT),
  },
];
