"use client";

import { viewForAnswer } from "@/components/reveal/initial-view";
import { RevealExperience } from "@/components/reveal/reveal-experience";
import { useAuth } from "@/context/auth-context";
import { recordAnswer } from "@/lib/proposals";
import type { ProposalAnswerValue, ProposalContent } from "@/types/proposal";
import { useRef } from "react";

export const CustomReveal = ({
  pageId,
  ownerUid,
  content,
  answer,
}: {
  pageId: string;
  ownerUid: string;
  content: ProposalContent;
  answer: ProposalAnswerValue | null;
}) => {
  const { user } = useAuth();
  const saved = useRef(answer);

  const handleAnswer = (value: ProposalAnswerValue) => {
    // the creator testing their own link shouldn't mark it as answered
    if (user?.uid === ownerUid) return;
    // a yes is final: watching again and tapping "I need a moment" won't undo it
    if (saved.current === "yes" || saved.current === value) return;
    saved.current = value;
    recordAnswer(pageId, value).catch(() => {});
  };

  return (
    <RevealExperience
      content={content}
      onAnswer={handleAnswer}
      initialView={viewForAnswer(answer)}
    />
  );
};
