"use client";

import type { RevealLayoutProps } from "@/components/reveal-layouts/types";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";

const NOTE_COLORS = [
  "bg-yellow-200",
  "bg-pink-200",
  "bg-sky-200",
  "bg-lime-200",
  "bg-orange-200",
  "bg-violet-200",
];

const NOTE_SPOTS = [
  "left-[4%] top-[10%] -rotate-6",
  "right-[5%] top-[14%] rotate-3",
  "left-[8%] bottom-[16%] rotate-2",
  "right-[6%] bottom-[12%] -rotate-3",
  "left-[15%] top-[52%] rotate-6",
  "right-[16%] top-[48%] -rotate-2",
];

// a corkboard: earlier reveals pinned around the edges, the newest note held front and center
export const StickyNotesLayout = ({
  person,
  currentStep,
  shownSteps,
  isFinished,
  onContinue,
}: RevealLayoutProps) => {
  const history = shownSteps.slice(0, -1).slice(-NOTE_SPOTS.length);

  return (
    <main className="relative flex flex-1 items-center justify-center overflow-hidden bg-amber-50 px-6 py-12">
      {history.map((step, i) => (
        <div
          key={step.id}
          className={cn(
            "absolute hidden w-40 rounded-sm p-3 text-sm font-medium text-neutral-800 shadow-md sm:block",
            NOTE_COLORS[i % NOTE_COLORS.length],
            NOTE_SPOTS[i % NOTE_SPOTS.length],
          )}
        >
          {step.text || step.subtext}
        </div>
      ))}

      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep.id}
          initial={{ opacity: 0, y: 20, rotate: -8, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, rotate: -2, scale: 1 }}
          exit={{ opacity: 0, y: -20, rotate: 8, scale: 0.9 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          className="relative z-10 flex w-72 flex-col gap-4 rounded-sm bg-yellow-100 p-6 text-center shadow-xl sm:w-80"
        >
          <h1 className="text-lg font-extrabold text-neutral-900">
            Hey, {person}
          </h1>
          <p className="text-lg font-semibold text-balance text-neutral-800">
            {currentStep.text || currentStep.subtext}
          </p>

          {!isFinished && (
            <Button size="sm" className="mx-auto" onClick={onContinue}>
              {shownSteps.length ? "Keep going" : "Begin"}
            </Button>
          )}
        </motion.div>
      </AnimatePresence>
    </main>
  );
};
