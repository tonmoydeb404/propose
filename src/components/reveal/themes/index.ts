import { CinematicTheme } from "@/components/reveal/themes/cinematic";
import { CorkboardTheme } from "@/components/reveal/themes/corkboard";
import { LetterTheme } from "@/components/reveal/themes/letter";
import { PolaroidTheme } from "@/components/reveal/themes/polaroid";
import { StoryTheme } from "@/components/reveal/themes/story";
import type { ThemeDefinition } from "@/components/reveal/types";
import { THEME_IDS } from "@/lib/content";
import type { ThemeId } from "@/types/proposal";

export const THEMES: Record<ThemeId, ThemeDefinition> = {
  cinematic: {
    id: "cinematic",
    label: "Cinematic",
    tagline: "Full-screen photos, like a movie",
    usesPhotos: true,
    component: CinematicTheme,
  },
  story: {
    id: "story",
    label: "Story",
    tagline: "A photo and your words, side by side",
    usesPhotos: true,
    component: StoryTheme,
  },
  polaroid: {
    id: "polaroid",
    label: "Polaroid",
    tagline: "Instant photos piling up on the table",
    usesPhotos: true,
    component: PolaroidTheme,
  },
  letter: {
    id: "letter",
    label: "Love Letter",
    tagline: "A handwritten letter in an envelope",
    usesPhotos: false,
    component: LetterTheme,
  },
  corkboard: {
    id: "corkboard",
    label: "Sticky Notes",
    tagline: "Little notes pinned to a board",
    usesPhotos: false,
    component: CorkboardTheme,
  },
};

export const THEME_LIST = THEME_IDS.map((id) => THEMES[id]);
