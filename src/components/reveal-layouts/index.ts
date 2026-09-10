import { CarouselLayout } from "@/components/reveal-layouts/carousel-layout";
import { ClassicLayout } from "@/components/reveal-layouts/classic-layout";
import { MinimalLayout } from "@/components/reveal-layouts/minimal-layout";
import { PlayfulLayout } from "@/components/reveal-layouts/playful-layout";
import { RomanticLayout } from "@/components/reveal-layouts/romantic-layout";
import { SplitLayout } from "@/components/reveal-layouts/split-layout";
import { TimelineLayout } from "@/components/reveal-layouts/timeline-layout";
import type { ProposalLayout } from "@/components/reveal-layouts/types";

export const REVEAL_LAYOUTS: Record<
  ProposalLayout,
  { label: string; component: typeof ClassicLayout }
> = {
  classic: { label: "Classic", component: ClassicLayout },
  split: { label: "Split", component: SplitLayout },
  carousel: { label: "Carousel", component: CarouselLayout },
  minimal: { label: "Minimal", component: MinimalLayout },
  romantic: { label: "Romantic", component: RomanticLayout },
  playful: { label: "Playful", component: PlayfulLayout },
  timeline: { label: "Timeline", component: TimelineLayout },
};

export type {
  ProposalLayout,
  RevealLayoutProps,
} from "@/components/reveal-layouts/types";
