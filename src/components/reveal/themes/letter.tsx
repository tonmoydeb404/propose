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
} from "@/components/reveal/parts";
import type { ThemeProps } from "@/components/reveal/types";
import { Heart } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef } from "react";

const LINE = 34;

const ink = {
  initial: { opacity: 0, y: 6, filter: "blur(4px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: { duration: 0.9, ease: "easeOut" as const },
};

const Envelope = ({
  name,
  onOpen,
  label,
}: {
  name: string;
  onOpen: () => void;
  label: string;
}) => (
  <motion.div
    key="envelope"
    className="flex flex-col items-center gap-[4cqh]"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: 40, scale: 0.9, transition: { duration: 0.45 } }}
    transition={{ duration: 0.6 }}
  >
    <button
      type="button"
      onClick={onOpen}
      aria-label={label}
      className="group relative aspect-[3/2] w-[min(82cqw,26rem)] rounded-md bg-[oklch(0.95_0.025_70)] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.55)] outline-none focus-visible:ring-4 focus-visible:ring-white/40"
    >
      <span
        className="absolute inset-x-0 top-0 h-[62%] origin-top rounded-t-md bg-[oklch(0.9_0.035_65)] transition-transform duration-500 group-hover:scale-y-[0.92]"
        style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
        aria-hidden="true"
      />
      <span
        className="absolute inset-x-0 bottom-0 h-[55%]"
        style={{
          clipPath: "polygon(0 100%, 0 0, 50% 55%, 100% 0, 100% 100%)",
          background: "oklch(0.93 0.03 68)",
        }}
        aria-hidden="true"
      />
      <span className="absolute top-[62%] left-1/2 flex aspect-square w-[16%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary shadow-md ring-4 ring-primary/25">
        <Heart className="size-1/2 fill-primary-foreground text-primary-foreground" />
      </span>
      <span className="absolute inset-x-0 bottom-[9%] text-center font-hand text-[clamp(1.4rem,6.5cqw,2.1rem)] text-neutral-700">
        For {name}
      </span>
    </button>
    <NextButton tone="dark" onClick={onOpen}>
      {label}
    </NextButton>
  </motion.div>
);

// a handwritten letter that writes itself one paragraph at a time, sealed in an envelope first
export const LetterTheme = ({
  content,
  view,
  onNext,
  onAnswer,
  onReplay,
  replyHref,
}: ThemeProps) => {
  const { steps, finale, recipientName, senderName } = content;
  const paperRef = useRef<HTMLDivElement>(null);

  const written =
    view.stage === "step"
      ? steps.slice(0, view.index + 1)
      : view.stage === "intro"
        ? []
        : steps;
  const showFinale = view.stage === "finale";

  useEffect(() => {
    const paper = paperRef.current;
    if (!paper) return;
    const id = window.setTimeout(
      () => paper.scrollTo({ top: paper.scrollHeight, behavior: "smooth" }),
      120,
    );
    return () => window.clearTimeout(id);
  }, [view]);

  return (
    <ThemeStage className="text-white">
      <div
        className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_0%,oklch(0.45_0.17_15),oklch(0.26_0.09_15))]"
        aria-hidden="true"
      />

      <div className="relative z-10 flex h-full flex-col items-center px-[5cqw] pt-[max(4cqh,1.75rem)] pb-[4cqh]">
        <StoryProgress
          view={view}
          stepCount={steps.length}
          tone="dark"
          className="max-w-md"
        />

        <div className="flex min-h-0 w-full flex-1 flex-col items-center justify-center gap-[3cqh] pt-[3cqh]">
          <AnimatePresence mode="wait">
            {view.stage === "intro" && (
              <Envelope
                name={recipientName}
                onOpen={onNext}
                label={nextLabel(view, steps.length)}
              />
            )}

            {(view.stage === "step" || view.stage === "finale") && (
              <motion.div
                key="letter"
                className="flex min-h-0 w-full flex-col items-center gap-[3cqh]"
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <div
                  ref={paperRef}
                  className="relative max-h-[68cqh] w-[min(90cqw,34rem)] overflow-y-auto rounded-sm bg-[oklch(0.985_0.012_85)] py-[34px] pr-6 pl-12 text-neutral-800 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)]"
                  style={{
                    backgroundImage: `linear-gradient(90deg, transparent 2.1rem, oklch(0.75 0.12 20 / 0.45) 2.1rem, oklch(0.75 0.12 20 / 0.45) calc(2.1rem + 1px), transparent calc(2.1rem + 1px)), repeating-linear-gradient(transparent 0 ${LINE - 1}px, oklch(0.82 0.03 240 / 0.45) ${LINE - 1}px ${LINE}px)`,
                    backgroundAttachment: "local",
                  }}
                >
                  <div
                    className="font-hand text-[clamp(1.35rem,5.6cqw,1.6rem)]"
                    style={{ lineHeight: `${LINE}px` }}
                  >
                    <p>Dear {recipientName},</p>
                    {written.map((step) => (
                      <motion.p key={step.id} className="mt-[34px]" {...ink}>
                        {step.text}
                      </motion.p>
                    ))}
                    {showFinale && (
                      <>
                        {finale.message && (
                          <motion.p className="mt-[34px]" {...ink}>
                            {finale.message}
                          </motion.p>
                        )}
                        <motion.p
                          className="mt-[34px] text-[1.25em] font-bold text-primary"
                          {...ink}
                          transition={{ ...ink.transition, delay: 0.5 }}
                        >
                          {finale.question}
                        </motion.p>
                        <motion.p
                          className="mt-[34px] text-right"
                          {...ink}
                          transition={{ ...ink.transition, delay: 0.9 }}
                        >
                          Yours, {senderName || "always"}
                        </motion.p>
                      </>
                    )}
                  </div>
                </div>

                {view.stage === "step" ? (
                  <NextButton tone="dark" onClick={onNext}>
                    {nextLabel(view, steps.length)}
                  </NextButton>
                ) : (
                  <FinaleActions tone="dark" onAnswer={onAnswer} />
                )}
              </motion.div>
            )}

            {view.stage === "answered" && (
              <motion.div
                key="answered"
                className="flex max-w-md flex-col items-center gap-[2.5cqh] text-center"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <Heart className="size-14 fill-primary text-primary drop-shadow-lg" />
                <h1 className="font-hand text-[clamp(2.4rem,11cqw,3.75rem)] leading-none font-bold">
                  {answeredCopy(view.answer, senderName).title}
                </h1>
                <p className="text-lg text-white/85">
                  {answeredCopy(view.answer, senderName).body}
                </p>
                <AnsweredActions
                  tone="dark"
                  replyHref={replyHref}
                  senderName={senderName}
                  onReplay={onReplay}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {view.stage === "answered" && view.answer === "yes" && <Celebration />}
    </ThemeStage>
  );
};
