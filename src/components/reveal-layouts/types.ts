import type { ProposalStep } from "@/types/proposal";

export type RevealLayoutProps = {
  person: string;
  currentStep: ProposalStep;
  shownSteps: ProposalStep[];
  isFinished: boolean;
  onContinue: () => void;
};

export type ProposalLayout =
  | "classic"
  | "split"
  | "carousel"
  | "minimal"
  | "animated-list"
  | "bento"
  | "dotted-map"
  | "sticky-notes";
