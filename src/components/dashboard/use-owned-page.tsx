"use client";

import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/auth-context";
import { getPage } from "@/lib/proposals";
import type { ProposalPage } from "@/types/proposal";
import Link from "next/link";
import { useEffect, useState } from "react";

// loads a page and makes sure the signed-in user owns it; undefined = still loading
export const useOwnedPage = (id: string) => {
  const { user } = useAuth();
  const [page, setPage] = useState<ProposalPage | null | undefined>(undefined);

  useEffect(() => {
    let cancelled = false;
    getPage(id)
      .then((result) => !cancelled && setPage(result))
      .catch(() => !cancelled && setPage(null));
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (page && user && page.ownerUid !== user.uid)
    return { page: null, setPage };
  return { page, setPage };
};

export const PageLoading = ({
  label = "Loading your page…",
}: {
  label?: string;
}) => (
  <div className="flex flex-1 items-center justify-center py-24 text-muted-foreground">
    {label}
  </div>
);

export const PageMissing = () => (
  <div className="flex flex-1 flex-col items-center justify-center gap-4 py-24 text-center">
    <p className="text-lg font-medium">
      We couldn&apos;t find that page, or it isn&apos;t yours.
    </p>
    <Button
      nativeButton={false}
      render={<Link href="/dashboard">Back to your pages</Link>}
    />
  </div>
);
