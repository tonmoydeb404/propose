import { CustomReveal } from "@/app/p/[id]/custom-reveal";
import { toContent } from "@/lib/content";
import { getPublicPage } from "@/lib/firestore-rest";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export async function generateMetadata({
  params,
}: PageProps<"/p/[id]">): Promise<Metadata> {
  const page = await getPublicPage((await params).id);
  if (!page) return { title: "Propose" };
  // no photos or words in the preview card: it would spoil the reveal
  return {
    title: `${page.recipientName}, ${page.senderName || "someone"} has something to tell you 💌`,
    description: "Tap to open. Take your time.",
    robots: { index: false },
  };
}

export default async function CustomRevealPage({
  params,
}: PageProps<"/p/[id]">) {
  const { id } = await params;
  const page = await getPublicPage(id);
  if (!page) notFound();

  return (
    <CustomReveal
      pageId={page.id}
      ownerUid={page.ownerUid}
      content={toContent(page)}
      answer={page.answer?.value ?? null}
    />
  );
}
