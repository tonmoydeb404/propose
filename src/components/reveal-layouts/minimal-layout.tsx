"use client";

import type { RevealLayoutProps } from "@/components/reveal-layouts/types";
import { Button } from "@/components/ui/button";
import { AnimatePresence, motion } from "framer-motion";

// no photo, no card: quiet paper and one large line of type doing all the work
export const MinimalLayout = ({
  person,
  currentStep,
  shownSteps,
  isFinished,
  onContinue,
}: RevealLayoutProps) => {
  return (
    <main className="flex flex-1 items-center justify-center bg-background px-6 py-16">
      <div className="flex w-full max-w-lg flex-col items-center gap-8 text-center">
        <motion.div
          layout
          transition={{ duration: 0.45, ease: "easeInOut" }}
          className="flex min-h-32 items-center justify-center sm:min-h-40"
        >
          <AnimatePresence mode="wait">
            <motion.p
              key={currentStep.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="text-3xl font-extrabold text-balance sm:text-4xl"
            >
              Hey {person}, {currentStep.text || currentStep.subtext}
            </motion.p>
          </AnimatePresence>
        </motion.div>

        <div className="h-px w-16 bg-border" aria-hidden="true" />

        {!isFinished && (
          <Button size="lg" onClick={onContinue}>
            {shownSteps.length ? "Keep going" : "Begin"}
          </Button>
        )}
      </div>
    </main>
  );
};
