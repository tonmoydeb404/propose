import type { RevealView } from "@/components/reveal/types";
import type { ProposalAnswerValue } from "@/types/proposal";

// coming back to a page they already answered: a yes goes straight to the
// happy ending (reply button + "Watch again"); "I need a moment" goes back to
// the question so they can still say yes
export const viewForAnswer = (
  answer: ProposalAnswerValue | null | undefined,
): RevealView | undefined => {
  if (answer === "yes") return { stage: "answered", answer: "yes" };
  if (answer === "later") return { stage: "finale" };
  return undefined;
};
