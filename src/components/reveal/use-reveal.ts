"use client";

import type { RevealView } from "@/components/reveal/types";
import type { ProposalAnswerValue } from "@/types/proposal";
import { useCallback, useState } from "react";

export const nextView = (view: RevealView, stepCount: number): RevealView => {
  if (view.stage === "intro")
    return stepCount > 0 ? { stage: "step", index: 0 } : { stage: "finale" };
  if (view.stage === "step")
    return view.index + 1 < stepCount
      ? { stage: "step", index: view.index + 1 }
      : { stage: "finale" };
  return view;
};

// keeps a view valid when the editor removes steps underneath it
export const clampView = (view: RevealView, stepCount: number): RevealView => {
  if (view.stage !== "step") return view;
  if (stepCount === 0) return { stage: "finale" };
  return view.index >= stepCount
    ? { stage: "step", index: stepCount - 1 }
    : view;
};

export const useReveal = (
  stepCount: number,
  initial: RevealView = { stage: "intro" },
) => {
  const [rawView, setView] = useState<RevealView>(initial);
  const view = clampView(rawView, stepCount);

  const next = useCallback(
    () =>
      setView((current) => nextView(clampView(current, stepCount), stepCount)),
    [stepCount],
  );
  const answer = useCallback(
    (value: ProposalAnswerValue) =>
      setView({ stage: "answered", answer: value }),
    [],
  );
  const replay = useCallback(() => setView({ stage: "intro" }), []);

  return { view, setView, next, answer, replay };
};
