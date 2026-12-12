---
name: Propose
description: A warm, personal reveal-link generator for confessions and proposals
colors:
  ember-rose:
    canonical: "oklch(0.514 0.222 16.935)"
  ember-rose-foreground:
    canonical: "oklch(0.969 0.015 12.422)"
  petal-blush:
    canonical: "oklch(0.93 0.045 25)"
  petal-blush-foreground:
    canonical: "oklch(0.4 0.16 18)"
  golden-hour-cream:
    canonical: "oklch(0.98 0.012 55)"
  espresso-ink:
    canonical: "oklch(0.24 0.03 30)"
  soft-sand:
    canonical: "oklch(0.96 0.015 50)"
  warm-taupe:
    canonical: "oklch(0.52 0.03 30)"
  blush-mist-border:
    canonical: "oklch(0.9 0.025 40)"
  alert-red:
    canonical: "oklch(0.577 0.245 27.325)"
typography:
  display:
    fontFamily: "Baloo 2, ui-rounded, sans-serif"
    fontSize: "clamp(2.25rem, 5vw, 3.75rem)"
    fontWeight: 800
    lineHeight: 1.1
  headline:
    fontFamily: "Baloo 2, ui-rounded, sans-serif"
    fontSize: "clamp(1.875rem, 3vw, 2.25rem)"
    fontWeight: 800
    lineHeight: 1.2
  title:
    fontFamily: "Baloo 2, ui-rounded, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.3
  body:
    fontFamily: "Baloo 2, ui-rounded, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Baloo 2, ui-rounded, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    letterSpacing: "0.03em"
rounded:
  sm: "0.75rem"
  md: "1rem"
  lg: "1.25rem"
  xl: "1.75rem"
  full: "9999px"
spacing:
  sm: "0.5rem"
  md: "1rem"
  lg: "1.5rem"
  xl: "2.5rem"
components:
  button-primary:
    backgroundColor: "{colors.ember-rose}"
    textColor: "{colors.ember-rose-foreground}"
    rounded: "{rounded.full}"
    padding: "0 1rem"
    height: "2.5rem"
  button-primary-hover:
    backgroundColor: "{colors.ember-rose}"
  button-secondary:
    backgroundColor: "{colors.petal-blush}"
    textColor: "{colors.petal-blush-foreground}"
    rounded: "{rounded.full}"
    padding: "0 1rem"
    height: "2.5rem"
  card:
    backgroundColor: "{colors.golden-hour-cream}"
    textColor: "{colors.espresso-ink}"
    rounded: "{rounded.xl}"
    padding: "1.5rem"
  input:
    backgroundColor: "transparent"
    textColor: "{colors.espresso-ink}"
    rounded: "{rounded.md}"
    padding: "0.25rem 0.625rem"
    height: "2.25rem"
---

# Design System: Propose

## Overview

**Creative North Star: "The Blush Hour"**

Propose turns a name into a warm, suspenseful reveal — the product is a
feeling, not a form. The system reads as an intimate, golden-hour moment:
a deep ember-red brand color against warm cream and blush paper, real
photography of couples in low warm light, and one rounded, chunky voice
(Baloo 2) that keeps the whole app playful and bold rather than corporate
or clinical. Structure borrows a modern, confident SaaS-marketing grammar
— a floating pill nav, fully pill-shaped buttons, generously rounded cards
— but the color and copy are unmistakably the product's own: no black+lime
tech-tool palette, no spec-sheet stat cards, no cold neutral gray. Depth
stays quiet: surfaces are flat with a hairline ring at rest, and a real
shadow is reserved for the one signature moment (the interactive reveal
preview), so it reads as the thing worth looking at.

**Key Characteristics:**

- One committed brand color (ember rose/red) carries every primary action, emphasis, and signature moment — never a second saturated accent.
- Every control is fully pill-shaped; cards and dialogs are generously rounded (1.25rem base radius).
- Real romantic photography (not stock-gradient placeholders) appears wherever the product demonstrates itself.
- Copy is warm and personal — reassurance and story, never SaaS spec-sheet phrasing ("X per account", "X required").
- Flat-by-default elevation; shadow is earned, not decorative.

## Colors

A warm, single-accent palette: one confident ember red carries the brand, everything else is cream, blush, and warm ink.

### Primary

- **Ember Rose** (`oklch(0.514 0.222 16.935)`): the brand color. Every primary button, the hero emphasis pill, the logo, icon chips, and the reveal-preview's progress dots/CTA. Never diluted with a second saturated accent.
- **Ember Rose Foreground** (`oklch(0.969 0.015 12.422)`): text/icon color on top of Ember Rose surfaces.

### Secondary

- **Petal Blush** (`oklch(0.93 0.045 25)`): soft warm pink used for secondary buttons and quiet chip backgrounds — the gentle counterpart to Ember Rose, never a competing accent.
- **Petal Blush Foreground** (`oklch(0.4 0.16 18)`): deep rose text set on Petal Blush surfaces.

### Neutral

- **Golden Hour Cream** (`oklch(0.98 0.012 55)`): page background and card surface — warm, not sterile white.
- **Espresso Ink** (`oklch(0.24 0.03 30)`): primary text color — a warm near-black, never pure `#000`.
- **Soft Sand** (`oklch(0.96 0.015 50)`): muted/quiet backgrounds (stat icon chips).
- **Warm Taupe** (`oklch(0.52 0.03 30)`): secondary/muted text.
- **Blush Mist** (`oklch(0.9 0.025 40)`): borders and dividers.
- **Alert Red** (`oklch(0.577 0.245 27.325)`): functional destructive/error state only — never used decoratively.

### Named Rules

**The One Ember Rule.** Ember Rose is the only saturated color in the system. Every other hue is a warm neutral (cream, sand, taupe) or its own quiet tint (Petal Blush). A second saturated accent is never introduced.

## Typography

**Display/Body/Label Font:** Baloo 2 (rounded, chunky, weights 400–800), with `ui-rounded, sans-serif` fallback.

**Character:** one rounded, friendly, confident voice used everywhere — display headlines, body copy, and small labels alike. Nothing switches to a second typeface; hierarchy comes from size and weight, not a font change.

### Hierarchy

- **Display** (800, `clamp(2.25rem, 5vw, 3.75rem)`, 1.1 line-height): the hero headline ("Say what you're too scared to say out loud.").
- **Headline** (800, `clamp(1.875rem, 3vw, 2.25rem)`, 1.2): section titles ("How it works").
- **Title** (700, 1.125rem, 1.3): card titles (step/stat card headings).
- **Body** (400, 1rem–1.125rem, 1.6): paragraph copy; kept short and warm, never spec-sheet dense.
- **Label** (500, 0.75rem, 0.03em tracking): meta text like step counters ("Step 2 of 4") and the nav wordmark treatment.

### Named Rules

**The One Voice Rule.** Every app UI role uses Baloo 2 (reveal themes may also use Caveat for handwriting, see below). Hierarchy is built from size/weight steps, not a secondary typeface — this keeps the playful, bold character consistent everywhere the product speaks.

## Layout

Centered, generously spaced single-column sections: hero content constrained to `max-w-2xl`, the reveal preview to `max-w-3xl`, and card grids to `max-w-5xl` with `sm:grid-cols-3`. Vertical rhythm is generous (`py-16`–`py-24` per section, more space above a heading than below it). The nav is a floating pill, sticky at `top-4`, centered, never full-width — it reads as an object placed on the page rather than a bar spanning it.

## Elevation & Depth

Flat by default: cards and the nav use a hairline ring (`ring-1 ring-foreground/10`) plus a whisper-thin `shadow-xs` — depth is barely there at rest. A real shadow (`shadow-xl`) is reserved for the one signature moment, the interactive reveal preview, so the one thing worth noticing is the only thing that visibly lifts off the page.

### Named Rules

**The Earned Shadow Rule.** Shadow is not decoration applied to every card; it marks the single signature moment per surface. Everything else stays flat with a hairline ring.

## Shapes

Base radius is generous (`1.25rem`) and scales via `calc()` multipliers (`sm` 0.6×, `md` 0.8×, `lg` 1×, `xl` 1.4×, up to `4xl` 2.6×) so every rounded surface stays proportional to one root value. Buttons are the one deliberate exception: every button is fully pill-shaped (`rounded-full`) regardless of the radius scale.

### Named Rules

**The Pill Rule.** Every `Button`, regardless of variant or size, is `rounded-full`. This is a hard override of the radius scale, not a token — buttons are always pills.

## Components

### Buttons

- **Shape:** fully pill-shaped (`rounded-full`) at every size — see The Pill Rule.
- **Primary:** Ember Rose background, Ember Rose Foreground text, `h-10 px-4` by default, `h-12 px-6` for the `lg` hero CTAs.
- **Secondary:** Petal Blush background, Petal Blush Foreground text — the quiet counterpart used for the "Build your own page" actions.
- **Outline / Ghost / Destructive / Link:** outline uses a hairline border on transparent/background; ghost is transparent until hover (muted background); destructive uses Alert Red at 10% opacity with Alert Red text; link is Ember Rose text with underline-on-hover.
- **Hover / Focus:** primary/secondary darken slightly on hover (`/80` or a subtle oklch color-mix); focus shows a 3px `ring-ring/50` ring plus a border-color shift — never a color change alone.

### Cards / Containers

- **Corner Style:** `rounded-xl` (1.75rem at the current root radius).
- **Background:** Golden Hour Cream, matching the page (cards read as a slightly separated sheet of the same paper, not a contrasting panel).
- **Shadow Strategy:** flat — hairline ring + `shadow-xs` only (see Elevation & Depth).
- **Border:** none; the ring stands in for a border at 10% foreground opacity.
- **Internal Padding:** `1.5rem` default, `1rem` for the compact (`size="sm"`) variant.

### Inputs / Fields

- **Style:** `rounded-md`, hairline `border-input`, transparent background, `shadow-xs`.
- **Focus:** border shifts to the ring color plus a 3px `ring-ring/50` glow.
- **Error:** border and ring shift to Alert Red (`aria-invalid`).

### Navigation

- **Style:** a floating, fully rounded pill (`rounded-full`), sticky at `top-4`, centered, translucent cream (`bg-card/90` with `backdrop-blur-sm`), hairline border.
- **Wordmark:** Ember Rose text, extrabold.
- **States:** signed-out shows a primary "Sign in with Google" pill; signed-in shows a ghost "Dashboard" link plus an avatar dropdown.

### Reveal Preview (signature component)

An interactive, photo-backed demo of the actual product mechanic: a real romantic photograph fills the frame, a bottom gradient scrim grounds a translucent quote card ("Hey `<name>`", a step counter, the quote, Ember Rose progress dots, and a working Continue/Replay button that cycles real content from `quotes.json`). This is the one component allowed a real shadow (`shadow-xl`) and the clearest expression of the whole system: warm photography, one accent color, a pill control, proof over claim.

### Reveal themes (recipient pages)

The themes are the recipient's world, not app UI, so they get some freedom: their own surfaces (cork, letter paper, blush table, dark cinema), and the **Caveat** handwriting face (`font-hand`) for letters, polaroid captions and notes. They still keep the system's spine: Ember Rose is the only saturated accent (progress, the "Yes!" button, pins, the wax seal), every control is a pill, and every theme ends on the same finale (question → "Yes!" / "I need a moment" → answered screen with an optional reply button).

Themes size everything with container query units (`cqw`/`cqh`) inside `ThemeStage`, never viewport units, so one component renders correctly full-screen, in the editor's phone frame, and as a 104px thumbnail.

## Logo

**The Ask**: a heart that is also a speech bubble — saying how you feel, and waiting for the reply.

- **One source.** The shape lives in `src/lib/brand.ts`. In the app, use `<Logo />` (mark + wordmark) or `<LogoMark />` (mark alone) from `src/components/brand/logo.tsx`; both take their color from the text color. Files for use outside the app are in `public/brand/` (`mark.svg`, `icon.svg`, `lockup.svg`, with the wordmark already converted to shapes).
- **Colors.** Ember Rose on cream or blush; Ember Rose Foreground on Ember Rose (the app icon) or on Espresso Ink. Never any other color, never a gradient or shadow.
- **Wordmark.** "Propose" in Baloo 2 ExtraBold, always to the right of the mark.
- **App icons.** `src/app/icon.svg`, `favicon.ico` and `apple-icon.tsx` are the mark on an Ember Rose tile.
- **Not a generic heart.** Decorative hearts inside reveal themes stay plain hearts; the mark is only used where it stands for Propose itself.

## Do's and Don'ts

### Do:

- **Do** keep Ember Rose as the only saturated accent across the entire app.
- **Do** keep every `Button` fully pill-shaped, at every size and variant.
- **Do** use real product photography (`public/images/*.webp`) wherever the product demonstrates itself, never a placeholder gradient.
- **Do** write copy as warm reassurance or story ("just write the name and send it"), even for factual/limit copy.
- **Do** compose new UI from the existing tokens/components (`bg-primary`, `bg-card`, etc.) rather than hard-coded hex values, so a future palette change is a `globals.css` edit, not a per-page hunt.

### Don't:

- **Don't** introduce a second saturated accent color (no lime, no blue, no second brand hue).
- **Don't** write SaaS spec-sheet copy ("X per account", "X required") — reframe constraints as reassurance.
- **Don't** add a shadow to every card "for depth" — shadow is earned by the one signature moment per surface, not decorative.
- **Don't** switch typefaces for "emphasis" — Baloo 2 carries every role; hierarchy is size/weight only.
