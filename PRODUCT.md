# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary user: someone who wants to confess feelings to or propose to a crush/partner (romantic "will you be my valentine"-style ask) and needs a fun, personalized, low-effort way to do it. Secondary user (the page recipient): the person receiving the link, who experiences the reveal and can respond via an optional reply link.

## Product Purpose

Lets a user generate a shareable, personalized "proposal" page for someone else in seconds (no signup required for the quick flow), then optionally sign in with Google to build a fully custom page (own steps, images, final message) and track replies.

## Positioning

The core hook is not a static message — it's an interactive, randomized multi-step reveal (rotating quotes/images building suspense) that climaxes in a final proposal step, rather than sending a plain text/link. Anonymous users get an instant generated page from a shared quote bank; authenticated users get a fully custom page builder with their own steps/images and a reply-tracking link, differentiating it from generic "will you be my valentine" link generators.

## Operating Context

- Quick link: name + style (+ optional WhatsApp/reply link) in `ProposeModal` → `/{name}?theme=…&reply=…`, filled from `src/data/quotes.json`. No auth.
- Custom page: `/create` editor with a live phone preview of the exact theme. The draft is saved on the device, with no sign-in until "Get my link". Then Google sign-in (Firebase Auth) publishes `pages/{id}`, which is shown at `/p/{id}`.
- Owner flow: `/dashboard` lists pages with their answer status. `/dashboard/{id}` shares the page (copy, WhatsApp, native share) and shows the answer. `/dashboard/{id}/edit` reuses the editor.
- Recipient: taps through intro → moments → question, answers "Yes!" or "I need a moment", then gets an optional button to message the sender.

## Capabilities and Constraints

- Five themes (Cinematic, Story, Polaroid, Love Letter, Sticky Notes); all share one contract and render the real page, the editor preview and thumbnails.
- Limits: `MAX_PAGES_PER_USER = 5`, `MAX_STEPS_PER_PAGE = 10` (`src/lib/limits.ts`, mirrored in `firestore.rules`).
- Photos are compressed client-side and stored in Firestore `images/`, served via `/api/img/{id}`. No paid Storage bucket.
- Link previews never include the page's photos or words, so the surprise isn't spoiled.
- Quick-link IDs are just the URL-encoded name: not unique, and the content is the same stock content for everyone.

## Evidence on Hand

None yet — no real testimonials, case studies, or press. Do not fabricate any.

## Product Principles

- Delight over utility: the reveal experience (suspense, quotes, imagery) is the product, not just a delivery mechanism for a message.
- Zero-friction entry: the anonymous path must stay signup-free and fast.
- Ownership for repeat users: signed-in users get durable, editable, custom pages within clear limits.
- Respect the recipient: the experience should feel warm and personal, never gimmicky or embarrassing for either party.
