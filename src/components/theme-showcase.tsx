"use client";

import { PhonePreview } from "@/components/reveal/phone-preview";
import { THEME_LIST } from "@/components/reveal/themes";
import type { RevealView } from "@/components/reveal/types";
import { quickContent } from "@/lib/content";
import { cn } from "@/lib/utils";
import type { ThemeId } from "@/types/proposal";
import { useMemo, useState } from "react";

// the real themes, playable right on the landing page
export const ThemeShowcase = () => {
  const [theme, setTheme] = useState<ThemeId>("cinematic");
  const [view, setView] = useState<RevealView>({ stage: "intro" });
  const content = useMemo(
    () => ({ ...quickContent({ name: "Alex", theme }), senderName: "Sam" }),
    [theme],
  );
  const active = THEME_LIST.find((t) => t.id === theme)!;

  return (
    <div className="flex flex-col items-center gap-6">
      <div
        className="flex flex-wrap justify-center gap-2"
        role="radiogroup"
        aria-label="Style"
      >
        {THEME_LIST.map((t) => (
          <button
            key={t.id}
            type="button"
            role="radio"
            aria-checked={theme === t.id}
            onClick={() => {
              setTheme(t.id);
              setView({ stage: "intro" });
            }}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-semibold transition",
              theme === t.id
                ? "bg-primary text-primary-foreground"
                : "bg-card text-foreground ring-1 ring-foreground/10 hover:bg-secondary",
            )}
          >
            {t.label}
          </button>
        ))}
      </div>
      <p className="-mt-2 text-sm text-muted-foreground">
        {active.tagline} — go on, tap through it.
      </p>
      <PhonePreview
        content={content}
        view={view}
        onViewChange={setView}
        className="w-[min(88vw,340px)]"
      />
    </div>
  );
};
