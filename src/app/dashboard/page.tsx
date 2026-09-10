"use client";

import { PageCard } from "@/components/dashboard/page-card";
import { ProtectedLayout } from "@/components/protected-layout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useAuth } from "@/context/auth-context";
import { useProposals } from "@/context/proposals-context";
import { MAX_PAGES_PER_USER } from "@/lib/limits";
import type { ProposalPage } from "@/types/proposal";
import { Heart, Plus } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function DashboardPage() {
  return (
    <ProtectedLayout>
      <DashboardOverview />
    </ProtectedLayout>
  );
}

const DashboardOverview = () => {
  const { user } = useAuth();
  const { listMyPages } = useProposals();
  const [pages, setPages] = useState<ProposalPage[] | null>(null);

  useEffect(() => {
    if (!user) return;
    let cancelled = false;

    listMyPages(user.uid).then((myPages) => {
      if (!cancelled) setPages(myPages);
    });

    return () => {
      cancelled = true;
    };
  }, [user, listMyPages]);

  const handleDeleted = (id: string) => {
    setPages((current) => current?.filter((page) => page.id !== id) ?? current);
  };

  const atLimit = (pages?.length ?? 0) >= MAX_PAGES_PER_USER;

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-8 px-4 py-16">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold">Your pages</h1>
          <p className="text-sm text-muted-foreground">
            {pages
              ? `${pages.length} of ${MAX_PAGES_PER_USER} used`
              : "Loading..."}
          </p>
        </div>
        <Button
          size="lg"
          disabled={atLimit}
          nativeButton={false}
          render={
            <Link href="/dashboard/new">
              <Plus />
              New page
            </Link>
          }
        />
      </div>

      {atLimit && (
        <p className="text-sm text-muted-foreground">
          You&apos;re using all {MAX_PAGES_PER_USER} pages — delete one below to
          make room for a new one.
        </p>
      )}

      {pages === null && (
        <div className="flex flex-1 items-center justify-center py-16 text-muted-foreground">
          Loading your pages...
        </div>
      )}

      {pages?.length === 0 && (
        <Card className="mx-auto flex max-w-md flex-col items-center gap-3 p-10 text-center">
          <div className="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <Heart className="size-5" />
          </div>
          <p className="text-lg font-bold">Create your first page</p>
          <p className="text-sm text-muted-foreground">
            Write your own steps and photos, and we&apos;ll walk you through it
            — no experience needed.
          </p>
          <Button
            nativeButton={false}
            render={<Link href="/dashboard/new">Create your first page</Link>}
          />
        </Card>
      )}

      {pages && pages.length > 0 && (
        <div className="grid gap-5 sm:grid-cols-2">
          {pages.map((page) => (
            <PageCard key={page.id} page={page} onDeleted={handleDeleted} />
          ))}
        </div>
      )}
    </main>
  );
};
