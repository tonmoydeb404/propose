"use client";

import { ImageSizesContext } from "@/components/reveal/parts";
import { THEMES } from "@/components/reveal/themes";
import type { RevealView } from "@/components/reveal/types";
import { clampView, nextView } from "@/components/reveal/use-reveal";
import { toReplyHref, withFallbacks } from "@/lib/content";
import { cn } from "@/lib/utils";
import type { ProposalContent } from "@/types/proposal";
import { useMemo } from "react";

// the exact recipient theme, rendered inside a phone-shaped frame. The view is controlled so the
// editor can jump to whichever step is being written, but it's still fully clickable.
export const PhonePreview = ({
  content,
  view,
  onViewChange,
  className,
  interactive = true,
  frame = true,
}: {
  content: ProposalContent;
  view: RevealView;
  onViewChange: (view: RevealView) => void;
  className?: string;
  interactive?: boolean;
  // false = edge to edge (the full-screen preview on phones)
  frame?: boolean;
}) => {
  const resolved = useMemo(() => withFallbacks(content), [content]);
  const stepCount = resolved.steps.length;
  const safeView = clampView(view, stepCount);
  const Theme = THEMES[resolved.theme].component;

  const theme = (
    <ImageSizesContext.Provider value={frame ? "400px" : "100vw"}>
      <Theme
        content={resolved}
        view={safeView}
        onNext={() => onViewChange(nextView(safeView, stepCount))}
        onAnswer={(answer) => onViewChange({ stage: "answered", answer })}
        onReplay={() => onViewChange({ stage: "intro" })}
        replyHref={toReplyHref(resolved.replyUrl)}
        mode="preview"
      />
    </ImageSizesContext.Provider>
  );

  if (!frame)
    return <div className={cn("h-full w-full", className)}>{theme}</div>;

  return (
    <div
      className={cn(
        "relative aspect-[9/19] overflow-hidden rounded-[2.75rem] bg-neutral-900 p-2.5 shadow-2xl ring-1 ring-black/10",
        className,
      )}
    >
      <div
        className={cn(
          "relative h-full w-full overflow-hidden rounded-[2.2rem] bg-background",
          !interactive && "pointer-events-none",
        )}
      >
        {theme}
        <span
          className="pointer-events-none absolute top-1.5 left-1/2 z-30 h-4 w-16 -translate-x-1/2 rounded-full bg-neutral-900"
          aria-hidden="true"
        />
      </div>
    </div>
  );
};
