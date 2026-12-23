import { notFound } from "next/navigation";
import { McpProviderDetailClient } from "@/components/admin/mcp/McpProviderDetailClient";
import { MCP_PROVIDERS } from "@/lib/mcp-demo-data";

export function generateStaticParams() {
  return MCP_PROVIDERS.map((p) => ({ providerId: p.id }));
}

export default async function AdminMcpProviderDetailPage({
  params,
}: {
  params: Promise<{ providerId: string }>;
}) {
  const { providerId } = await params;
  const provider = MCP_PROVIDERS.find((p) => p.id === providerId);
  if (!provider) notFound();

  return <McpProviderDetailClient provider={provider} />;
}
