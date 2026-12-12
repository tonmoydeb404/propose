"use client";

import { PhonePreview } from "@/components/reveal/phone-preview";
import { THEME_LIST } from "@/components/reveal/themes";
import { cn } from "@/lib/utils";
import type { ProposalContent, ThemeId } from "@/types/proposal";
import { Check } from "lucide-react";

// the phone is drawn at a real size and scaled down, so each thumbnail is the actual theme
const BASE_WIDTH = 300;
const THUMB_WIDTH = 88;
const SCALE = THUMB_WIDTH / BASE_WIDTH;

export const ThemeThumbnail = ({
  content,
  theme,
}: {
  content: ProposalContent;
  theme: ThemeId;
}) => (
  <div
    className="pointer-events-none overflow-hidden"
    style={{ width: THUMB_WIDTH, height: (BASE_WIDTH * 19 * SCALE) / 9 }}
    aria-hidden="true"
    inert
  >
    <div
      style={{
        width: BASE_WIDTH,
        transform: `scale(${SCALE})`,
        transformOrigin: "top left",
      }}
    >
      <PhonePreview
        content={{ ...content, theme }}
        view={{ stage: "intro" }}
        onViewChange={() => {}}
        interactive={false}
        className="w-full shadow-none"
      />
    </div>
  </div>
);

export const ThemePicker = ({
  content,
  value,
  onChange,
}: {
  content: ProposalContent;
  value: ThemeId;
  onChange: (theme: ThemeId) => void;
}) => (
  <div
    role="radiogroup"
    aria-label="Style"
    className="-mx-2 flex snap-x scroll-px-2 gap-2 overflow-x-auto p-2 sm:mx-0 sm:grid sm:grid-cols-5 sm:overflow-visible sm:p-0"
  >
    {THEME_LIST.map((theme) => {
      const selected = theme.id === value;
      return (
        // a div, not a <button>: the thumbnail is a real theme with its own buttons inside
        <div
          key={theme.id}
          role="radio"
          tabIndex={selected ? 0 : -1}
          aria-checked={selected}
          aria-label={theme.label}
          onClick={() => onChange(theme.id)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onChange(theme.id);
            }
            if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
              e.preventDefault();
              const index = THEME_LIST.findIndex((t) => t.id === value);
              const next =
                THEME_LIST[
                  (index +
                    (e.key === "ArrowRight" ? 1 : -1) +
                    THEME_LIST.length) %
                    THEME_LIST.length
                ];
              onChange(next.id);
              (
                e.currentTarget.parentElement?.querySelector(
                  `[aria-label="${next.label}"]`,
                ) as HTMLElement | null
              )?.focus();
            }
          }}
          className={cn(
            "relative flex w-28 shrink-0 cursor-pointer snap-start flex-col items-center gap-1.5 rounded-lg p-1 pb-1.5 text-center transition outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:w-auto",
            selected
              ? "bg-secondary ring-2 ring-primary"
              : "bg-muted/60 hover:bg-muted",
          )}
        >
          <ThemeThumbnail content={content} theme={theme.id} />
          <span className="text-sm leading-tight font-bold">{theme.label}</span>
          {selected && (
            <span className="absolute -top-1.5 -right-1.5 z-10 flex size-6 ring-2 ring-background items-center justify-center rounded-full bg-primary text-primary-foreground">
              <Check className="size-3.5" />
            </span>
          )}
        </div>
      );
    })}
  </div>
);
