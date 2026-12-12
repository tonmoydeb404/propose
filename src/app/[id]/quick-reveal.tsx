"use client";

import { viewForAnswer } from "@/components/reveal/initial-view";
import { RevealExperience } from "@/components/reveal/reveal-experience";
import type { ProposalAnswerValue, ProposalContent } from "@/types/proposal";
import { useSyncExternalStore } from "react";

const noop = () => () => {};

// quick links have no database row, so the answer is remembered on their device
export const QuickReveal = ({
  slug,
  content,
}: {
  slug: string;
  content: ProposalContent;
}) => {
  const key = `propose:answer:${slug.toLowerCase()}`;
  const stored = useSyncExternalStore(
    noop,
    () => {
      try {
        const value = localStorage.getItem(key);
        return value === "yes" || value === "later" ? value : null;
      } catch {
        return null;
      }
    },
    () => null,
  );

  const handleAnswer = (value: ProposalAnswerValue) => {
    try {
      if (localStorage.getItem(key) !== "yes") localStorage.setItem(key, value);
    } catch {}
  };

  return (
    // remounts once after hydration when a saved answer is found
    <RevealExperience
      key={stored ?? "new"}
      content={content}
      onAnswer={handleAnswer}
      initialView={viewForAnswer(stored)}
    />
  );
};
