import { PageWizard } from "@/components/dashboard/page-wizard";
import { ProtectedLayout } from "@/components/protected-layout";

export default function NewProposalPage() {
  return (
    <ProtectedLayout>
      <PageWizard mode="create" />
    </ProtectedLayout>
  );
}
