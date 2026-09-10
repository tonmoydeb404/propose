import { AnimatedListLayout } from "@/components/reveal-layouts/animated-list-layout";
import { BentoLayout } from "@/components/reveal-layouts/bento-layout";
import { CarouselLayout } from "@/components/reveal-layouts/carousel-layout";
import { ClassicLayout } from "@/components/reveal-layouts/classic-layout";
import { DottedMapLayout } from "@/components/reveal-layouts/dotted-map-layout";
import { MinimalLayout } from "@/components/reveal-layouts/minimal-layout";
import { SplitLayout } from "@/components/reveal-layouts/split-layout";
import { StickyNotesLayout } from "@/components/reveal-layouts/sticky-notes-layout";
import type { ProposalLayout } from "@/components/reveal-layouts/types";

export const REVEAL_LAYOUTS: Record<
  ProposalLayout,
  { label: string; component: typeof ClassicLayout }
> = {
  classic: { label: "Classic", component: ClassicLayout },
  split: { label: "Split", component: SplitLayout },
  carousel: { label: "Carousel", component: CarouselLayout },
  minimal: { label: "Minimal", component: MinimalLayout },
  "animated-list": { label: "Animated List", component: AnimatedListLayout },
  bento: { label: "Bento", component: BentoLayout },
  "dotted-map": { label: "Dotted Map", component: DottedMapLayout },
  "sticky-notes": { label: "Sticky Notes", component: StickyNotesLayout },
};

export type {
  ProposalLayout,
  RevealLayoutProps,
} from "@/components/reveal-layouts/types";
