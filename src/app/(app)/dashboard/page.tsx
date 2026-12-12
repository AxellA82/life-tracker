import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/ui/Card";

export default function DashboardPage() {
  return (
    <>
      <PageHeader title="Dashboard" />
      <div className="grid gap-4 md:grid-cols-3">
        <Card title="This month">Summary cards arrive in M4.</Card>
        <Card title="Upcoming">Events and reminders arrive in M6.</Card>
        <Card title="Latest notes">Notes arrive in M2.</Card>
      </div>
    </>
  );
}
