"use client";

import type { RevealLayoutProps } from "@/components/reveal-layouts/types";
import { AnimatedList } from "@/components/ui/animated-list";
import { Button } from "@/components/ui/button";
import Image from "next/image";

// a feed of reveals stacking up, each one sliding in like a notification
export const AnimatedListLayout = ({
  person,
  shownSteps,
  isFinished,
  onContinue,
}: RevealLayoutProps) => {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-8 overflow-hidden px-6 py-12">
      <h1 className="text-center text-3xl font-extrabold sm:text-4xl">
        Hey, {person}
      </h1>

      <AnimatedList
        key={shownSteps.length}
        delay={450}
        className="w-full max-w-md"
      >
        {shownSteps.map((step) => (
          <div
            key={step.id}
            className="flex w-full items-center gap-4 rounded-2xl bg-card p-3 shadow-lg ring-1 ring-foreground/10"
          >
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl">
              <Image
                src={step.image}
                alt=""
                fill
                sizes="56px"
                className="object-cover"
              />
            </div>
            <p className="text-sm font-medium text-balance">
              {step.text || step.subtext}
            </p>
          </div>
        ))}
      </AnimatedList>

      {!isFinished && (
        <Button size="lg" onClick={onContinue}>
          {shownSteps.length ? "Keep going" : "Begin"}
        </Button>
      )}
    </main>
  );
};
