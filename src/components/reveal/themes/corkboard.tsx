"use client";

import {
  AnsweredActions,
  Celebration,
  FinaleActions,
  NextButton,
  StoryProgress,
  ThemeStage,
  answeredCopy,
  nextLabel,
  viewKey,
} from "@/components/reveal/parts";
import type { ThemeProps } from "@/components/reveal/types";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "motion/react";
import type { ReactNode } from "react";

// warm pastels only — butter, blush, peach, lilac — so the board stays in the same family as the brand
const NOTE_COLORS = [
  "bg-[oklch(0.94_0.09_95)]",
  "bg-[oklch(0.9_0.06_15)]",
  "bg-[oklch(0.91_0.07_60)]",
  "bg-[oklch(0.9_0.05_330)]",
];

// earlier notes pinned around the edges, peeking out from behind the current one
const SPOTS = [
  "left-[2%] top-[4%] -rotate-6",
  "right-[2%] top-[8%] rotate-5",
  "left-[4%] bottom-[6%] rotate-3",
  "right-[3%] bottom-[3%] -rotate-4",
  "left-[0%] top-[40%] rotate-6",
  "right-[0%] top-[44%] -rotate-3",
];

const TILTS = [-2.5, 2, -1.5, 3];

const Pin = () => (
  <span
    className="absolute -top-2 left-1/2 size-5 -translate-x-1/2 rounded-full bg-primary shadow-[0_3px_4px_rgba(0,0,0,0.35)] ring-2 ring-white/40"
    aria-hidden="true"
  />
);

const Note = ({
  color,
  className,
  children,
}: {
  color: string;
  className?: string;
  children: ReactNode;
}) => (
  <div
    className={cn(
      "relative flex flex-col items-center justify-center p-[7%] text-center text-neutral-800 shadow-[0_14px_24px_-10px_rgba(40,20,0,0.5)]",
      color,
      className,
    )}
  >
    <Pin />
    <div className="flex max-h-full w-full flex-col items-center justify-center overflow-y-auto">
      {children}
    </div>
  </div>
);

const noteTextSize = (text: string) =>
  text.length < 70
    ? "text-[clamp(1.6rem,7.5cqw,2.4rem)]"
    : text.length < 160
      ? "text-[clamp(1.3rem,5.8cqw,1.9rem)]"
      : "text-[clamp(1.1rem,4.8cqw,1.5rem)]";

// sticky notes pinned to a corkboard, the newest one held front and center
export const CorkboardTheme = ({
  content,
  view,
  onNext,
  onAnswer,
  onReplay,
  replyHref,
}: ThemeProps) => {
  const { steps, finale, recipientName, senderName } = content;
  const shownCount =
    view.stage === "intro"
      ? 0
      : view.stage === "step"
        ? view.index
        : steps.length;
  const pinned = steps.slice(
    Math.max(0, shownCount - SPOTS.length),
    shownCount,
  );

  const colorIndex = view.stage === "step" ? view.index : steps.length;
  const tilt = TILTS[colorIndex % TILTS.length];

  return (
    <ThemeStage className="text-neutral-900">
      <div
        className="absolute inset-0 bg-[oklch(0.66_0.075_60)]"
        style={{
          backgroundImage:
            "radial-gradient(oklch(0.58 0.07 55) 1.2px, transparent 1.4px), radial-gradient(oklch(0.74 0.07 65) 1px, transparent 1.2px)",
          backgroundSize: "14px 14px, 22px 22px",
          backgroundPosition: "0 0, 7px 11px",
          boxShadow: "inset 0 0 80px rgba(60,30,0,0.35)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 flex h-full flex-col items-center px-[5cqw] pt-[max(4cqh,1.75rem)] pb-[5cqh]">
        <StoryProgress
          view={view}
          stepCount={steps.length}
          tone="dark"
          className="max-w-md"
        />

        <div className="relative w-full flex-1 py-[3cqh]">
          <AnimatePresence>
            {pinned.map((step, i) => (
              <motion.div
                key={step.id}
                className={cn(
                  "absolute w-[min(34cqw,11rem)]",
                  SPOTS[(shownCount - pinned.length + i) % SPOTS.length],
                )}
                initial={{ opacity: 0, scale: 1.3 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                aria-hidden="true"
              >
                <Note
                  color={
                    NOTE_COLORS[
                      (shownCount - pinned.length + i) % NOTE_COLORS.length
                    ]
                  }
                  className="aspect-square"
                >
                  <p className="line-clamp-4 font-hand text-[clamp(0.95rem,3.8cqw,1.25rem)] leading-tight">
                    {step.text}
                  </p>
                </Note>
              </motion.div>
            ))}
          </AnimatePresence>

          <div className="absolute inset-0 flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={viewKey(view)}
                className="w-[min(78cqw,52cqh,23rem)]"
                initial={{ opacity: 0, scale: 0.6, rotate: tilt - 12, y: 30 }}
                animate={{ opacity: 1, scale: 1, rotate: tilt, y: 0 }}
                exit={{
                  opacity: 0,
                  scale: 0.85,
                  x: 60,
                  rotate: tilt + 8,
                  transition: { duration: 0.25 },
                }}
                transition={{ type: "spring", stiffness: 190, damping: 17 }}
              >
                <Note
                  color={NOTE_COLORS[colorIndex % NOTE_COLORS.length]}
                  className="aspect-square max-h-[56cqh]"
                >
                  {view.stage === "intro" && (
                    <div className="flex flex-col gap-3 font-hand">
                      <p className="text-[clamp(2rem,9cqw,2.9rem)] leading-none font-bold">
                        Hey {recipientName},
                      </p>
                      <p className="text-[clamp(1.3rem,5.6cqw,1.8rem)] leading-tight">
                        {content.intro}
                      </p>
                      {senderName && (
                        <p className="text-[clamp(1.1rem,4.6cqw,1.4rem)] text-neutral-600">
                          — {senderName}
                        </p>
                      )}
                    </div>
                  )}

                  {view.stage === "step" && (
                    <p
                      className={cn(
                        "font-hand leading-tight",
                        noteTextSize(steps[view.index].text),
                      )}
                    >
                      {steps[view.index].text}
                    </p>
                  )}

                  {view.stage === "finale" && (
                    <div className="flex flex-col gap-3 font-hand">
                      {finale.message && (
                        <p className="text-[clamp(1.05rem,4.4cqw,1.35rem)] leading-tight text-neutral-700">
                          {finale.message}
                        </p>
                      )}
                      <p className="text-[clamp(1.8rem,8cqw,2.6rem)] leading-none font-bold text-primary">
                        {finale.question}
                      </p>
                    </div>
                  )}

                  {view.stage === "answered" && (
                    <div className="flex flex-col gap-3 font-hand">
                      <p className="text-[clamp(2rem,9cqw,2.9rem)] leading-none font-bold">
                        {view.answer === "yes" ? "yes!! ♡" : "take your time ♡"}
                      </p>
                      <p className="text-[clamp(1.2rem,5cqw,1.6rem)] leading-tight">
                        {answeredCopy(view.answer, senderName).body}
                      </p>
                    </div>
                  )}
                </Note>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="flex min-h-13 items-center justify-center">
          {(view.stage === "intro" || view.stage === "step") && (
            <NextButton tone="dark" onClick={onNext}>
              {nextLabel(view, steps.length)}
            </NextButton>
          )}
          {view.stage === "finale" && (
            <FinaleActions tone="dark" onAnswer={onAnswer} />
          )}
          {view.stage === "answered" && (
            <AnsweredActions
              tone="dark"
              replyHref={replyHref}
              senderName={senderName}
              onReplay={onReplay}
            />
          )}
        </div>
      </div>

      {view.stage === "answered" && view.answer === "yes" && <Celebration />}
    </ThemeStage>
  );
};
