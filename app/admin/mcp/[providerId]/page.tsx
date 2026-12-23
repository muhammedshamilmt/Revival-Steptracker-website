import { Suspense } from "react";
import { notFound } from "next/navigation";
import { McpProviderDetailClient } from "@/components/admin/mcp/McpProviderDetailClient";
import { MCP_PROVIDERS } from "@/lib/mcp-demo-data";

export function generateStaticParams() {
  return MCP_PROVIDERS.map((p) => ({ providerId: p.id }));
}

async function McpProviderDetailContent({
  params,
}: {
  params: Promise<{ providerId: string }>;
}) {
  const { providerId } = await params;
  const provider = MCP_PROVIDERS.find((p) => p.id === providerId);
  if (!provider) notFound();

  return <McpProviderDetailClient provider={provider} />;
}

export default function AdminMcpProviderDetailPage({
  params,
}: {
  params: Promise<{ providerId: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-black p-6">
          <div className="mx-auto h-[520px] max-w-4xl animate-pulse rounded-[24px] bg-[#08080b]" />
        </div>
      }
    >
      <McpProviderDetailContent params={params} />
    </Suspense>
  );
}
