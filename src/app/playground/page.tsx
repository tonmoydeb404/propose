"use client";

import { REVEAL_LAYOUTS } from "@/components/reveal-layouts";
import type { ProposalLayout } from "@/components/reveal-layouts/types";
import quotesData from "@/data/quotes.json";
import { genRandom } from "@/lib/gen-random";
import type { ProposalStep } from "@/types/proposal";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";

const { qoutes: steps, propose: finalStep } = quotesData as {
  qoutes: ProposalStep[];
  propose: ProposalStep;
};

const DEMO_PERSON = "Alex";

const INITIAL_STEP: ProposalStep = {
  id: "intro",
  text: "",
  subtext: "I want to tell you something",
  image: "/images/image-05.webp",
};

const isProposalLayout = (value: string | null): value is ProposalLayout =>
  Boolean(value && value in REVEAL_LAYOUTS);

export default function PlaygroundPage() {
  return (
    <Suspense>
      <PlaygroundContent />
    </Suspense>
  );
}

function PlaygroundContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const layoutParam = searchParams.get("layout");
  const layout = isProposalLayout(layoutParam) ? layoutParam : "classic";

  const [shownSteps, setShownSteps] = useState<ProposalStep[]>([]);
  const [currentStep, setCurrentStep] = useState<ProposalStep>(INITIAL_STEP);

  const handleContinue = () => {
    const nextStep =
      shownSteps.length >= steps.length
        ? finalStep
        : genRandom(steps, shownSteps);
    setCurrentStep(nextStep);
    setShownSteps((prev) => [...prev, nextStep]);
  };

  const handleReset = () => {
    setShownSteps([]);
    setCurrentStep(INITIAL_STEP);
  };

  const handleSelectLayout = (next: ProposalLayout) => {
    router.replace(`/playground?layout=${next}`, { scroll: false });
    handleReset();
  };

  const Layout = REVEAL_LAYOUTS[layout].component;
  const isFinished = currentStep.id === "finished";

  return (
    <div className="flex flex-1 flex-col">
      <div className="fixed top-4 right-4 z-50 flex items-center gap-2 rounded-full border border-border bg-background/95 p-1.5 shadow-xs backdrop-blur">
        <select
          value={layout}
          onChange={(e) => handleSelectLayout(e.target.value as ProposalLayout)}
          className="rounded-full bg-transparent px-3 py-1.5 text-sm font-semibold outline-none"
        >
          {(Object.keys(REVEAL_LAYOUTS) as ProposalLayout[]).map((key) => (
            <option key={key} value={key}>
              {REVEAL_LAYOUTS[key].label}
            </option>
          ))}
        </select>
      </div>

      <Layout
        person={DEMO_PERSON}
        currentStep={currentStep}
        shownSteps={shownSteps}
        isFinished={isFinished}
        onContinue={handleContinue}
      />
    </div>
  );
}
