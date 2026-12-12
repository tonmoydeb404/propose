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
import { cn } from "@/lib/utils";
import { Heart } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

const TILTS = [-3, 2.5, -1.5, 3, -2];
const PILE = [
  { rotate: -9, x: "-7%", y: "2%" },
  { rotate: 7, x: "6%", y: "-1%" },
  { rotate: -4, x: "-3%", y: "-3%" },
];

const captionSize = (text: string) =>
  text.length < 60
    ? "text-[clamp(1.6rem,7.5cqw,2.4rem)]"
    : text.length < 150
      ? "text-[clamp(1.3rem,5.6cqw,1.9rem)]"
      : "text-[clamp(1.1rem,4.6cqw,1.5rem)]";

const Polaroid = ({
  image,
  caption,
  tilt,
  blur,
  priority,
}: {
  image: string;
  caption: React.ReactNode;
  tilt: number;
  blur?: boolean;
  priority?: boolean;
}) => (
  <div
    className="relative flex w-full flex-col bg-[oklch(0.99_0.005_80)] p-[3.5%] pb-0 shadow-[0_18px_40px_-12px_rgba(60,20,10,0.35)]"
    style={{ transform: `rotate(${tilt}deg)` }}
  >
    <span
      className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 rotate-2 bg-[oklch(0.93_0.04_80/0.75)] shadow-sm"
      aria-hidden="true"
    />
    <div className="relative aspect-square w-full overflow-hidden bg-neutral-200">
      <ThemeImage
        src={image}
        priority={priority}
        sizes="(min-width: 768px) 420px, 80vw"
        className={blur ? "scale-110 blur-md" : undefined}
      />
      {blur && (
        <div className="absolute inset-0 flex items-center justify-center">
          <Heart className="size-[22%] fill-white/90 text-white/90 drop-shadow" />
        </div>
      )}
    </div>
    <div className="flex min-h-[4.5rem] items-center justify-center px-[4%] py-[5%] text-center font-hand leading-[1.15] text-neutral-800">
      {caption}
    </div>
  </div>
);

// instant photos dropped onto a blush table, each new one landing on top of the pile
export const PolaroidTheme = ({
  content,
  view,
  onNext,
  onAnswer,
  onReplay,
  replyHref,
  mode,
}: ThemeProps) => {
  const { steps, finale, recipientName, senderName } = content;
  const isEnd = view.stage === "finale" || view.stage === "answered";

  const shownCount =
    view.stage === "intro"
      ? 0
      : view.stage === "step"
        ? view.index
        : steps.length;
  const pile = steps.slice(Math.max(0, shownCount - PILE.length), shownCount);

  const current =
    view.stage === "intro"
      ? { image: steps[0]?.image ?? finale.image, tilt: -2 }
      : view.stage === "step"
        ? {
            image: steps[view.index].image,
            tilt: TILTS[view.index % TILTS.length],
          }
        : { image: finale.image, tilt: -1.5 };

  const caption =
    view.stage === "intro" ? (
      <span className="text-[clamp(1.6rem,7.5cqw,2.4rem)]">
        For {recipientName} ♡
      </span>
    ) : view.stage === "step" ? (
      <span className={captionSize(steps[view.index].text)}>
        {steps[view.index].text}
      </span>
    ) : view.stage === "finale" ? (
      <span className="text-[clamp(1.6rem,7.5cqw,2.4rem)]">us ♡</span>
    ) : (
      <span className="text-[clamp(1.6rem,7.5cqw,2.4rem)]">
        {view.answer === "yes" ? "yes!! ♡" : "whenever you're ready"}
      </span>
    );

  return (
    <ThemeStage
      className="text-neutral-900"
      // a warm blush table with a faint dotted texture
    >
      <div
        className="absolute inset-0 bg-[oklch(0.94_0.035_30)]"
        style={{
          backgroundImage:
            "radial-gradient(oklch(0.86 0.05 25) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 flex h-full flex-col items-center px-[6cqw] pt-[max(4cqh,1.75rem)] pb-[5cqh]">
        <StoryProgress
          view={view}
          stepCount={steps.length}
          tone="light"
          className="max-w-md"
        />

        <div className="flex min-h-0 w-full flex-1 items-center justify-center py-[3cqh]">
          <div
            className={cn(
              "relative transition-[width] duration-500",
              isEnd
                ? "w-[min(58cqw,34cqh,20rem)]"
                : "w-[min(80cqw,50cqh,25rem)]",
            )}
          >
            {pile.map((step, i) => {
              const spot = PILE[(pile.length - 1 - i) % PILE.length];
              return (
                <div
                  key={step.id}
                  className="absolute inset-0 opacity-90"
                  style={{
                    transform: `translate(${spot.x}, ${spot.y}) rotate(${spot.rotate}deg)`,
                  }}
                  aria-hidden="true"
                >
                  <div className="h-full bg-[oklch(0.99_0.005_80)] p-[3.5%] shadow-md">
                    <div className="relative aspect-square w-full overflow-hidden">
                      <ThemeImage src={step.image} sizes="300px" />
                    </div>
                  </div>
                </div>
              );
            })}

            <AnimatePresence mode="popLayout">
              <motion.div
                key={viewKey(view)}
                className="relative"
                initial={{
                  opacity: 0,
                  y: -60,
                  rotate: current.tilt - 10,
                  scale: 1.08,
                }}
                animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.15 } }}
                transition={{ type: "spring", stiffness: 170, damping: 18 }}
              >
                <Polaroid
                  image={current.image}
                  caption={caption}
                  tilt={current.tilt}
                  blur={view.stage === "intro"}
                  priority={mode === "live"}
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={viewKey(view)}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0, transition: { delay: 0.25 } }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="flex w-full max-w-lg flex-col items-center gap-[2cqh] text-center"
          >
            {view.stage === "intro" && (
              <>
                <h1 className="text-[clamp(1.6rem,7cqw,2.4rem)] leading-tight font-extrabold">
                  Hey {recipientName},
                </h1>
                <p className="-mt-2 text-[clamp(1.05rem,4.6cqw,1.3rem)] text-balance text-neutral-700">
                  {content.intro}
                </p>
                {senderName && (
                  <p className="-mt-2 text-neutral-600">— {senderName}</p>
                )}
                <NextButton onClick={onNext}>
                  {nextLabel(view, steps.length)}
                </NextButton>
              </>
            )}

            {view.stage === "step" && (
              <NextButton onClick={onNext}>
                {nextLabel(view, steps.length)}
              </NextButton>
            )}

            {view.stage === "finale" && (
              <>
                {finale.message && (
                  <p className="max-h-[18cqh] overflow-y-auto text-[clamp(0.95rem,4cqw,1.15rem)] text-neutral-700">
                    {finale.message}
                  </p>
                )}
                <h1 className="text-[clamp(1.7rem,8cqw,2.75rem)] leading-[1.08] font-extrabold text-balance">
                  {finale.question}
                </h1>
                <FinaleActions onAnswer={onAnswer} />
              </>
            )}

            {view.stage === "answered" && (
              <>
                <h1 className="text-[clamp(1.7rem,8cqw,2.75rem)] leading-[1.08] font-extrabold text-balance">
                  {answeredCopy(view.answer, senderName).title}
                </h1>
                <p className="text-neutral-700">
                  {answeredCopy(view.answer, senderName).body}
                </p>
                <AnsweredActions
                  replyHref={replyHref}
                  senderName={senderName}
                  onReplay={onReplay}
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
