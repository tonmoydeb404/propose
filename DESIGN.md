# DESIGN

<!-- impeccable:design-schema 1 -->

## Scope

Global. This world is set as design tokens in `src/app/globals.css` plus
the shared UI primitives that read them (`Button`, `Card`, `Dialog`,
`SiteHeader`, `ProposeModal`), so it applies consistently across the whole
app (landing, dashboard, custom pages) rather than one page.

Direction contract: `.impeccable/surfaces/src-app-page-tsx.md`.

## World: warm/romantic, structured like the pinned reference (timmo.co.in)

- **Palette:** the pinned reference's _structure_ (pill nav, pill buttons,
  rounded cards) stays, but the color system is the product's own brand
  red/rose (`--primary`, oklch ~0.514 0.222 17 — unchanged from the
  original brand color), not the reference's black+lime. Background is a
  warm blush/cream (`--background`), not neutral white. `--secondary` is a
  soft blush pink used for quieter chip/button backgrounds, never a second
  saturated accent. Dark mode keeps a warm near-black (not neutral gray)
  with a brighter version of the brand red for contrast.
- **Type:** `Baloo 2` (rounded, chunky, multiple weights) is the single
  global sans, mapped to `--font-sans` in `src/lib/fonts.ts` and applied on
  `<html>` in `layout.tsx`.
- **Shape:** every `Button` is fully pill-shaped (`rounded-full`, see
  `src/components/ui/button.tsx`); cards and dialogs use a generous
  `--radius` (1.25rem).
- **Composition:** a floating rounded pill nav (`SiteHeader`, wordmark in
  brand red) sits at the top of every route; landing content uses centered
  hero copy with a brand-red emphasis pill on the key word, a black+lime
  "SaaS demo" look replaced by a warm dark rounded device mock (brand-red
  progress dots/CTA) proving the reveal mechanism, and a card grid for
  steps and real product facts, written in a warm/personal voice rather
  than spec-sheet SaaS copy (no "signups needed to send one"-style stat
  labels — reframed as reassurance, e.g. "signups needed — just write the
  name and send it").
- **Content discipline:** never fabricate usage numbers or testimonials
  (none exist per `PRODUCT.md`); use real product constraints instead
  (`MAX_STEPS_PER_PAGE`, `MAX_PAGES_PER_USER` from `src/lib/limits.ts`),
  phrased warmly rather than as API-limit copy.

## Constraints for future work

- Brand red/rose is the only saturated accent — never introduce a second
  accent hue (the reference's lime was a structural borrow, not a color to
  keep).
- Keep buttons pill-shaped and cards generously rounded everywhere — this
  is a token-level, app-wide decision, not a per-page style.
- Copy stays warm/personal/intimate, not corporate SaaS spec-sheet
  language — avoid "stat card" phrasing like "X per account" or "X
  required"; reframe as reassurance or story.
- New UI should compose from the existing tokens/components rather than
  hard-coded hex values, so future changes stay app-wide by editing
  `globals.css` once.
