"use client";

import { PageWizard } from "@/components/dashboard/page-wizard";
import { ProtectedLayout } from "@/components/protected-layout";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/auth-context";
import { useProposals } from "@/context/proposals-context";
import type { ProposalPage } from "@/types/proposal";
import Link from "next/link";
import { use, useEffect, useState } from "react";

export default function EditProposalPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  return (
    <ProtectedLayout>
      <EditProposalWizard id={id} />
    </ProtectedLayout>
  );
}

const EditProposalWizard = ({ id }: { id: string }) => {
  const { user } = useAuth();
  const { getPage } = useProposals();
  const [page, setPage] = useState<ProposalPage | null | undefined>(undefined);

  useEffect(() => {
    let cancelled = false;
    getPage(id).then((result) => {
      if (!cancelled) setPage(result);
    });
    return () => {
      cancelled = true;
    };
  }, [id, getPage]);

  if (page === undefined) {
    return (
      <div className="flex flex-1 items-center justify-center py-24 text-muted-foreground">
        Loading your page...
      </div>
    );
  }

  if (!page || (user && page.ownerUid !== user.uid)) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-4 py-24 text-center">
        <p className="text-lg font-medium">
          We couldn&apos;t find that page, or it isn&apos;t yours to edit.
        </p>
        <Button
          nativeButton={false}
          render={<Link href="/dashboard">Back to your pages</Link>}
        />
      </div>
    );
  }

  return <PageWizard mode="edit" page={page} />;
};
