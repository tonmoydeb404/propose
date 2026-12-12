"use client";

import { emptyContent, isThemeId } from "@/lib/content";
import type { ProposalContent } from "@/types/proposal";
import { useEffect, useRef, useState } from "react";

const DRAFT_KEY = "propose:draft:v2";

export type DraftStatus = "idle" | "saved" | "too-big";

export type Draft = {
  content: ProposalContent;
  // how far through the steps they got, so a returning visitor lands where they left off
  reached: number;
};

const readDraft = (): Draft | null => {
  try {
    const raw = window.localStorage.getItem(DRAFT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    // earlier drafts stored the content alone
    const content = (parsed.content ?? parsed) as ProposalContent;
    if (!isThemeId(content.theme) || !Array.isArray(content.steps)) return null;
    return {
      content: { ...emptyContent(), ...content },
      reached: typeof parsed.reached === "number" ? parsed.reached : 0,
    };
  } catch {
    return null;
  }
};

export const clearDraft = () => {
  try {
    window.localStorage.removeItem(DRAFT_KEY);
  } catch {}
};

// a brand-new page lives on this device until it's published — nobody has to sign in to start
export const useDraft = (
  enabled: boolean,
  draft: Draft,
  restore: (draft: Draft) => void,
) => {
  const [status, setStatus] = useState<DraftStatus>("idle");
  const [restored, setRestored] = useState(false);
  const loaded = useRef(!enabled);

  useEffect(() => {
    if (!enabled || loaded.current) return;
    loaded.current = true;
    const saved = readDraft();
    if (saved) {
      restore(saved);
      // localStorage only exists after mount, so this has to happen in an effect
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setRestored(true);
    }
  }, [enabled, restore]);

  const serialized = JSON.stringify(draft);
  useEffect(() => {
    if (!enabled || !loaded.current) return;
    const id = window.setTimeout(() => {
      try {
        window.localStorage.setItem(DRAFT_KEY, serialized);
        setStatus("saved");
      } catch {
        // usually: too many large photos for the browser's local storage
        setStatus("too-big");
      }
    }, 500);
    return () => window.clearTimeout(id);
  }, [enabled, serialized]);

  return { status, restored };
};
