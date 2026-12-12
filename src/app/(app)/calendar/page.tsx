import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export default function CalendarPage() {
  return (
    <>
      <PageHeader title="Calendar" actions={<Button disabled>New event</Button>} />
      <Card>No events yet. The calendar arrives in M6.</Card>
    </>
  );
}
