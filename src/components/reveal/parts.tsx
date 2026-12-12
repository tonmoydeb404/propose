"use client";

import type { RevealView } from "@/components/reveal/types";
import { cn } from "@/lib/utils";
import type { ProposalAnswerValue } from "@/types/proposal";
import { ArrowRight, Heart, MessageCircleHeart, RotateCcw } from "lucide-react";
import { MotionConfig, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import {
  createContext,
  useContext,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";

// inside a phone preview the photos are small — tell next/image so it fetches small files
export const ImageSizesContext = createContext<string | null>(null);

// fills its positioned parent; gallery photos go through next/image optimization, uploads,
// pasted links and draft data: URLs are shown as-is
export const ThemeImage = ({
  src,
  className,
  priority,
  sizes,
}: {
  src: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) => {
  const previewSizes = useContext(ImageSizesContext);
  return (
    <Image
      src={src}
      alt=""
      fill
      priority={priority}
      sizes={previewSizes ?? sizes ?? "100vw"}
      unoptimized={!src.startsWith("/images/")}
      className={cn("object-cover", className)}
    />
  );
};

export const viewKey = (view: RevealView) =>
  view.stage === "step" ? `step-${view.index}` : view.stage;

// how many of the (steps + question) segments are lit
export const progressOf = (view: RevealView, stepCount: number) => {
  const total = stepCount + 1;
  if (view.stage === "intro") return { total, filled: 0 };
  if (view.stage === "step") return { total, filled: view.index + 1 };
  return { total, filled: total };
};

export const nextLabel = (view: RevealView, stepCount: number) => {
  if (view.stage === "intro") return "Open it";
  if (view.stage === "step" && view.index === stepCount - 1)
    return "One last thing…";
  return "Next";
};

export const StoryProgress = ({
  view,
  stepCount,
  tone = "dark",
  className,
}: {
  view: RevealView;
  stepCount: number;
  tone?: "dark" | "light";
  className?: string;
}) => {
  const { total, filled } = progressOf(view, stepCount);
  return (
    <div
      className={cn("flex w-full gap-1", className)}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={filled}
      aria-label="Progress"
    >
      {Array.from({ length: total }).map((_, i) => (
        <span
          key={i}
          className={cn(
            "h-1 flex-1 overflow-hidden rounded-full",
            tone === "dark" ? "bg-white/25" : "bg-foreground/10",
          )}
        >
          <motion.span
            className={cn(
              "block h-full origin-left rounded-full",
              tone === "dark" ? "bg-white" : "bg-primary",
            )}
            initial={false}
            animate={{ scaleX: i < filled ? 1 : 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />
        </span>
      ))}
    </div>
  );
};

type Tone = "dark" | "light" | "paper";

export const NextButton = ({
  onClick,
  children,
  tone = "light",
  className,
}: {
  onClick: () => void;
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) => (
  <button
    type="button"
    onClick={onClick}
    className={cn(
      "inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-base font-semibold transition outline-none focus-visible:ring-3 active:translate-y-px",
      tone === "dark" &&
        "bg-white text-neutral-900 hover:bg-white/90 focus-visible:ring-white/50",
      tone === "light" &&
        "bg-primary text-primary-foreground hover:bg-primary/85 focus-visible:ring-ring/50",
      tone === "paper" &&
        "bg-neutral-900 text-white hover:bg-neutral-800 focus-visible:ring-neutral-900/30",
      className,
    )}
  >
    {children}
    <ArrowRight className="size-4" />
  </button>
);

export const FinaleActions = ({
  onAnswer,
  tone = "light",
  className,
}: {
  onAnswer: (answer: ProposalAnswerValue) => void;
  tone?: Tone;
  className?: string;
}) => (
  <div
    className={cn(
      "flex flex-wrap items-center justify-center gap-3",
      className,
    )}
  >
    <motion.button
      type="button"
      onClick={() => onAnswer("yes")}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
      className="inline-flex h-13 items-center gap-2 rounded-full bg-primary px-8 text-lg font-bold text-primary-foreground shadow-lg shadow-primary/30 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <Heart className="size-5 fill-current" />
      Yes!
    </motion.button>
    <button
      type="button"
      onClick={() => onAnswer("later")}
      className={cn(
        "h-13 rounded-full px-5 text-base font-semibold transition outline-none focus-visible:ring-3",
        tone === "dark" && "text-white/80 hover:bg-white/10 hover:text-white",
        tone === "light" &&
          "text-muted-foreground hover:bg-foreground/5 hover:text-foreground",
        tone === "paper" &&
          "text-neutral-600 hover:bg-neutral-900/5 hover:text-neutral-900",
      )}
    >
      I need a moment
    </button>
  </div>
);

export const answeredCopy = (
  answer: ProposalAnswerValue,
  senderName: string,
) => {
  const who = senderName.trim();
  return answer === "yes"
    ? {
        title: "You said yes!",
        body: who
          ? `${who} is going to be so, so happy.`
          : "Someone out there just became the happiest person alive.",
      }
    : {
        title: "Take all the time you need.",
        body: who
          ? `There's no rush. ${who} will be right here.`
          : "There's no rush. This will be right here.",
      };
};

export const AnsweredActions = ({
  replyHref,
  senderName,
  onReplay,
  tone = "light",
  className,
}: {
  replyHref: string | null;
  senderName: string;
  onReplay: () => void;
  tone?: Tone;
  className?: string;
}) => (
  <div
    className={cn(
      "flex flex-wrap items-center justify-center gap-3",
      className,
    )}
  >
    {replyHref && (
      <a
        href={replyHref}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          "inline-flex h-12 items-center gap-2 rounded-full px-6 text-base font-semibold transition",
          tone === "dark"
            ? "bg-white text-neutral-900 hover:bg-white/90"
            : "bg-primary text-primary-foreground hover:bg-primary/85",
        )}
      >
        <MessageCircleHeart className="size-5" />
        {senderName.trim() ? `Message ${senderName.trim()}` : "Send a reply"}
      </a>
    )}
    <button
      type="button"
      onClick={onReplay}
      className={cn(
        "inline-flex h-12 items-center gap-2 rounded-full px-4 text-sm font-semibold transition",
        tone === "dark"
          ? "text-white/75 hover:text-white"
          : "text-muted-foreground hover:text-foreground",
      )}
    >
      <RotateCcw className="size-4" />
      Watch again
    </button>
  </div>
);

// a soft burst of hearts drifting up — the payoff for a "yes"
const noopSubscribe = () => () => {};

export const Celebration = () => {
  const reduceMotion = useReducedMotion();
  const [hearts] = useState(() =>
    Array.from({ length: 26 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: 14 + Math.random() * 26,
      delay: Math.random() * 1.6,
      duration: 3.2 + Math.random() * 2.4,
      drift: (Math.random() - 0.5) * 80,
      tint: i % 3,
    })),
  );

  // random positions can't match between server and browser, so hearts are browser-only
  // (a revisited "yes" page renders this screen on the server)
  const mounted = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );

  if (reduceMotion || !mounted) return null;

  return (
    <div
      className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
      aria-hidden="true"
    >
      {hearts.map((h) => (
        <motion.span
          key={h.id}
          className="absolute bottom-0"
          style={{ left: `${h.left}%` }}
          initial={{ y: "10%", x: 0, opacity: 0, scale: 0.6 }}
          animate={{
            y: "-110cqh",
            x: h.drift,
            opacity: [0, 1, 1, 0],
            scale: 1,
          }}
          transition={{ duration: h.duration, delay: h.delay, ease: "easeOut" }}
        >
          <Heart
            style={{ width: h.size, height: h.size }}
            className={cn(
              "fill-current",
              h.tint === 0 && "text-primary",
              h.tint === 1 && "text-rose-300",
              h.tint === 2 && "text-white",
            )}
          />
        </motion.span>
      ))}
    </div>
  );
};

// sizes everything inside to the frame it sits in (phone preview or the real screen) via cqw/cqh
export const ThemeStage = ({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) => (
  <div
    className={cn("relative h-full w-full overflow-hidden text-left", className)}
    style={{ containerType: "size" }}
  >
    {/* honours the OS "reduce motion" setting: no push-ins, slides or drops, just fades */}
    <MotionConfig reducedMotion="user">{children}</MotionConfig>
  </div>
);
