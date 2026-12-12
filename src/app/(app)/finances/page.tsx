import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export default function FinancesPage() {
  return (
    <>
      <PageHeader title="Finances" actions={<Button disabled>Add transaction</Button>} />
      <Card>No transactions yet. Finances arrive in M3.</Card>
    </>
  );
}
