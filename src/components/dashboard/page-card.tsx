"use client";

import { AnswerBadge } from "@/components/dashboard/answer-badge";
import { ThemeThumbnail } from "@/components/editor/theme-picker";
import { THEMES } from "@/components/reveal/themes";
import { toContent, withFallbacks } from "@/lib/content";
import type { ProposalPage } from "@/types/proposal";
import { ChevronRight } from "lucide-react";
import Link from "next/link";

const formatDate = (millis: number) =>
  millis
    ? new Date(millis).toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "";

export const PageCard = ({ page }: { page: ProposalPage }) => (
  <div className="group relative flex items-center gap-4 rounded-3xl bg-card p-3 pr-5 ring-1 ring-foreground/10 transition hover:ring-primary/40">
    <div className="shrink-0 overflow-hidden rounded-2xl">
      <ThemeThumbnail
        content={withFallbacks(toContent(page))}
        theme={page.theme}
      />
    </div>
    <div className="flex min-w-0 flex-1 flex-col gap-2">
      <Link
        href={`/dashboard/${page.id}`}
        className="truncate text-xl font-extrabold after:absolute after:inset-0 after:rounded-3xl"
      >
        For {page.recipientName}
      </Link>
      <p className="text-sm text-muted-foreground">
        {THEMES[page.theme].label} · {page.steps.length} moment
        {page.steps.length === 1 ? "" : "s"}
        {page.createdAt ? ` · ${formatDate(page.createdAt)}` : ""}
      </p>
      <AnswerBadge answer={page.answer} className="self-start" />
    </div>
    <ChevronRight className="size-5 shrink-0 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:text-primary" />
  </div>
);
