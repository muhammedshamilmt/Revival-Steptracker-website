export interface McpGuideSection {
  heading: string;
  paragraphs: string[];
  callout?: string;
}

export interface McpGuideSetupStep {
  stepNumber: number;
  title: string;
  description: string;
  code?: string;
  tip?: string;
}

export interface McpGuidePost {
  slug: "organized-workspaces" | "connected-providers";
  title: string;
  readTime: string;
  publishedAt: string;
  author: string;
  heroGradient: string;
  lead: string;
  highlights: { label: string; value: string }[];
  sections: McpGuideSection[];
  setupSteps: McpGuideSetupStep[];
}

export const MCP_GUIDES: McpGuidePost[] = [
  {
    slug: "organized-workspaces",
    title: "Organized Workspaces for Church Prayer Walks",
    readTime: "4 min read",
    publishedAt: "Dec 2026",
    author: "RevivalStep Team",
    heroGradient: "from-[#18221c] via-[#121916] to-[#0c100e]",
    lead: "Bring church pilot checklists, subscriber rosters, and upcoming prayer-walk events together in one structured, read-only MCP workspace.",
    highlights: [
      { label: "Public Tables", value: "6" },
      { label: "RLS Coverage", value: "100%" },
      { label: "Private Notes", value: "Blocked" },
    ],
    sections: [
      {
        heading: "Structured Coordination Across Pilot Cities",
        paragraphs: [
          "Every church pilot group in London, Kochi, Austin, and Berlin shares the same underlying schema for events, attendance, and aggregated step totals.",
          "With RevivalStep MCP, coordinators can ask AI assistants for a live summary of event readiness without exporting spreadsheets manually.",
        ],
        callout:
          "Private walk notes and individual GPS polylines are strictly excluded from all MCP tools by database policy.",
      },
      {
        heading: "Real-Time Status Without Write Risk",
        paragraphs: [
          "MCP v1 runs in strict read-only mode. Assistants can inspect capacity, attendance rates, and newsletter signups while all mutations remain gated inside the admin console.",
        ],
      },
    ],
    setupSteps: [
      {
        stepNumber: 1,
        title: "Generate a Read-Only MCP Token",
        description:
          "Click New Read-Only Token on the MCP Integrations hub to issue a scoped Bearer token.",
        tip: "You can revoke or restore any token in one click.",
      },
      {
        stepNumber: 2,
        title: "Add the Server to Your AI Client",
        description:
          "Paste the RevivalStep MCP endpoint and Bearer token into your client configuration.",
        code: `{
  "mcpServers": {
    "revivalstep": {
      "url": "https://mcp.revivalsteps.com/v1/mcp",
      "headers": { "Authorization": "Bearer rv_mcp_ro_••••••••" }
    }
  }
}`,
      },
    ],
  },
  {
    slug: "connected-providers",
    title: "Connected AI Providers with One Shared Schema",
    readTime: "3 min read",
    publishedAt: "Dec 2026",
    author: "RevivalStep Team",
    heroGradient: "from-[#141726] via-[#101320] to-[#0b0d16]",
    lead: "Connect Google Antigravity, Cursor, Claude Desktop, and Gemini CLI to RevivalStep MCP with a single permission layer and zero private route exposure.",
    highlights: [
      { label: "AI Clients", value: "7+" },
      { label: "Access Mode", value: "Read-Only" },
      { label: "Avg Latency", value: "35ms" },
    ],
    sections: [
      {
        heading: "One Endpoint, Every Assistant",
        paragraphs: [
          "Whether you work in Google Antigravity, Cursor, Claude Desktop, or Gemini CLI, every client talks to the same read-only RevivalStep MCP endpoint.",
        ],
        callout:
          "Requests are logged with tool name, token prefix, latency, and status so Super Admins have full visibility.",
      },
    ],
    setupSteps: [
      {
        stepNumber: 1,
        title: "Choose Your AI Provider",
        description:
          "Open any provider card on /admin/mcp to view its config path and copyable JSON snippet.",
      },
      {
        stepNumber: 2,
        title: "Verify Tool Discovery",
        description:
          "Run a read-only overview query to confirm get_overview_metrics and list_upcoming_events respond with 200 OK.",
        code: `get_overview_metrics({ range: "7d" })`,
      },
    ],
  },
];
