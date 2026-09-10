"use client";

import type { RevealLayoutProps } from "@/components/reveal-layouts/types";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

// classic parametric heart curve, sampled finely for the drawn route
const HEART_VIEWBOX = "-18 -20 36 38";

const heartXY = (t: number) => {
  const x = 16 * Math.sin(t) ** 3;
  const y =
    13 * Math.cos(t) -
    5 * Math.cos(2 * t) -
    2 * Math.cos(3 * t) -
    Math.cos(4 * t);
  return { x, y: -y };
};

const HEART_PATH_D = Array.from({ length: 121 }, (_, i) => {
  const { x, y } = heartXY((i / 120) * Math.PI * 2);
  return `${i === 0 ? "M" : "L"}${x.toFixed(3)},${y.toFixed(3)}`;
}).join(" ");

// spreads however many nodes exist evenly across the whole loop, so the heart is always fully justified
const heartSlotPosition = (index: number, total: number) => {
  const { x, y } = heartXY((index / Math.max(total, 1)) * Math.PI * 2);
  const leftPct = ((x + 18) / 36) * 100;
  const topPct = ((y + 20) / 38) * 100;
  return {
    left: `${leftPct.toFixed(3)}%`,
    top: `${topPct.toFixed(3)}%`,
    leftPct,
    topPct,
  };
};

// a rounded closed curve through arbitrary points: each point becomes a bezier control,
// the curve itself passes through the midpoints, so the shape stays smooth as points are added
const smoothClosedPath = (points: { x: number; y: number }[]) => {
  const n = points.length;
  const mid = (a: { x: number; y: number }, b: { x: number; y: number }) => ({
    x: (a.x + b.x) / 2,
    y: (a.y + b.y) / 2,
  });
  const start = mid(points[n - 1], points[0]);
  let d = `M${start.x.toFixed(3)},${start.y.toFixed(3)}`;
  for (let i = 0; i < n; i++) {
    const next = points[(i + 1) % n];
    const m = mid(points[i], next);
    d += ` Q${points[i].x.toFixed(3)},${points[i].y.toFixed(3)} ${m.x.toFixed(3)},${m.y.toFixed(3)}`;
  }
  return `${d} Z`;
};

// every revealed message drops a pin evenly around a heart-shaped route, opened like a sticky note
export const PlayfulLayout = ({
  person,
  currentStep,
  shownSteps,
  isFinished,
  onContinue,
}: RevealLayoutProps) => {
  const nodes = shownSteps.length ? shownSteps : [currentStep];
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <main className="relative flex flex-1 items-center justify-center overflow-hidden bg-background px-6 py-16">
      <span
        className="animate-float-soft absolute top-14 left-8 size-6 rotate-12 rounded-md bg-primary sm:left-24"
        aria-hidden="true"
      />
      <span
        className="animate-float-soft absolute top-24 right-10 size-5 rounded-full bg-secondary [animation-delay:1.2s] sm:right-28"
        aria-hidden="true"
      />
      <span
        className="animate-float-soft absolute bottom-28 left-12 size-4 rounded-full bg-primary/50 [animation-delay:2.1s] sm:left-32"
        aria-hidden="true"
      />
      <span
        className="animate-float-soft absolute right-14 bottom-20 size-7 -rotate-12 rounded-md bg-secondary [animation-delay:0.6s] sm:right-36"
        aria-hidden="true"
      />

      <motion.div
        layout
        transition={{ duration: 0.45, ease: "easeInOut" }}
        className="relative z-10 flex w-full max-w-md flex-col items-center gap-8"
      >
        <h1 className="text-center text-2xl font-extrabold">Hey, {person}!</h1>
        <p className="-mt-6 text-sm text-muted-foreground">
          Hover a pin to read it
        </p>

        <div className="relative aspect-square w-full max-w-80 sm:max-w-96">
          <svg
            viewBox={HEART_VIEWBOX}
            preserveAspectRatio="none"
            className="absolute inset-0 size-full"
            aria-hidden="true"
          >
            <path
              d={HEART_PATH_D}
              fill="none"
              stroke="var(--color-primary)"
              strokeOpacity="0.15"
              strokeWidth="0.5"
              strokeLinecap="round"
            />
            {nodes.length > 2 && (
              <motion.path
                key={nodes.length}
                d={smoothClosedPath(
                  nodes.map((_, i) =>
                    heartXY((i / nodes.length) * Math.PI * 2),
                  ),
                )}
                fill="none"
                stroke="var(--color-primary)"
                strokeOpacity="0.9"
                strokeWidth="0.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength={1}
                initial={{ strokeDashoffset: 1 }}
                animate={{ strokeDashoffset: 0 }}
                strokeDasharray="1 1"
                transition={{ duration: 0.5, ease: "easeInOut" }}
              />
            )}
          </svg>

          {nodes.map((step, i) => {
            const isLast = i === nodes.length - 1;
            const isOpen = openId ? openId === step.id : isLast;
            const { left, top, leftPct, topPct } = heartSlotPosition(
              i,
              nodes.length,
            );
            const openBelow = topPct < 35;
            const openStart = leftPct < 25;
            const openEnd = leftPct > 75;
            return (
              <motion.div
                key={step.id}
                layout
                initial={{ opacity: 0, scale: 0.4 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", stiffness: 280, damping: 18 }}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left, top }}
              >
                <div
                  className="relative flex flex-col items-center"
                  onMouseEnter={() => setOpenId(step.id)}
                  onMouseLeave={() => setOpenId(null)}
                >
                  <button type="button" style={{ transform: "rotate(-45deg)" }}>
                    <div
                      className={cn(
                        "relative flex items-center justify-center overflow-hidden shadow-lg",
                        isLast
                          ? "size-16 bg-primary"
                          : "size-9 bg-card ring-2 ring-border",
                      )}
                      style={{ borderRadius: "50% 50% 50% 0" }}
                    >
                      <div
                        className="relative overflow-hidden rounded-full"
                        style={{
                          transform: "rotate(45deg)",
                          width: isLast ? "3.25rem" : "1.75rem",
                          height: isLast ? "3.25rem" : "1.75rem",
                        }}
                      >
                        <Image
                          src={step.image}
                          alt=""
                          fill
                          priority={isLast}
                          sizes="64px"
                          className="object-cover"
                        />
                      </div>
                    </div>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{
                          opacity: 0,
                          scale: 0.7,
                          rotate: -8,
                          y: openBelow ? 6 : -6,
                        }}
                        animate={{ opacity: 1, scale: 1, rotate: -3, y: 0 }}
                        exit={{ opacity: 0, scale: 0.7, rotate: 8 }}
                        transition={{
                          type: "spring",
                          stiffness: 320,
                          damping: 20,
                        }}
                        className={cn(
                          "absolute z-20 w-36 rounded-sm bg-secondary px-3 py-2 text-center text-xs font-bold text-secondary-foreground shadow-lg",
                          openBelow ? "top-full mt-3" : "bottom-full mb-3",
                          openStart && "left-0",
                          openEnd && "right-0",
                          !openStart && !openEnd && "left-1/2 -translate-x-1/2",
                        )}
                      >
                        {step.text || step.subtext}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>

        {!isFinished && (
          <motion.div
            whileHover={{ rotate: [0, -4, 4, 0] }}
            whileTap={{ scale: 0.94 }}
          >
            <Button size="lg" onClick={onContinue}>
              {shownSteps.length ? "Next stop!" : "Start the journey!"}
            </Button>
          </motion.div>
        )}
      </motion.div>
    </main>
  );
};
