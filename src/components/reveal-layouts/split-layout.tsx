"use client";

import type { RevealLayoutProps } from "@/components/reveal-layouts/types";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";

// gallery split: framed photo on one side, a fading story trail building toward the current line
export const SplitLayout = ({
  person,
  currentStep,
  shownSteps,
  isFinished,
  onContinue,
}: RevealLayoutProps) => {
  const history = shownSteps.slice(0, -1).slice(-3);

  return (
    <main className="flex flex-1 flex-col md:flex-row">
      <div className="relative h-64 w-full overflow-hidden md:h-auto md:w-1/2">
        <AnimatePresence>
          <motion.div
            key={currentStep.image}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.08 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
          >
            <Image
              src={currentStep.image}
              alt=""
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex w-full flex-col justify-center px-6 py-12 md:w-1/2 md:px-16">
        <motion.div
          layout
          transition={{ duration: 0.45, ease: "easeInOut" }}
          className="mx-auto flex w-full max-w-md flex-col gap-6"
        >
          <h1 className="text-3xl font-extrabold sm:text-4xl">Hey, {person}</h1>

          <motion.div
            layout
            transition={{ duration: 0.45, ease: "easeInOut" }}
            className="flex min-h-48 flex-col justify-end gap-2 sm:min-h-56"
          >
            <AnimatePresence initial={false}>
              {history.map((step, i) => (
                <motion.p
                  key={step.id}
                  layout
                  initial={{ opacity: 0, y: 8 }}
                  animate={{
                    opacity: i === history.length - 1 ? 0.8 : 0.4,
                    y: 0,
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className={cn(
                    "text-muted-foreground",
                    i === history.length - 1 ? "text-base" : "text-sm",
                  )}
                >
                  {step.text}
                </motion.p>
              ))}
            </AnimatePresence>

            <AnimatePresence mode="wait">
              <motion.p
                key={currentStep.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className="text-2xl font-bold text-balance"
              >
                {currentStep.text || currentStep.subtext}
              </motion.p>
            </AnimatePresence>
          </motion.div>

          {!isFinished && (
            <Button size="lg" className="self-start" onClick={onContinue}>
              {shownSteps.length ? "Keep going" : "Begin"}
            </Button>
          )}
        </motion.div>
      </div>
    </main>
  );
};
