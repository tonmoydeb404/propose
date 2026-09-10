"use client";

import type { RevealLayoutProps } from "@/components/reveal-layouts/types";
import { BentoGrid } from "@/components/ui/bento-grid";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";

// a growing mosaic of moments, the newest tile always the biggest
export const BentoLayout = ({
  person,
  shownSteps,
  isFinished,
  onContinue,
}: RevealLayoutProps) => {
  return (
    <main className="flex flex-1 flex-col items-center gap-8 overflow-y-auto px-6 py-12 sm:px-10">
      <h1 className="text-center text-3xl font-extrabold sm:text-4xl">
        Hey, {person}
      </h1>

      <BentoGrid className="mx-auto grid-cols-2 auto-rows-[9rem] w-full max-w-3xl gap-3 sm:grid-cols-3 sm:auto-rows-[10rem]">
        <AnimatePresence initial={false}>
          {shownSteps.map((step, i) => {
            const isNewest = i === shownSteps.length - 1;
            return (
              <motion.div
                key={step.id}
                layout
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className={cn(
                  "relative overflow-hidden rounded-2xl ring-1 ring-foreground/10",
                  isNewest ? "col-span-2 row-span-2" : "col-span-1 row-span-1",
                )}
              >
                <Image
                  src={step.image}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 50vw, 33vw"
                  className="object-cover"
                />
                <div
                  className="absolute inset-0 bg-linear-to-t from-black/80 via-black/10 to-transparent"
                  aria-hidden="true"
                />
                <p className="absolute inset-x-0 bottom-0 p-3 text-sm font-semibold text-white text-balance">
                  {step.text || step.subtext}
                </p>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </BentoGrid>

      {!isFinished && (
        <Button size="lg" onClick={onContinue}>
          {shownSteps.length ? "Keep going" : "Begin"}
        </Button>
      )}
    </main>
  );
};
