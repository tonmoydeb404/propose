"use client";

import { Button } from "@/components/ui/button";
import quotesData from "@/data/quotes.json";
import Image from "next/image";
import { useState } from "react";

const { qoutes: quotes, propose } = quotesData;

// a small, real slice of the anonymous reveal content, used to demo the actual flow
const demoSteps = [quotes[0], quotes[1], quotes[3], propose];

export const RevealPreview = () => {
  const [index, setIndex] = useState(0);
  const step = demoSteps[index];
  const isLast = index === demoSteps.length - 1;

  const handleContinue = () => {
    setIndex((current) => (current + 1) % demoSteps.length);
  };

  return (
    <div className="relative mx-auto mt-16 max-w-3xl">
      <div className="relative overflow-hidden rounded-[2rem] shadow-xl ring-1 ring-foreground/10">
        <div className="absolute inset-x-0 top-0 z-10 flex items-center gap-1.5 px-4 py-3">
          <span className="size-2.5 rounded-full bg-white/40" />
          <span className="size-2.5 rounded-full bg-white/40" />
          <span className="size-2.5 rounded-full bg-white/40" />
        </div>

        <div className="relative aspect-4/5 w-full sm:aspect-video">
          <Image
            src={step.image}
            alt="A preview of the reveal a recipient sees: a photo and a quote, one step at a time"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-cover object-[center_35%]"
          />
          <div
            className="absolute inset-0 bg-linear-to-t from-black/85 via-black/25 to-black/5"
            aria-hidden="true"
          />

          <div className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-4 px-6 pt-14 pb-8 text-center sm:px-10 sm:pb-10">
            <p className="max-w-md text-lg font-semibold text-white sm:text-2xl">
              &ldquo;{step.text}&rdquo;
            </p>
            <div className="flex items-center gap-1.5" aria-hidden="true">
              {demoSteps.map((demoStep, i) => (
                <span
                  key={demoStep.id}
                  className={`h-1.5 w-6 rounded-full ${
                    i <= index ? "bg-primary" : "bg-white/25"
                  }`}
                />
              ))}
            </div>
            <Button
              size="sm"
              onClick={handleContinue}
              className="bg-primary text-primary-foreground hover:bg-primary/80"
            >
              {isLast ? "Replay" : "Continue"}
            </Button>
          </div>
        </div>
      </div>

      <p className="mt-4 text-sm text-muted-foreground">
        A real, clickable step from the anonymous reveal — your own custom page
        can use your own name, photos, and message instead.
      </p>
    </div>
  );
};
