"use client";

import type { RevealView } from "@/components/reveal/types";
import { THEMES } from "@/components/reveal/themes";
import { useReveal } from "@/components/reveal/use-reveal";
import { toReplyHref, withFallbacks } from "@/lib/content";
import type { ProposalAnswerValue, ProposalContent } from "@/types/proposal";
import { useEffect, useMemo } from "react";

// the real, full-screen recipient experience (quick links and custom pages alike)
export const RevealExperience = ({
  content,
  onAnswer,
  initialView,
}: {
  content: ProposalContent;
  onAnswer?: (answer: ProposalAnswerValue) => void;
  initialView?: RevealView;
}) => {
  const resolved = useMemo(() => withFallbacks(content), [content]);
  const { view, next, answer, replay } = useReveal(
    resolved.steps.length,
    initialView,
  );
  const Theme = THEMES[resolved.theme].component;

  // warm the cache so every photo is already there when its moment arrives
  useEffect(() => {
    [...resolved.steps.map((s) => s.image), resolved.finale.image].forEach(
      (src) => {
        const img = new window.Image();
        img.src = src;
      },
    );
  }, [resolved]);

  const handleAnswer = (value: ProposalAnswerValue) => {
    answer(value);
    onAnswer?.(value);
  };

  return (
    <main className="h-dvh w-full">
      <Theme
        content={resolved}
        view={view}
        onNext={next}
        onAnswer={handleAnswer}
        onReplay={replay}
        replyHref={toReplyHref(resolved.replyUrl)}
        mode="live"
      />
    </main>
  );
};
