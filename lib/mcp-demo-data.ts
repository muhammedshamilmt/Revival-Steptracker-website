export interface McpProvider {
  id: string;
  name: string;
  developer: string;
  category: string;
  transport: string;
  shortDescription: string;
  accentClass: string;
  initials: string;
  tools: { name: string; description: string }[];
  prompts: string[];
  setupSteps: string[];
}

export const MCP_ENDPOINT = "https://mcp.revivalsteps.com/v1/mcp";

export const MCP_PROVIDERS: McpProvider[] = [
  {
    id: "antigravity",
    name: "Google Antigravity",
    developer: "Google",
    category: "Agent IDE",
    transport: "HTTP / OAuth",
    shortDescription:
      "Query aggregated step counts, church pilot readiness, and attendance summaries directly in agent workflows.",
    accentClass: "bg-[#0015ff] text-white",
    initials: "AG",
    tools: [
      {
        name: "get_overview_metrics",
        description: "Returns aggregated 7-day & 30-day step totals and active walker counts.",
      },
      {
        name: "list_upcoming_events",
        description: "Lists published church prayer-walk events with capacity stats.",
      },
      {
        name: "get_attendance_summary",
        description: "Returns QR and manual check-in counts per church group.",
      },
    ],
    prompts: [
      "Summarize this week's RevivalStep church pilot attendance and capacity.",
      "Which city groups have the highest prayer-walk participation this month?",
    ],
    setupSteps: [
      "Open Antigravity MCP Manager and choose Add Custom Server.",
      "Paste the RevivalStep MCP endpoint URL and select HTTP / Bearer.",
      "Add your read-only token (rv_mcp_ro_...) in the Authorization header.",
    ],
  },
  {
    id: "claude",
    name: "Claude Desktop",
    developer: "Anthropic",
    category: "AI Assistant",
    transport: "Streamable HTTP",
    shortDescription:
      "Generate weekly church pilot briefings and attendance CSV summaries without exposing private walk notes.",
    accentClass: "bg-amber-500/20 text-amber-300",
    initials: "CL",
    tools: [
      {
        name: "get_overview_metrics",
        description: "Returns aggregated step totals and active subscriber counts.",
      },
      {
        name: "list_subscribers_summary",
        description: "Returns plan breakdown across Church Pilot, Pro Walker, and Newsletter.",
      },
      {
        name: "list_upcoming_events",
        description: "Lists upcoming church prayer walks and registration progress.",
      },
    ],
    prompts: [
      "Draft a weekly update for Grace City Church based on their pilot attendance.",
      "Compare newsletter signups across hero, CTA, and footer sources.",
    ],
    setupSteps: [
      "Open Claude Desktop Settings → Developer → Edit Config.",
      "Add the revivalstep entry under mcpServers with the server URL.",
      "Restart Claude Desktop and verify the read-only RevivalStep tools appear.",
    ],
  },
  {
    id: "cursor",
    name: "Cursor",
    developer: "Anysphere",
    category: "Code Editor",
    transport: "SSE / Bearer",
    shortDescription:
      "Inspect RevivalStep Postgres schema metadata and read-only pilot metrics while developing features.",
    accentClass: "bg-emerald-500/20 text-emerald-300",
    initials: "CR",
    tools: [
      {
        name: "inspect_public_schema",
        description: "Lists public tables, column types, and RLS status (excludes private schema).",
      },
      {
        name: "get_overview_metrics",
        description: "Returns aggregated step totals and active walker counts.",
      },
      {
        name: "list_support_tickets",
        description: "Returns open and in-progress support ticket summaries.",
      },
    ],
    prompts: [
      "Check which public tables have RLS enabled in RevivalStep.",
      "List open high-priority support tickets from church leaders.",
    ],
    setupSteps: [
      "Open Cursor Settings → MCP → Add New Global MCP Server.",
      "Configure the URL and Bearer token from the Issued Access Tokens list.",
      "Reload MCP tools and test with a read-only query.",
    ],
  },
  {
    id: "gemini",
    name: "Gemini CLI",
    developer: "Google",
    category: "Terminal Agent",
    transport: "Streamable HTTP",
    shortDescription:
      "Run terminal queries for city-level participation totals and church event capacities.",
    accentClass: "bg-blue-500/20 text-blue-300",
    initials: "GM",
    tools: [
      {
        name: "get_overview_metrics",
        description: "Returns aggregated step totals and active walker counts.",
      },
      {
        name: "list_upcoming_events",
        description: "Lists upcoming church prayer-walk events and capacities.",
      },
    ],
    prompts: [
      "Show upcoming church walks that are above 75% registration capacity.",
      "Give me today's active walker count across all pilot cities.",
    ],
    setupSteps: [
      "Add the RevivalStep MCP server to your ~/.gemini/settings.json file.",
      "Set REVIVALSTEP_MCP_TOKEN in your shell environment.",
      "Run gemini and ask for RevivalStep overview metrics.",
    ],
  },
];
