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

// a framed photo beside (or above, on phones) the words, with the last line fading behind the new one
export const StoryTheme = ({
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
  const previous =
    view.stage === "step" && view.index > 0
      ? steps[view.index - 1].text
      : view.stage === "finale" && steps.length
        ? steps[steps.length - 1].text
        : null;

  return (
    <ThemeStage className="bg-background text-foreground">
      <div className="flex h-full flex-col @3xl:flex-row">
        <div className="relative h-[46cqh] shrink-0 p-[3cqw] pt-[max(3cqw,1.75rem)] pb-0 @3xl:h-full @3xl:w-1/2 @3xl:p-[2.5cqw]">
          <div className="relative h-full w-full overflow-hidden rounded-[clamp(1.25rem,5cqw,2.5rem)] bg-muted">
            <AnimatePresence initial={false}>
              <motion.div
                key={image}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: "easeInOut" }}
              >
                <ThemeImage
                  src={image}
                  priority={mode === "live"}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className={view.stage === "intro" ? "blur-[2px]" : undefined}
                />
              </motion.div>
            </AnimatePresence>
            <div className="absolute inset-x-0 top-0 p-[4cqw] @3xl:p-[2cqw]">
              <StoryProgress view={view} stepCount={steps.length} tone="dark" />
            </div>
          </div>
        </div>

        <div className="flex min-h-0 flex-1 flex-col justify-center overflow-y-auto px-[8cqw] py-[4cqh] @3xl:px-[6cqw]">
          <AnimatePresence mode="wait">
            <motion.div
              key={viewKey(view)}
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -18 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto flex w-full max-w-lg flex-col gap-[2.5cqh]"
            >
              {view.stage === "intro" && (
                <>
                  <h1 className="text-[clamp(2rem,9cqw,3.5rem)] leading-[1.05] font-extrabold text-balance @3xl:text-[clamp(2rem,5cqw,3.75rem)]">
                    Hey {recipientName},
                  </h1>
                  <p className="text-[clamp(1.05rem,4.6cqw,1.4rem)] text-muted-foreground text-balance @3xl:text-[clamp(1.05rem,2.2cqw,1.5rem)]">
                    {content.intro}
                  </p>
                  {senderName && (
                    <p className="text-muted-foreground">— {senderName}</p>
                  )}
                  <NextButton onClick={onNext} className="self-start">
                    {nextLabel(view, steps.length)}
                  </NextButton>
                </>
              )}

              {view.stage === "step" && (
                <>
                  {previous && (
                    <p className="line-clamp-2 text-sm text-muted-foreground/70 italic">
                      {previous}
                    </p>
                  )}
                  <p className="text-[clamp(1.35rem,6.2cqw,2.25rem)] leading-snug font-bold text-balance @3xl:text-[clamp(1.35rem,3cqw,2.5rem)]">
                    {steps[view.index].text}
                  </p>
                  <NextButton onClick={onNext} className="self-start">
                    {nextLabel(view, steps.length)}
                  </NextButton>
                </>
              )}

              {view.stage === "finale" && (
                <>
                  {finale.message && (
                    <p className="text-[clamp(1rem,4.2cqw,1.25rem)] text-muted-foreground @3xl:text-[clamp(1rem,1.8cqw,1.3rem)]">
                      {finale.message}
                    </p>
                  )}
                  <h1 className="text-[clamp(1.9rem,8.5cqw,3.25rem)] leading-[1.08] font-extrabold text-balance text-primary @3xl:text-[clamp(1.9rem,4.4cqw,3.75rem)]">
                    {finale.question}
                  </h1>
                  <FinaleActions
                    onAnswer={onAnswer}
                    className="justify-start"
                  />
                </>
              )}

              {view.stage === "answered" && (
                <>
                  <h1 className="text-[clamp(1.9rem,8.5cqw,3.25rem)] leading-[1.08] font-extrabold text-balance @3xl:text-[clamp(1.9rem,4.4cqw,3.75rem)]">
                    {answeredCopy(view.answer, senderName).title}
                  </h1>
                  <p className="text-lg text-muted-foreground">
                    {answeredCopy(view.answer, senderName).body}
                  </p>
                  <AnsweredActions
                    replyHref={replyHref}
                    senderName={senderName}
                    onReplay={onReplay}
                    className="justify-start"
                  />
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {view.stage === "answered" && view.answer === "yes" && <Celebration />}
    </ThemeStage>
  );
};
