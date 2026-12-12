"use client";

import {
  AnsweredActions,
  Celebration,
  FinaleActions,
  NextButton,
  StoryProgress,
  ThemeImage,
  ThemeStage,
  answeredCopy,
  nextLabel,
  viewKey,
} from "@/components/reveal/parts";
import type { ThemeProps } from "@/components/reveal/types";
import { AnimatePresence, motion } from "motion/react";

// full-bleed photos with a slow push-in, story-style progress on top, words rising from the dark
export const CinematicTheme = ({
  content,
  view,
  onNext,
  onAnswer,
  onReplay,
  replyHref,
  mode,
}: ThemeProps) => {
  const { steps, finale, recipientName, senderName } = content;
  const image =
    view.stage === "step"
      ? steps[view.index].image
      : view.stage === "intro"
        ? (steps[0]?.image ?? finale.image)
        : finale.image;

  const isIntro = view.stage === "intro";

  return (
    <ThemeStage className="bg-neutral-950 text-white">
      <AnimatePresence initial={false}>
        <motion.div
          key={image}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
        >
          <motion.div
            className="absolute inset-0"
            initial={{ scale: 1.12 }}
            animate={{ scale: 1 }}
            transition={{ duration: 9, ease: "easeOut" }}
          >
            <ThemeImage
              src={image}
              priority={mode === "live"}
              className={isIntro ? "blur-sm" : undefined}
            />
          </motion.div>
        </motion.div>
      </AnimatePresence>

      <div
        className="absolute inset-0 bg-linear-to-t from-black/90 via-black/40 to-black/30"
        aria-hidden="true"
      />

      <div className="absolute inset-x-0 top-0 z-10 px-[5cqw] pt-[max(4cqh,1.75rem)]">
        <StoryProgress view={view} stepCount={steps.length} tone="dark" />
      </div>

      <div className="relative z-10 flex h-full flex-col justify-end px-[7cqw] pt-[12cqh] pb-[8cqh] @3xl:px-[9cqw]">
        <AnimatePresence mode="wait">
          <motion.div
            key={viewKey(view)}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex max-w-2xl flex-col gap-[3cqh]"
          >
            {isIntro && (
              <>
                <p className="text-sm font-semibold tracking-[0.2em] text-white/70 uppercase">
                  For {recipientName}
                </p>
                <h1 className="text-[clamp(2.25rem,11cqw,4.5rem)] leading-[1.05] font-extrabold text-balance">
                  Hey {recipientName},
                </h1>
                <p className="text-[clamp(1.1rem,5cqw,1.6rem)] text-white/85 text-balance">
                  {content.intro}
                </p>
                {senderName && (
                  <p className="text-base text-white/60">— {senderName}</p>
                )}
                <NextButton
                  tone="dark"
                  onClick={onNext}
                  className="mt-[1cqh] self-start"
                >
                  {nextLabel(view, steps.length)}
                </NextButton>
              </>
            )}

            {view.stage === "step" && (
              <>
                <p className="text-sm font-semibold tracking-[0.2em] text-white/60 uppercase">
                  {view.index + 1} / {steps.length}
                </p>
                <p className="text-[clamp(1.5rem,7cqw,3rem)] leading-tight font-bold text-balance">
                  {steps[view.index].text}
                </p>
                <NextButton
                  tone="dark"
                  onClick={onNext}
                  className="mt-[1cqh] self-start"
                >
                  {nextLabel(view, steps.length)}
                </NextButton>
              </>
            )}

            {view.stage === "finale" && (
              <>
                {finale.message && (
                  <p className="max-h-[30cqh] overflow-y-auto text-[clamp(1rem,4.4cqw,1.35rem)] text-white/85">
                    {finale.message}
                  </p>
                )}
                <h1 className="text-[clamp(2rem,10cqw,4.25rem)] leading-[1.05] font-extrabold text-balance">
                  {finale.question}
                </h1>
                <FinaleActions
                  tone="dark"
                  onAnswer={onAnswer}
                  className="mt-[1cqh] justify-start"
                />
              </>
            )}

            {view.stage === "answered" && (
              <>
                <h1 className="text-[clamp(2rem,10cqw,4.25rem)] leading-[1.05] font-extrabold text-balance">
                  {answeredCopy(view.answer, senderName).title}
                </h1>
                <p className="text-[clamp(1.1rem,5cqw,1.5rem)] text-white/85">
                  {answeredCopy(view.answer, senderName).body}
                </p>
                <AnsweredActions
                  tone="dark"
                  replyHref={replyHref}
                  senderName={senderName}
                  onReplay={onReplay}
                  className="mt-[1cqh] justify-start"
                />
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {view.stage === "answered" && view.answer === "yes" && <Celebration />}
    </ThemeStage>
  );
};
