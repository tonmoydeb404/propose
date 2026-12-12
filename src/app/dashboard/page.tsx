"use client";

import { PageCard } from "@/components/dashboard/page-card";
import { ProtectedLayout } from "@/components/protected-layout";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/auth-context";
import { MAX_PAGES_PER_USER } from "@/lib/limits";
import { listMyPages } from "@/lib/proposals";
import type { ProposalPage } from "@/types/proposal";
import { LogoMark } from "@/components/brand/logo";
import { Plus } from "lucide-react";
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
  const [pages, setPages] = useState<ProposalPage[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!user) return;
    let cancelled = false;
    listMyPages(user.uid)
      .then((mine) => !cancelled && setPages(mine))
      .catch(() => !cancelled && setFailed(true));
    return () => {
      cancelled = true;
    };
  }, [user]);

  const atLimit = (pages?.length ?? 0) >= MAX_PAGES_PER_USER;

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-8 px-4 py-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold">Your pages</h1>
          {pages && pages.length > 0 && (
            <p className="text-sm text-muted-foreground">
              {atLimit
                ? `That's all ${MAX_PAGES_PER_USER} — delete one to make room for a new one.`
                : `You can make ${MAX_PAGES_PER_USER - pages.length} more.`}
            </p>
          )}
        </div>
        {pages && pages.length > 0 && !atLimit && (
          <Button
            size="lg"
            nativeButton={false}
            render={
              <Link href="/create">
                <Plus />
                New page
              </Link>
            }
          />
        )}
      </div>

      {failed && (
        <p className="rounded-2xl bg-destructive/10 px-4 py-3 text-sm text-destructive">
          We couldn&apos;t load your pages. Check your connection and refresh.
        </p>
      )}

      {pages === null && !failed && (
        <div className="flex flex-1 items-center justify-center py-16 text-muted-foreground">
          Loading your pages…
        </div>
      )}

      {pages?.length === 0 && (
        <div className="mx-auto flex max-w-md flex-col items-center gap-3 rounded-3xl bg-card p-10 text-center ring-1 ring-foreground/10">
          <div className="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <LogoMark className="size-6" />
          </div>
          <p className="text-lg font-bold">Make your first page</p>
          <p className="text-sm text-muted-foreground">
            Pick a style, write what you feel, add your photos. You&apos;ll see
            it come together as you type.
          </p>
          <Button
            nativeButton={false}
            render={<Link href="/create">Let&apos;s start</Link>}
          />
        </div>
      )}

      {pages && pages.length > 0 && (
        <div className="flex flex-col gap-4">
          {pages.map((page) => (
            <PageCard key={page.id} page={page} />
          ))}
        </div>
      )}
    </main>
  );
};
