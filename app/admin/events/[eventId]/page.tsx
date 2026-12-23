import { Suspense } from "react";
import { notFound } from "next/navigation";
import { EventDetailClient } from "@/components/admin/events/EventDetailClient";
import { DEMO_EVENTS } from "@/lib/events-demo-data";

export function generateStaticParams() {
  return DEMO_EVENTS.map((evt) => ({ eventId: evt.id }));
}

async function EventDetailContent({
  params,
}: {
  params: Promise<{ eventId: string }>;
}) {
  const { eventId } = await params;
  const event = DEMO_EVENTS.find((e) => e.id === eventId);
  if (!event) notFound();

  return <EventDetailClient initialEvent={event} />;
}

export default function AdminEventDetailPage({
  params,
}: {
  params: Promise<{ eventId: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-black p-6">
          <div className="mx-auto h-[520px] max-w-5xl animate-pulse rounded-[24px] bg-[#08080b]" />
        </div>
      }
    >
      <EventDetailContent params={params} />
    </Suspense>
  );
}
