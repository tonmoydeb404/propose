<img src="public/brand/lockup.svg" alt="Propose" width="220" />

Make a little page for someone, tap by tap, that ends with your question. They answer it right on the page, and you see their answer.

- **Quick link** (no account): type their name, pick a style, send `/{name}`. It's filled with ready-made sweet words.
- **Your own page**: open `/create`, pick a style, write your own moments, and add your own photos. The live preview on the right shows exactly what they'll see. Signing in with Google is only needed at the end, to get the link (`/p/{id}`). After that you can edit the page, and you'll see when they answer.

## Styles (themes)

| Theme | Feel | Photos |
|---|---|---|
| Cinematic | full-screen photos, like a movie | yes |
| Story | a photo beside your words | yes |
| Polaroid | instant photos piling up | yes |
| Love Letter | a handwritten letter in an envelope | no |
| Sticky Notes | notes pinned to a corkboard | no |

Themes live in `src/components/reveal/themes/`. They all follow the same contract (`ThemeProps` in `src/components/reveal/types.ts`) and size themselves to their frame with container query units. The same component renders the real page, the editor's phone preview, and the thumbnails. `/playground?theme=letter&frame=1` lets you try each theme on its own.

## Run it

```bash
pnpm install
cp .env.example .env.local   # fill in your Firebase web app config
pnpm dev        # http://localhost:3123
```

Quick links and `/playground` work without Firebase. Making custom pages needs Firebase:

1. Create a Firebase project and add a **Web app**. Copy its config into `.env.local`.
2. **Authentication**: turn on the Google provider, and add your domain under Authorized domains.
3. **Firestore**: create a database, then deploy the rules: `firebase deploy --only firestore:rules`.

### Without a Firebase project (local emulators)

```bash
pnpm emulators   # auth + firestore on localhost, project "demo-propose" (needs Java)
```

Then put these in `.env.local` (also listed in `.env.example`): `NEXT_PUBLIC_FIREBASE_EMULATORS=1`, `NEXT_PUBLIC_FIREBASE_API_KEY=demo-key`, `NEXT_PUBLIC_FIREBASE_PROJECT_ID=demo-propose`, `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=demo-propose.firebaseapp.com`. Google sign-in becomes a fake-account picker, and your security rules are enforced just as in production. The emulators use ports 9199 (auth), 8180 (Firestore) and 4010 (emulator UI), and the app runs on http://localhost:3123, so they don't collide with other projects on the usual 3000/8080/9099. Change them in `firebase.json` and `package.json` if needed.

Photos are shrunk in the browser and stored in Firestore (collection `images`), then served from `/api/img/{id}`. Firebase Storage isn't used, so the free Spark plan is enough.

## Data

- `pages/{id}`: one page (`recipientName`, `senderName`, `theme`, `intro`, `steps[]`, `finale`, `replyUrl`, `answer`). Anyone with the link can read it. Only the owner can edit it. Anyone can set `answer` and nothing else.
- `users/{uid}`: `pageCount` (max 5 pages per person; see `src/lib/limits.ts` and `firestore.rules`).
- `images/{id}`: uploaded photo bytes.
