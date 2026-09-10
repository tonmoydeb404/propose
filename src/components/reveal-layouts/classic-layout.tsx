"use client";

import type { RevealLayoutProps } from "@/components/reveal-layouts/types";
import { Button } from "@/components/ui/button";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";

// cinematic full-bleed: the photo is the whole stage, copy lives in the scrim at the bottom
export const ClassicLayout = ({
  person,
  currentStep,
  shownSteps,
  isFinished,
  onContinue,
}: RevealLayoutProps) => {
  const dotCount = Math.max(shownSteps.length, 1);

  return (
    <main className="relative flex flex-1 items-end overflow-hidden">
      <AnimatePresence>
        <motion.div
          key={currentStep.image}
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.06 }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
        >
          <Image
            src={currentStep.image}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
      </AnimatePresence>
      <div
        className="absolute inset-0 bg-linear-to-t from-black/90 via-black/35 to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full px-6 pb-14 sm:px-16 sm:pb-20">
        <motion.div
          layout
          transition={{ duration: 0.45, ease: "easeInOut" }}
          className="max-w-xl"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
            >
              <h1 className="text-3xl font-extrabold text-white sm:text-5xl">
                Hey, {person}
              </h1>
              <p className="mt-4 min-h-20 text-lg text-white/90 sm:min-h-24 sm:text-xl">
                {currentStep.text || currentStep.subtext}
              </p>
            </motion.div>
          </AnimatePresence>

          <motion.div
            layout
            transition={{ duration: 0.45, ease: "easeInOut" }}
            className="mt-8 flex items-center gap-4"
          >
            <div className="flex items-center gap-1.5" aria-hidden="true">
              {Array.from({ length: dotCount }).map((_, i) => (
                <motion.span
                  key={i}
                  className="h-1.5 w-6 rounded-full bg-white/25"
                  animate={{
                    backgroundColor:
                      i < shownSteps.length
                        ? "var(--color-primary)"
                        : "rgba(255,255,255,0.25)",
                    scale: i === shownSteps.length - 1 ? 1.15 : 1,
                  }}
                  transition={{ duration: 0.3 }}
                />
              ))}
            </div>

            {!isFinished && (
              <Button size="lg" onClick={onContinue}>
                {shownSteps.length ? "Keep going" : "Begin"}
              </Button>
            )}
          </motion.div>
        </motion.div>
      </div>
    </main>
  );
};
