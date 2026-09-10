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

- Anonymous flow: enter a name in the `ProposeModal` → get a `/{id}` link using shared `quotes.json` content, no auth required.
- Authenticated flow: Google sign-in (Firebase Auth) → `/dashboard` to create/manage custom `ProposalPage` documents (Firestore) with their own steps, images, and final step.
- Recipient experience: opens the shared link, clicks through steps (each reveals a random quote/image) to a final step, then can tap "Reply Back" if the creator supplied a reply URL (e.g. WhatsApp/Messenger).

## Capabilities and Constraints

- Firebase Auth (Google provider only) gates custom page creation/management; anonymous quick-generate flow needs no auth.
- Firestore-backed custom pages; limits: `MAX_PAGES_PER_USER = 5`, `MAX_STEPS_PER_PAGE = 10`.
- Firebase client SDK throws synchronously if env vars are missing — auth-dependent UI must guard for "not configured."
- Reply URL is a plain external link (e.g. WhatsApp/Messenger), validated as a URL but not otherwise verified.
- Anonymous page IDs are derived from the entered name (slugified), not unique/collision-checked.

## Evidence on Hand

None yet — no real testimonials, case studies, or press. Do not fabricate any.

## Product Principles

- Delight over utility: the reveal experience (suspense, quotes, imagery) is the product, not just a delivery mechanism for a message.
- Zero-friction entry: the anonymous path must stay signup-free and fast.
- Ownership for repeat users: signed-in users get durable, editable, custom pages within clear limits.
- Respect the recipient: the experience should feel warm and personal, never gimmicky or embarrassing for either party.
