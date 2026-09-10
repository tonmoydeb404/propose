"use client";

import type { RevealLayoutProps } from "@/components/reveal-layouts/types";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";

// a chronological log: each revealed step becomes a connected node in a growing timeline
export const TimelineLayout = ({
  person,
  currentStep,
  shownSteps,
  isFinished,
  onContinue,
}: RevealLayoutProps) => {
  const nodes = shownSteps.length ? shownSteps : [currentStep];

  return (
    <main className="flex flex-1 items-center justify-center px-6 py-16">
      <div className="flex w-full max-w-lg flex-col gap-8">
        <h1 className="text-center text-3xl font-extrabold">Hey, {person}</h1>

        <motion.div layout transition={{ duration: 0.45, ease: "easeInOut" }}>
          <AnimatePresence initial={false}>
            {nodes.map((step, i) => {
              const isLast = i === nodes.length - 1;
              return (
                <motion.div
                  key={step.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="flex items-stretch gap-4"
                >
                  <div className="flex flex-col items-center">
                    <div
                      className={cn(
                        "relative size-10 shrink-0 overflow-hidden rounded-full ring-2 ring-offset-2 ring-offset-background",
                        isLast ? "ring-primary" : "ring-border",
                      )}
                    >
                      <Image
                        src={step.image}
                        alt=""
                        fill
                        sizes="40px"
                        className="object-cover"
                      />
                    </div>
                    {!isLast && <div className="my-1 w-px flex-1 bg-border" />}
                  </div>

                  <p
                    className={cn(
                      "pb-8",
                      isLast
                        ? "text-lg font-bold text-balance"
                        : "text-sm text-muted-foreground",
                    )}
                  >
                    {step.text || step.subtext}
                  </p>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {!isFinished && (
          <motion.div layout transition={{ duration: 0.45, ease: "easeInOut" }}>
            <Button size="lg" className="mx-auto" onClick={onContinue}>
              {shownSteps.length ? "Add another memory" : "Begin"}
            </Button>
          </motion.div>
        )}
      </div>
    </main>
  );
};
