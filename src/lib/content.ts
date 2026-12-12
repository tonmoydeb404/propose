import stock from "@/data/quotes.json";
import type {
  ProposalAnswer,
  ProposalContent,
  ProposalPage,
  ProposalStep,
  ThemeId,
} from "@/types/proposal";

export const THEME_IDS: ThemeId[] = [
  "cinematic",
  "story",
  "polaroid",
  "letter",
  "corkboard",
];

export const DEFAULT_THEME: ThemeId = "cinematic";

export const isThemeId = (value: unknown): value is ThemeId =>
  typeof value === "string" && (THEME_IDS as string[]).includes(value);

export const GALLERY_IMAGES = [
  "/images/image-01.webp",
  "/images/image-02.webp",
  "/images/image-03.webp",
  "/images/image-04.webp",
  "/images/image-05.webp",
  "/images/image-06.webp",
  "/images/image-07.webp",
];

export const DEFAULT_INTRO = stock.intro;
export const DEFAULT_QUESTION = stock.finale.question;

export const makeStepId = () =>
  `step-${Math.random().toString(36).slice(2, 9)}`;

export const makeStep = (index = 0): ProposalStep => ({
  id: makeStepId(),
  text: "",
  image: GALLERY_IMAGES[index % GALLERY_IMAGES.length],
});

export const emptyContent = (): ProposalContent => ({
  theme: DEFAULT_THEME,
  recipientName: "",
  senderName: "",
  intro: "",
  steps: [makeStep(0)],
  finale: { question: "", message: "", image: "/images/image-04.webp" },
  replyUrl: "",
});

// what the recipient actually sees for optional fields left blank
export const withFallbacks = (content: ProposalContent): ProposalContent => ({
  ...content,
  recipientName: content.recipientName.trim() || "you",
  intro: content.intro.trim() || DEFAULT_INTRO,
  finale: {
    ...content.finale,
    question: content.finale.question.trim() || DEFAULT_QUESTION,
  },
});

// tiny deterministic PRNG so a quick link plays the same order on server and client
const seededShuffle = <T>(items: T[], seed: string): T[] => {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  const next = () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

// the no-signup flow: stock quotes, the recipient's name, an optional reply link
export const quickContent = ({
  name,
  theme = DEFAULT_THEME,
  replyUrl = "",
}: {
  name: string;
  theme?: ThemeId;
  replyUrl?: string;
}): ProposalContent => ({
  theme,
  recipientName: name,
  senderName: "",
  intro: stock.intro,
  steps: seededShuffle(stock.steps, name.toLowerCase()),
  finale: stock.finale,
  replyUrl,
});

export const slugifyName = (name: string) =>
  encodeURIComponent(name.trim().replace(/\s+/g, "-"));

// "alex-morgan" -> "Alex Morgan"; keeps names that already have their own casing
export const nameFromSlug = (slug: string) => {
  let decoded = slug;
  try {
    decoded = decodeURIComponent(slug);
  } catch {}
  const spaced = decoded.replace(/-+/g, " ").trim();
  if (spaced !== spaced.toLowerCase()) return spaced;
  return spaced.replace(
    /(^|\s)(\p{L})/gu,
    (_, gap, ch) => gap + ch.toUpperCase(),
  );
};

// people type a phone number far more often than a URL — turn digits into a WhatsApp link
export const toReplyHref = (input: string): string | null => {
  const value = input.trim();
  if (!value) return null;
  const digits = value.replace(/[\s()+-]/g, "");
  if (/^\d{7,15}$/.test(digits)) return `https://wa.me/${digits}`;
  const withProtocol = /^[a-z]+:\/\//i.test(value) ? value : `https://${value}`;
  try {
    const url = new URL(withProtocol);
    if (!["http:", "https:"].includes(url.protocol)) return null;
    if (!url.hostname.includes(".")) return null;
    return url.toString();
  } catch {
    return null;
  }
};

const asString = (value: unknown, fallback = "") =>
  typeof value === "string" ? value : fallback;

const asMillis = (value: unknown): number => {
  if (typeof value === "number") return value;
  if (typeof value === "string") return Date.parse(value) || 0;
  if (value && typeof value === "object" && "toMillis" in value)
    return (value as { toMillis: () => number }).toMillis();
  return 0;
};

const asSteps = (value: unknown): ProposalStep[] =>
  Array.isArray(value)
    ? value.map((raw, i) => ({
        id: asString(raw?.id) || `step-${i}`,
        text: asString(raw?.text),
        image:
          asString(raw?.image) || GALLERY_IMAGES[i % GALLERY_IMAGES.length],
      }))
    : [];

const asAnswer = (value: unknown): ProposalAnswer | null => {
  if (!value || typeof value !== "object") return null;
  const raw = value as Record<string, unknown>;
  if (raw.value !== "yes" && raw.value !== "later") return null;
  return { value: raw.value, at: asMillis(raw.at) };
};

// accepts both v2 documents and the earlier { name, finalStep } shape
export const normalizePage = (
  id: string,
  raw: Record<string, unknown>,
): ProposalPage => {
  const legacyFinal = raw.finalStep as Record<string, unknown> | undefined;
  const finale = (raw.finale as Record<string, unknown> | undefined) ?? {};

  return {
    id,
    ownerUid: asString(raw.ownerUid),
    theme: isThemeId(raw.theme) ? raw.theme : DEFAULT_THEME,
    recipientName: asString(raw.recipientName) || asString(raw.name),
    senderName: asString(raw.senderName),
    intro: asString(raw.intro),
    steps: asSteps(raw.steps),
    finale: {
      question: asString(finale.question) || asString(legacyFinal?.text) || "",
      message: asString(finale.message),
      image:
        asString(finale.image) ||
        asString(legacyFinal?.image) ||
        "/images/image-04.webp",
    },
    replyUrl: asString(raw.replyUrl),
    answer: asAnswer(raw.answer),
    createdAt: asMillis(raw.createdAt),
    updatedAt: asMillis(raw.updatedAt),
  };
};

export const toContent = (page: ProposalPage): ProposalContent => ({
  theme: page.theme,
  recipientName: page.recipientName,
  senderName: page.senderName,
  intro: page.intro,
  steps: page.steps,
  finale: page.finale,
  replyUrl: page.replyUrl,
});
