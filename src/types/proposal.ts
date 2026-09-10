export type ProposalStep = {
  id: string;
  text: string;
  subtext?: string;
  image: string;
};

export type ProposalPage = {
  id: string;
  ownerUid: string;
  name: string;
  steps: ProposalStep[];
  finalStep: ProposalStep;
  createdAt: number;
  updatedAt: number;
};
