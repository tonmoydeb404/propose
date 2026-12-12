import { QuickReveal } from "@/app/[id]/quick-reveal";
import {
  DEFAULT_THEME,
  isThemeId,
  nameFromSlug,
  quickContent,
} from "@/lib/content";
import type { Metadata } from "next";

const first = (value: string | string[] | undefined) =>
  Array.isArray(value) ? value[0] : value;

export async function generateMetadata({
  params,
}: PageProps<"/[id]">): Promise<Metadata> {
  const name = nameFromSlug((await params).id);
  // deliberately vague — the link preview in their chat must never spoil the surprise
  return {
    title: `${name}, someone has something to tell you 💌`,
    description: "Tap to open. Take your time.",
    robots: { index: false },
  };
}

// the no-signup quick link: /alex?theme=letter&reply=https://wa.me/...
// (?reply= is kept from v1 so old links still get their reply button)
export default async function QuickRevealPage({
  params,
  searchParams,
}: PageProps<"/[id]">) {
  const { id } = await params;
  const query = await searchParams;
  const themeParam = first(query.theme);

  const content = quickContent({
    name: nameFromSlug(id),
    theme: isThemeId(themeParam) ? themeParam : DEFAULT_THEME,
    replyUrl: first(query.reply) ?? "",
  });

  return <QuickReveal slug={id} content={content} />;
}
