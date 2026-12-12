"use client";

import { AnswerBadge } from "@/components/dashboard/answer-badge";
import { DeletePageButton } from "@/components/dashboard/delete-page-button";
import {
  PageLoading,
  PageMissing,
  useOwnedPage,
} from "@/components/dashboard/use-owned-page";
import { ProtectedLayout } from "@/components/protected-layout";
import { PhonePreview } from "@/components/reveal/phone-preview";
import { THEMES } from "@/components/reveal/themes";
import type { RevealView } from "@/components/reveal/types";
import { QrCodeButton } from "@/components/qr-code-button";
import { ShareActions } from "@/components/share-actions";
import { Button } from "@/components/ui/button";
import { toContent } from "@/lib/content";
import { ArrowLeft, PenLine } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useOrigin } from "@/lib/use-client";
import { use, useMemo, useState } from "react";

export default function PageDetails({
  params,
  searchParams,
}: PageProps<"/dashboard/[id]">) {
  const { id } = use(params);
  const isNew = use(searchParams).new === "1";
  return (
    <ProtectedLayout>
      <Details id={id} isNew={isNew} />
    </ProtectedLayout>
  );
}

const Details = ({ id, isNew }: { id: string; isNew: boolean }) => {
  const router = useRouter();
  const { page } = useOwnedPage(id);
  const [view, setView] = useState<RevealView>({ stage: "intro" });
  const link = `${useOrigin()}/p/${id}`;
  const content = useMemo(() => (page ? toContent(page) : null), [page]);

  if (page === undefined) return <PageLoading />;
  if (!page || !content) return <PageMissing />;

  return (
    <main className="mx-auto grid w-full max-w-5xl flex-1 gap-10 px-4 py-10 md:grid-cols-[minmax(0,1fr)_340px]">
      <div className="flex flex-col gap-6">
        <Link
          href="/dashboard"
          className="flex items-center gap-1 self-start text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Your pages
        </Link>

        <div>
          <h1 className="text-3xl font-extrabold text-balance sm:text-4xl">
            {isNew
              ? "It's ready. Now the brave part."
              : `For ${page.recipientName}`}
          </h1>
          <p className="mt-2 text-muted-foreground">
            {isNew
              ? `Send this link to ${page.recipientName}. They'll open it, tap through, and answer — and you'll see it right here.`
              : `${THEMES[page.theme].label} style · ${page.steps.length} moment${page.steps.length === 1 ? "" : "s"}`}
          </p>
        </div>

        <section className="flex flex-col gap-4 rounded-3xl bg-card p-5 ring-1 ring-foreground/10 sm:p-6">
          <p className="text-sm font-semibold">Their link</p>
          <p className="truncate rounded-2xl bg-muted px-4 py-3 font-mono text-sm">
            {link}
          </p>
          <ShareActions link={link} />
          <div>
            <QrCodeButton link={link} name={page.recipientName} />
          </div>
        </section>

        <section className="flex flex-col gap-3 rounded-3xl bg-card p-5 ring-1 ring-foreground/10 sm:p-6">
          <p className="text-sm font-semibold">Their answer</p>
          <AnswerBadge answer={page.answer} className="self-start text-sm" />
          <p className="text-sm text-muted-foreground">
            {page.answer
              ? `Answered ${new Date(page.answer.at).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" })}.`
              : "When they tap “Yes!” or “I need a moment”, it shows up here. Refresh to check."}
          </p>
        </section>

        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            nativeButton={false}
            render={
              <Link href={`/dashboard/${page.id}/edit`}>
                <PenLine />
                Edit page
              </Link>
            }
          />
          <DeletePageButton
            page={page}
            onDeleted={() => router.push("/dashboard")}
          />
        </div>
      </div>

      <aside className="flex flex-col items-center gap-3">
        <p className="text-sm font-semibold text-muted-foreground">
          What they&apos;ll see
        </p>
        <PhonePreview
          content={content}
          view={view}
          onViewChange={setView}
          className="w-full max-w-[320px]"
        />
      </aside>
    </main>
  );
};
