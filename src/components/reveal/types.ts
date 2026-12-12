import type {
  ProposalAnswerValue,
  ProposalContent,
  ThemeId,
} from "@/types/proposal";
import type { ComponentType } from "react";

// the whole recipient journey: an envelope-style intro, each step, the big question, their answer
export type RevealView =
  | { stage: "intro" }
  | { stage: "step"; index: number }
  | { stage: "finale" }
  | { stage: "answered"; answer: ProposalAnswerValue };

export type ThemeProps = {
  // already passed through withFallbacks — themes never deal with blank optional fields
  content: ProposalContent;
  view: RevealView;
  onNext: () => void;
  onAnswer: (answer: ProposalAnswerValue) => void;
  onReplay: () => void;
  replyHref: string | null;
  // "preview" renders inside the editor's phone frame: smaller, no priority image loading
  mode: "live" | "preview";
};

export type ThemeDefinition = {
  id: ThemeId;
  label: string;
  tagline: string;
  usesPhotos: boolean;
  component: ComponentType<ThemeProps>;
};
