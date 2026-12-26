import { Suspense } from "react";
import { notFound } from "next/navigation";
import { UserDetailClient } from "@/components/admin/users/UserDetailClient";
import { INITIAL_USERS } from "@/lib/users-demo-data";

export function generateStaticParams() {
  return INITIAL_USERS.map((u) => ({ userId: u.id }));
}

async function UserDetailContent({
  params,
}: {
  params: Promise<{ userId: string }>;
}) {
  const { userId } = await params;
  const user = INITIAL_USERS.find((u) => u.id === userId);
  if (!user) notFound();

  return <UserDetailClient initialUser={user} />;
}

export default function AdminUserDetailPage({
  params,
}: {
  params: Promise<{ userId: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-black p-6">
          <div className="mx-auto h-[520px] max-w-5xl animate-pulse rounded-[24px] bg-[#08080b]" />
        </div>
      }
    >
      <UserDetailContent params={params} />
    </Suspense>
  );
}
