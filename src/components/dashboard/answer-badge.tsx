import { cn } from "@/lib/utils";
import type { ProposalAnswer } from "@/types/proposal";
import { Clock, Heart, Hourglass } from "lucide-react";

export const AnswerBadge = ({
  answer,
  className,
}: {
  answer: ProposalAnswer | null;
  className?: string;
}) => (
  <span
    className={cn(
      "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold",
      answer?.value === "yes"
        ? "bg-primary text-primary-foreground"
        : answer?.value === "later"
          ? "bg-secondary text-secondary-foreground"
          : "bg-muted text-muted-foreground",
      className,
    )}
  >
    {answer?.value === "yes" ? (
      <>
        <Heart className="size-3.5 fill-current" />
        They said yes!
      </>
    ) : answer?.value === "later" ? (
      <>
        <Hourglass className="size-3.5" />
        They need a moment
      </>
    ) : (
      <>
        <Clock className="size-3.5" />
        No answer yet
      </>
    )}
  </span>
);
