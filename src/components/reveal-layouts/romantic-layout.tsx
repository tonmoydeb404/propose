"use client";

import type { RevealLayoutProps } from "@/components/reveal-layouts/types";
import { Button } from "@/components/ui/button";
import { AnimatePresence, motion } from "framer-motion";
import { Heart } from "lucide-react";
import Image from "next/image";

// the tilted-polaroid, floating-blooms take — the warm, playful signature moment
export const RomanticLayout = ({
  person,
  currentStep,
  shownSteps,
  isFinished,
  onContinue,
}: RevealLayoutProps) => {
  const heartCount = Math.max(shownSteps.length, 1);

  return (
    <main className="relative flex flex-1 flex-col items-center justify-center overflow-hidden bg-linear-to-b from-secondary/70 via-background to-background px-6 py-16">
      <div
        className="animate-float-soft absolute -top-16 -left-16 size-72 rounded-full bg-primary/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="animate-float-soft absolute -right-20 bottom-0 size-80 rounded-full bg-secondary blur-3xl [animation-delay:2.5s]"
        aria-hidden="true"
      />

      <motion.div
        className="relative flex w-full max-w-sm flex-col items-center gap-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={currentStep.id}
            style={{ transformOrigin: "top center" }}
            initial={{ opacity: 0, y: -26, rotate: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, rotate: -3, scale: 1 }}
            exit={{ opacity: 0, y: -26, rotate: 8, scale: 0.95 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
          >
            <div className="animate-card-breathe relative rounded-2xl bg-card p-3 pb-8 shadow-xl ring-1 ring-foreground/10">
              <div className="relative aspect-square w-64 overflow-hidden rounded-lg">
                <Image
                  src={currentStep.image}
                  alt=""
                  fill
                  priority
                  sizes="256px"
                  className="object-cover"
                />
              </div>
              <span className="absolute -top-3 -right-3 flex size-9 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-xs">
                <Heart className="size-4 fill-current" />
              </span>
            </div>
          </motion.div>
        </AnimatePresence>

        <motion.div
          layout
          transition={{ duration: 0.45, ease: "easeInOut" }}
          className="flex flex-col items-center gap-3 text-center"
        >
          <h1 className="text-2xl font-extrabold">
            Hey <b className="text-primary">{person}</b>
          </h1>
          <AnimatePresence mode="wait">
            <motion.p
              key={currentStep.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="min-h-16 max-w-xs text-lg font-semibold text-balance sm:min-h-20"
            >
              {currentStep.text || currentStep.subtext}
            </motion.p>
          </AnimatePresence>

          <div className="flex items-center gap-1.5" aria-hidden="true">
            {Array.from({ length: heartCount }).map((_, i) => (
              <motion.div
                key={i}
                layout
                initial={false}
                animate={{
                  scale: i === shownSteps.length - 1 ? [1, 1.3, 1] : 1,
                }}
                transition={{ duration: 0.35 }}
              >
                <Heart
                  className={
                    i < shownSteps.length
                      ? "size-4 fill-primary text-primary"
                      : "size-4 text-muted-foreground/30"
                  }
                />
              </motion.div>
            ))}
          </div>

          {!isFinished && (
            <Button size="lg" onClick={onContinue} className="mt-2">
              {shownSteps.length ? "Keep going" : "Begin"}
            </Button>
          )}
        </motion.div>
      </motion.div>
    </main>
  );
};
