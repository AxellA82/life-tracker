import { Suspense } from "react";
import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/ui/Card";
import { getCurrentUser } from "@/lib/auth";

async function Greeting() {
  const user = await getCurrentUser();
  return <p className="mb-6 text-slate-600">Welcome back, {user.name}.</p>;
}

export default function DashboardPage() {
  return (
    <>
      <PageHeader title="Dashboard" />
      <Suspense fallback={<p className="mb-6 text-slate-400">Loading…</p>}>
        <Greeting />
      </Suspense>
      <div className="grid gap-4 md:grid-cols-3">
        <Card title="This month">Summary cards arrive in M4.</Card>
        <Card title="Upcoming">Events and reminders arrive in M6.</Card>
        <Card title="Latest notes">Notes arrive in M2.</Card>
      </div>
    </>
  );
}
