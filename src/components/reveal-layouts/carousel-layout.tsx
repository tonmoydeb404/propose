"use client";

import type { RevealLayoutProps } from "@/components/reveal-layouts/types";
import { Button } from "@/components/ui/button";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";

// photo-card carousel, echoes the landing page's reveal-preview: image + scrim + progress dots
export const CarouselLayout = ({
  person,
  currentStep,
  shownSteps,
  isFinished,
  onContinue,
}: RevealLayoutProps) => {
  const dotCount = Math.max(shownSteps.length, 1);

  return (
    <main className="flex flex-1 items-center justify-center px-4 py-12 sm:px-6">
      <motion.div
        className="relative w-full max-w-md"
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <div
          className="absolute inset-0 translate-x-3 translate-y-2 rotate-3 rounded-[2rem] bg-secondary"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 -translate-x-2 translate-y-4 -rotate-2 rounded-[2rem] bg-card ring-1 ring-foreground/10"
          aria-hidden="true"
        />

        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={currentStep.id}
            className="relative overflow-hidden rounded-[2rem] shadow-xl ring-1 ring-foreground/10"
            initial={{ opacity: 0, scale: 0.92, y: 32, rotate: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: -32, rotate: -6 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
          >
            <div className="relative aspect-4/5 w-full">
              <Image
                src={currentStep.image}
                alt=""
                fill
                priority
                sizes="(max-width: 640px) 100vw, 448px"
                className="object-cover"
              />
              <div
                className="absolute inset-0 bg-linear-to-t from-black/85 via-black/25 to-black/5"
                aria-hidden="true"
              />

              <div className="absolute inset-x-0 top-0 px-6 pt-6 text-center">
                <p className="text-sm font-semibold text-white/90">
                  Hey <b>{person}</b>
                </p>
              </div>

              <div className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-4 px-6 pt-14 pb-8 text-center">
                <p className="max-w-md text-lg font-semibold text-white sm:text-xl">
                  &ldquo;{currentStep.text || currentStep.subtext}&rdquo;
                </p>

                <div className="flex items-center gap-1.5" aria-hidden="true">
                  {Array.from({ length: dotCount }).map((_, i) => (
                    <span
                      key={i}
                      className={`h-1.5 w-6 rounded-full ${
                        i < shownSteps.length ? "bg-primary" : "bg-white/25"
                      }`}
                    />
                  ))}
                </div>

                {!isFinished && (
                  <Button
                    size="sm"
                    onClick={onContinue}
                    className="bg-primary text-primary-foreground hover:bg-primary/80"
                  >
                    {shownSteps.length ? "Continue" : "Start"}
                  </Button>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </main>
  );
};
