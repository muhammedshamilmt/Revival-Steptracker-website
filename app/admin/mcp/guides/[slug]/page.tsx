import { Suspense } from "react";
import { notFound } from "next/navigation";
import { McpGuideDetailClient } from "@/components/admin/mcp/McpGuideDetailClient";
import { MCP_GUIDES } from "@/lib/mcp-guides-data";

export function generateStaticParams() {
  return MCP_GUIDES.map((g) => ({ slug: g.slug }));
}

async function McpGuideDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = MCP_GUIDES.find((g) => g.slug === slug);
  if (!post) notFound();

  return <McpGuideDetailClient post={post} />;
}

export default function AdminMcpGuideDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-black p-6">
          <div className="mx-auto h-[520px] max-w-4xl animate-pulse rounded-[24px] bg-[#08080b]" />
        </div>
      }
    >
      <McpGuideDetailContent params={params} />
    </Suspense>
  );
}
