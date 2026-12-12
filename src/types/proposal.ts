export type ThemeId =
  "cinematic" | "story" | "polaroid" | "letter" | "corkboard";

export type ProposalStep = {
  id: string;
  text: string;
  // a gallery path (/images/...), an uploaded image (/api/img/...), a pasted https URL,
  // or — only while drafting — a data: URL that gets uploaded on publish
  image: string;
};

export type ProposalFinale = {
  question: string;
  message: string;
  image: string;
};

export type ProposalAnswerValue = "yes" | "later";

export type ProposalAnswer = {
  value: ProposalAnswerValue;
  at: number;
};

// everything a theme needs to play the reveal — shared by quick links, custom pages and the editor preview
export type ProposalContent = {
  theme: ThemeId;
  recipientName: string;
  senderName: string;
  intro: string;
  steps: ProposalStep[];
  finale: ProposalFinale;
  replyUrl: string;
};

export type ProposalPage = ProposalContent & {
  id: string;
  ownerUid: string;
  answer: ProposalAnswer | null;
  createdAt: number;
  updatedAt: number;
};
