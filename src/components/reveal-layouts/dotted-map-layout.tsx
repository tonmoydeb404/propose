"use client";

import type { RevealLayoutProps } from "@/components/reveal-layouts/types";
import { Button } from "@/components/ui/button";
import { DottedMap, type Marker } from "@/components/ui/dotted-map";
import { AnimatePresence, motion } from "framer-motion";

// top/bottom bands stay clear of the centered copy and survive edge cropping on any aspect ratio
const STEP_SPOTS = [
  { lat: 56, lng: -108 },
  { lat: 56, lng: -36 },
  { lat: 56, lng: 36 },
  { lat: 56, lng: 108 },
  { lat: -56, lng: -108 },
  { lat: -56, lng: -36 },
  { lat: -56, lng: 36 },
  { lat: -56, lng: 108 },
];

type StepMarker = Marker & { overlay: { label: string } };

// the whole screen is the world; each reveal drops a numbered pin somewhere on it
export const DottedMapLayout = ({
  person,
  currentStep,
  shownSteps,
  isFinished,
  onContinue,
}: RevealLayoutProps) => {
  const dotCount = Math.max(shownSteps.length, 1);
  const markers: StepMarker[] = shownSteps.map((step, i) => {
    const isLatest = i === shownSteps.length - 1;
    return {
      ...STEP_SPOTS[i % STEP_SPOTS.length],
      size: isLatest ? 1.3 : 0.7,
      pulse: isLatest,
      overlay: { label: String(i + 1) },
    };
  });

  return (
    <main className="relative flex flex-1 items-center justify-center overflow-hidden bg-background">
      <DottedMap<StepMarker>
        className="absolute inset-0 h-full w-full text-foreground/35"
        preserveAspectRatio="xMidYMid slice"
        dotRadius={0.35}
        markerColor="var(--color-primary)"
        markers={markers}
        renderMarkerOverlay={({ marker, x, y, r }) => (
          <text
            x={x}
            y={y - r - 1}
            textAnchor="middle"
            fontSize={3}
            fontWeight={700}
            fill="var(--color-primary)"
            className="pointer-events-none"
          >
            {marker.overlay.label}
          </text>
        )}
      />
      <div
        className="absolute inset-0 bg-linear-to-t from-background via-background/70 to-background/30"
        aria-hidden="true"
      />

      <div className="relative z-10 flex w-full max-w-lg flex-col items-center gap-6 px-6 text-center">
        <h1 className="text-3xl font-extrabold sm:text-4xl">Hey, {person}</h1>

        <AnimatePresence mode="wait">
          <motion.p
            key={currentStep.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="min-h-24 text-xl font-semibold text-balance sm:text-2xl"
          >
            {currentStep.text || currentStep.subtext}
          </motion.p>
        </AnimatePresence>

        <div className="flex items-center gap-1.5" aria-hidden="true">
          {Array.from({ length: dotCount }).map((_, i) => (
            <span
              key={i}
              className={`h-1.5 w-6 rounded-full ${
                i < shownSteps.length ? "bg-primary" : "bg-foreground/15"
              }`}
            />
          ))}
        </div>

        {!isFinished && (
          <Button size="lg" onClick={onContinue}>
            {shownSteps.length ? "Keep going" : "Begin"}
          </Button>
        )}
      </div>
    </main>
  );
};
