import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export default function NotesPage() {
  return (
    <>
      <PageHeader title="Notes" actions={<Button disabled>New note</Button>} />
      <Card>No notes yet. Notes arrive in M2.</Card>
    </>
  );
}
