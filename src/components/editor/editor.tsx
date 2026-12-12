"use client";

import { PhotoPicker } from "@/components/editor/photo-picker";
import { ThemePicker } from "@/components/editor/theme-picker";
import {
  clearDraft,
  useDraft,
  type Draft,
} from "@/components/editor/use-draft";
import { PhonePreview } from "@/components/reveal/phone-preview";
import { THEMES } from "@/components/reveal/themes";
import type { RevealView } from "@/components/reveal/types";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/context/auth-context";
import stock from "@/data/quotes.json";
import {
  DEFAULT_INTRO,
  DEFAULT_QUESTION,
  emptyContent,
  makeStep,
  toContent,
  toReplyHref,
} from "@/lib/content";
import { auth } from "@/lib/firebase";
import {
  MAX_INTRO_LENGTH,
  MAX_MESSAGE_LENGTH,
  MAX_NAME_LENGTH,
  MAX_QUESTION_LENGTH,
  MAX_STEPS_PER_PAGE,
  MAX_STEP_LENGTH,
} from "@/lib/limits";
import { PageLimitError, createPage, updatePage } from "@/lib/proposals";
import { cn } from "@/lib/utils";
import type {
  ProposalContent,
  ProposalPage,
  ProposalStep,
} from "@/types/proposal";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Eye,
  Lightbulb,
  Loader2,
  LogIn,
  PenLine,
  Plus,
  RotateCcw,
  Trash2,
  X,
} from "lucide-react";
import { useRouter } from "next/navigation";
import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type FieldError = { field: string; message: string };

// the editor is a short guided path: one step open at a time, finished ones fold into a summary
const STEPS = [
  { title: "Pick a style" },
  { title: "Who's it for?" },
  { title: "What do you want to tell them?" },
  { title: "The big question" },
  { title: "After they answer" },
] as const;
const LAST_STEP = STEPS.length - 1;

const STEP_PLACEHOLDERS = [
  "e.g. Do you remember the first time we talked? I couldn't stop smiling after.",
  "e.g. You make the boring days feel like the best ones.",
  "e.g. I love how you laugh at your own jokes before you finish them.",
  "e.g. Every song I like is secretly about you now.",
];

// what the phone preview should show while a step is open
const previewFor = (step: number): RevealView =>
  step <= 1
    ? { stage: "intro" }
    : step === 2
      ? { stage: "step", index: 0 }
      : step === 3
        ? { stage: "finale" }
        : { stage: "answered", answer: "yes" };

const Counter = ({ value, max }: { value: string; max: number }) =>
  value.length > max * 0.7 ? (
    <span
      className={cn(
        "text-xs tabular-nums",
        value.length >= max ? "text-destructive" : "text-muted-foreground",
      )}
    >
      {value.length}/{max}
    </span>
  ) : null;

const FieldLabel = ({
  htmlFor,
  children,
  optional,
  extra,
}: {
  htmlFor: string;
  children: ReactNode;
  optional?: boolean;
  extra?: ReactNode;
}) => (
  <div className="flex items-baseline justify-between gap-2">
    <Label htmlFor={htmlFor}>
      {children}
      {optional && (
        <span className="font-normal text-muted-foreground"> (optional)</span>
      )}
    </Label>
    {extra}
  </div>
);

const StepCard = ({
  index,
  open,
  summary,
  hint,
  onChange,
  children,
}: {
  index: number;
  open: boolean;
  summary: ReactNode;
  hint?: ReactNode;
  onChange: () => void;
  children: ReactNode;
}) => (
  <section
    id={`editor-step-${index}`}
    className={cn(
      "scroll-mt-24 rounded-3xl bg-card ring-1 transition",
      open ? "p-5 ring-primary/25 sm:p-6" : "p-4 ring-foreground/10",
    )}
  >
    {open ? (
      <div className="flex flex-col gap-4">
        <div className="flex items-start gap-3">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
            {index + 1}
          </span>
          <div className="pt-0.5">
            <h2 className="text-lg leading-tight font-bold">
              {STEPS[index].title}
            </h2>
            {hint && (
              <p className="mt-0.5 text-sm text-muted-foreground">{hint}</p>
            )}
          </div>
        </div>
        {children}
      </div>
    ) : (
      <button
        type="button"
        onClick={onChange}
        className="group flex w-full items-center gap-3 text-left"
      >
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
          <Check className="size-4" />
        </span>
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="text-xs font-medium text-muted-foreground">
            {STEPS[index].title}
          </span>
          <span className="truncate font-semibold">{summary}</span>
        </span>
        <span className="flex shrink-0 items-center gap-1 rounded-full px-3 py-1.5 text-sm font-semibold text-primary group-hover:bg-secondary">
          <PenLine className="size-3.5" />
          Change
        </span>
      </button>
    )}
  </section>
);

export const Editor = ({
  mode,
  page,
}: {
  mode: "create" | "edit";
  page?: ProposalPage;
}) => {
  const router = useRouter();
  const { user, signInWithGoogle } = useAuth();
  const isEdit = mode === "edit";

  const initial = useMemo(
    () => (page ? toContent(page) : emptyContent()),
    [page],
  );
  const [content, setContent] = useState<ProposalContent>(initial);
  // furthest step unlocked, and the one currently open (null = all folded, edit mode only)
  const [reached, setReached] = useState(isEdit ? LAST_STEP : 0);
  const [open, setOpen] = useState<number | null>(isEdit ? null : 0);
  const [view, setView] = useState<RevealView>({ stage: "intro" });
  const [errors, setErrors] = useState<FieldError[]>([]);
  const [publishing, setPublishing] = useState(false);
  const [publishError, setPublishError] = useState<string | null>(null);
  const [signInOpen, setSignInOpen] = useState(false);
  const [signingIn, setSigningIn] = useState(false);
  const [mobilePreview, setMobilePreview] = useState(false);

  const restore = useCallback((saved: Draft) => {
    setContent(saved.content);
    const step = Math.min(saved.reached, LAST_STEP);
    setReached(step);
    setOpen(step);
    setView(previewFor(step));
  }, []);
  const draft = useDraft(!isEdit, { content, reached }, restore);

  const theme = THEMES[content.theme];
  const dirty = isEdit && JSON.stringify(content) !== JSON.stringify(initial);

  // edits on an existing page aren't auto-saved — warn before they're lost
  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const clearErrors = () => {
    if (errors.length) setErrors([]);
  };

  const patch = (next: Partial<ProposalContent>) => {
    setContent((c) => ({ ...c, ...next }));
    clearErrors();
  };

  const patchStep = (id: string, next: Partial<ProposalStep>) => {
    setContent((c) => ({
      ...c,
      steps: c.steps.map((s) => (s.id === id ? { ...s, ...next } : s)),
    }));
    clearErrors();
  };

  const addStep = () => {
    if (content.steps.length >= MAX_STEPS_PER_PAGE) return;
    const index = content.steps.length;
    setContent((c) => ({ ...c, steps: [...c.steps, makeStep(index)] }));
    setView({ stage: "step", index });
    window.setTimeout(
      () => document.getElementById(`step-${index}`)?.focus(),
      50,
    );
  };

  // only the newest moment can go — earlier ones are edited, not removed
  const removeLastStep = () => {
    if (content.steps.length <= 1) return;
    const index = content.steps.length - 2;
    setContent((c) => ({ ...c, steps: c.steps.slice(0, -1) }));
    setView({ stage: "step", index });
    clearErrors();
  };

  const fillExample = (id: string, index: number) => {
    const used = new Set(content.steps.map((s) => s.text));
    const example =
      stock.steps.find((s) => !used.has(s.text)) ?? stock.steps[0];
    patchStep(id, { text: example.text });
    setView({ stage: "step", index });
  };

  const replyHref = toReplyHref(content.replyUrl);
  const hasError = (field: string) => errors.some((e) => e.field === field);

  const validateStep = (step: number): FieldError[] => {
    if (step === 1 && !content.recipientName.trim())
      return [{ field: "recipient", message: "Add their name to continue" }];
    if (step === 2) {
      const empty = content.steps.findIndex((s) => !s.text.trim());
      if (empty >= 0)
        return [
          {
            field: `step-${empty}`,
            message:
              empty === content.steps.length - 1 && empty > 0
                ? `Write moment ${empty + 1}, or remove it`
                : `Write moment ${empty + 1} to continue`,
          },
        ];
    }
    if (step === 4 && content.replyUrl.trim() && !replyHref)
      return [
        {
          field: "reply",
          message: "Use a phone number with the country code, or a full link",
        },
      ];
    return [];
  };

  const showErrors = (found: FieldError[]) => {
    setErrors(found);
    const el = document.getElementById(found[0].field);
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
    el?.focus({ preventScroll: true });
  };

  const openStep = (step: number) => {
    setOpen(step);
    setView(previewFor(step));
    clearErrors();
    window.setTimeout(
      () =>
        document
          .getElementById(`editor-step-${step}`)
          ?.scrollIntoView({ behavior: "smooth", block: "start" }),
      60,
    );
  };

  // Continue: check this step, then go to the next new one (or back to where they'd got to)
  const continueFrom = (step: number) => {
    const found = validateStep(step);
    if (found.length) return showErrors(found);
    if (isEdit) {
      setOpen(null);
      return;
    }
    const next = step < reached ? reached : step + 1;
    setReached(Math.max(reached, next));
    openStep(next);
  };

  const publish = async (ownerUid: string) => {
    setPublishing(true);
    setPublishError(null);
    try {
      if (isEdit && page) {
        await updatePage(page, content);
        router.push(`/dashboard/${page.id}`);
      } else {
        const id = await createPage(ownerUid, content);
        clearDraft();
        router.push(`/dashboard/${id}?new=1`);
      }
    } catch (err) {
      setPublishing(false);
      setPublishError(
        err instanceof PageLimitError
          ? "You already have 5 pages. Delete one from your pages to make room — your draft is safe here."
          : "Something went wrong while saving. Check your connection and try again — nothing is lost.",
      );
    }
  };

  // signing in from the publish dialog carries straight on to publishing
  const signInAndPublish = async () => {
    setSigningIn(true);
    try {
      const signedIn = await signInWithGoogle();
      setSignInOpen(false);
      await publish(signedIn.uid);
    } catch {
      // closed the Google popup — leave the dialog open so they can try again
    } finally {
      setSigningIn(false);
    }
  };

  const handlePublish = () => {
    // every step must be valid — in edit mode any of them may have been touched
    for (let step = 0; step <= LAST_STEP; step++) {
      const found = validateStep(step);
      if (found.length) {
        if (open !== step) openStep(step);
        window.setTimeout(() => showErrors(found), 80);
        return;
      }
    }
    if (!auth) {
      setPublishError(
        "Publishing isn't set up on this copy of the site yet (Firebase settings are missing).",
      );
      return;
    }
    if (!user) {
      setSignInOpen(true);
      return;
    }
    publish(user.uid);
  };

  const stepCount = content.steps.length;
  const recipient = content.recipientName.trim();
  const previewName = recipient || "they";

  const errorFor = (fields: string[]) =>
    errors.find((e) => fields.includes(e.field));

  // a plain function, not a component, so typing never remounts the step underneath it
  const continueRow = (
    step: number,
    fields: string[],
    children?: ReactNode,
  ) => {
    const error = errorFor(fields);
    return (
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
        <p className="text-sm text-destructive">{error?.message}</p>
        {children ?? (
          <Button size="lg" onClick={() => continueFrom(step)}>
            {isEdit ? "Done" : "Continue"}
            {!isEdit && <ChevronRight />}
          </Button>
        )}
      </div>
    );
  };

  const summaries = [
    theme.label,
    recipient
      ? `For ${recipient}${content.senderName.trim() ? ` · from ${content.senderName.trim()}` : ""}`
      : "—",
    `${stepCount} moment${stepCount === 1 ? "" : "s"}`,
    content.finale.question.trim() || DEFAULT_QUESTION,
    replyHref
      ? replyHref.startsWith("https://wa.me/")
        ? "They can message you on WhatsApp"
        : "They can reach you through your link"
      : "No reply button",
  ];

  const previewControls = (
    <div className="flex items-center justify-center gap-1">
      <Button
        size="icon-sm"
        variant="ghost"
        aria-label="Previous moment"
        disabled={view.stage === "intro"}
        onClick={() =>
          setView((v) =>
            v.stage === "step"
              ? v.index > 0
                ? { stage: "step", index: v.index - 1 }
                : { stage: "intro" }
              : v.stage === "intro"
                ? v
                : stepCount
                  ? { stage: "step", index: stepCount - 1 }
                  : { stage: "intro" },
          )
        }
      >
        <ChevronLeft />
      </Button>
      <Button
        size="sm"
        variant="ghost"
        onClick={() => setView({ stage: "intro" })}
      >
        <RotateCcw />
        Play from the start
      </Button>
      <Button
        size="icon-sm"
        variant="ghost"
        aria-label="Next moment"
        disabled={view.stage === "answered"}
        onClick={() =>
          setView((v) =>
            v.stage === "intro"
              ? stepCount
                ? { stage: "step", index: 0 }
                : { stage: "finale" }
              : v.stage === "step"
                ? v.index + 1 < stepCount
                  ? { stage: "step", index: v.index + 1 }
                  : { stage: "finale" }
                : { stage: "answered", answer: "yes" },
          )
        }
      >
        <ChevronRight />
      </Button>
    </div>
  );

  const visibleSteps = isEdit ? LAST_STEP : reached;

  return (
    <main className="mx-auto grid w-full max-w-6xl flex-1 gap-10 px-4 pt-8 pb-28 lg:grid-cols-[minmax(0,1fr)_400px] lg:pb-16">
      <div className="flex min-w-0 flex-col gap-4">
        <div className="mb-1">
          <h1 className="text-3xl font-extrabold">
            {isEdit
              ? `Editing the page for ${page?.recipientName}`
              : "Make your page"}
          </h1>
          <p className="mt-1 text-muted-foreground">
            {isEdit
              ? "Tap any part to change it. The preview shows exactly what they'll see."
              : `A few quick steps. Watch it come to life as you go, exactly the way ${previewName}'ll see it.`}
          </p>
          {!isEdit && (
            <div className="mt-4 flex items-center gap-1.5" aria-hidden="true">
              {STEPS.map((s, i) => (
                <span
                  key={s.title}
                  className={cn(
                    "h-1.5 flex-1 rounded-full transition-colors",
                    i <= reached ? "bg-primary" : "bg-muted",
                  )}
                />
              ))}
            </div>
          )}
          {draft.restored && (
            <p className="mt-3 flex flex-wrap items-center gap-2 rounded-2xl bg-secondary/60 px-4 py-2 text-sm text-secondary-foreground">
              Welcome back — we kept your draft.
              <button
                type="button"
                className="font-semibold underline underline-offset-4"
                onClick={() => {
                  clearDraft();
                  setContent(emptyContent());
                  setReached(0);
                  setOpen(0);
                  setView({ stage: "intro" });
                }}
              >
                Start over
              </button>
            </p>
          )}
        </div>

        {/* 1 — style */}
        <StepCard
          index={0}
          open={open === 0}
          summary={summaries[0]}
          hint={theme.tagline}
          onChange={() => openStep(0)}
        >
          <ThemePicker
            content={content}
            value={content.theme}
            onChange={(next) => patch({ theme: next })}
          />
          {continueRow(0, [])}
        </StepCard>

        {/* 2 — names */}
        {visibleSteps >= 1 && (
          <StepCard
            index={1}
            open={open === 1}
            summary={summaries[1]}
            onChange={() => openStep(1)}
          >
            <div className="flex flex-col gap-1.5">
              <FieldLabel htmlFor="recipient">Their name</FieldLabel>
              <Input
                id="recipient"
                value={content.recipientName}
                maxLength={MAX_NAME_LENGTH}
                aria-invalid={hasError("recipient") || undefined}
                onFocus={() => setView({ stage: "intro" })}
                onChange={(e) => patch({ recipientName: e.target.value })}
                onKeyDown={(e) => e.key === "Enter" && continueFrom(1)}
                placeholder="e.g. Alex"
                className="h-11 text-base"
                autoFocus={!isEdit}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <FieldLabel htmlFor="sender" optional>
                Your name
              </FieldLabel>
              <Input
                id="sender"
                value={content.senderName}
                maxLength={MAX_NAME_LENGTH}
                onFocus={() => setView({ stage: "intro" })}
                onChange={(e) => patch({ senderName: e.target.value })}
                placeholder="How they know you — or leave it a mystery"
                className="h-11 text-base"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <FieldLabel
                htmlFor="intro"
                optional
                extra={<Counter value={content.intro} max={MAX_INTRO_LENGTH} />}
              >
                First thing they read
              </FieldLabel>
              <Input
                id="intro"
                value={content.intro}
                maxLength={MAX_INTRO_LENGTH}
                onFocus={() => setView({ stage: "intro" })}
                onChange={(e) => patch({ intro: e.target.value })}
                placeholder={DEFAULT_INTRO}
                className="h-11 text-base"
              />
            </div>
            {continueRow(1, ["recipient"])}
          </StepCard>
        )}

        {/* 3 — moments */}
        {visibleSteps >= 2 && (
          <StepCard
            index={2}
            open={open === 2}
            summary={summaries[2]}
            hint={
              theme.usesPhotos
                ? "Each one shows up on its own, one tap at a time. Add a photo to each."
                : `Each one shows up on its own, one tap at a time. (${theme.label} doesn't use photos.)`
            }
            onChange={() => openStep(2)}
          >
            <ol className="flex flex-col gap-3">
              {content.steps.map((step, i) => {
                const isLast = i === stepCount - 1;
                return (
                  <li
                    key={step.id}
                    className={cn(
                      "flex flex-col gap-3 rounded-2xl bg-muted/50 p-3 ring-1 ring-transparent transition",
                      view.stage === "step" &&
                        view.index === i &&
                        "bg-secondary/40 ring-primary/30",
                    )}
                  >
                    <div className="flex min-h-8 items-center justify-between gap-2">
                      <span className="pl-1 text-sm font-bold text-muted-foreground">
                        Moment {i + 1}
                      </span>
                      {isLast && stepCount > 1 && (
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={removeLastStep}
                          className="text-muted-foreground"
                        >
                          <Trash2 />
                          Remove
                        </Button>
                      )}
                    </div>

                    <Textarea
                      id={`step-${i}`}
                      aria-label={`Moment ${i + 1}`}
                      value={step.text}
                      maxLength={MAX_STEP_LENGTH}
                      aria-invalid={hasError(`step-${i}`) || undefined}
                      onFocus={() => setView({ stage: "step", index: i })}
                      onChange={(e) =>
                        patchStep(step.id, { text: e.target.value })
                      }
                      placeholder={
                        STEP_PLACEHOLDERS[i % STEP_PLACEHOLDERS.length]
                      }
                      className="min-h-24 bg-background text-base"
                    />
                    <div className="flex items-center justify-between gap-2">
                      {!step.text.trim() ? (
                        <button
                          type="button"
                          onClick={() => fillExample(step.id, i)}
                          className="flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                        >
                          <Lightbulb className="size-4" />
                          Stuck? Use an example
                        </button>
                      ) : (
                        <span />
                      )}
                      <Counter value={step.text} max={MAX_STEP_LENGTH} />
                    </div>

                    {theme.usesPhotos && (
                      <div onFocus={() => setView({ stage: "step", index: i })}>
                        <PhotoPicker
                          value={step.image}
                          onChange={(image) => {
                            patchStep(step.id, { image });
                            setView({ stage: "step", index: i });
                          }}
                        />
                      </div>
                    )}
                  </li>
                );
              })}
            </ol>

            {stepCount < MAX_STEPS_PER_PAGE ? (
              <Button
                variant="secondary"
                className="self-start"
                onClick={addStep}
              >
                <Plus />
                Add another moment
              </Button>
            ) : (
              <p className="text-sm text-muted-foreground">
                That&apos;s {MAX_STEPS_PER_PAGE} — the perfect amount of
                suspense.
              </p>
            )}
            {continueRow(
              2,
              content.steps.map((_, i) => `step-${i}`),
            )}
          </StepCard>
        )}

        {/* 4 — the question */}
        {visibleSteps >= 3 && (
          <StepCard
            index={3}
            open={open === 3}
            summary={summaries[3]}
            hint="The last thing they see. Say exactly what you mean."
            onChange={() => openStep(3)}
          >
            <div className="flex flex-col gap-1.5">
              <FieldLabel
                htmlFor="question"
                extra={
                  <Counter
                    value={content.finale.question}
                    max={MAX_QUESTION_LENGTH}
                  />
                }
              >
                Your question
              </FieldLabel>
              <Input
                id="question"
                value={content.finale.question}
                maxLength={MAX_QUESTION_LENGTH}
                onFocus={() => setView({ stage: "finale" })}
                onChange={(e) =>
                  patch({
                    finale: { ...content.finale, question: e.target.value },
                  })
                }
                placeholder={DEFAULT_QUESTION}
                className="h-11 text-base"
                autoFocus={!isEdit}
              />
              <p className="text-xs text-muted-foreground">
                They&apos;ll get two buttons: &ldquo;Yes!&rdquo; and &ldquo;I
                need a moment&rdquo;.
              </p>
            </div>
            <div className="flex flex-col gap-1.5">
              <FieldLabel
                htmlFor="message"
                optional
                extra={
                  <Counter
                    value={content.finale.message}
                    max={MAX_MESSAGE_LENGTH}
                  />
                }
              >
                A few words before you ask
              </FieldLabel>
              <Textarea
                id="message"
                value={content.finale.message}
                maxLength={MAX_MESSAGE_LENGTH}
                onFocus={() => setView({ stage: "finale" })}
                onChange={(e) =>
                  patch({
                    finale: { ...content.finale, message: e.target.value },
                  })
                }
                placeholder="e.g. I don't know what the future holds, but I know I want you in it."
                className="min-h-24 text-base"
              />
            </div>
            {theme.usesPhotos && (
              <div onFocus={() => setView({ stage: "finale" })}>
                <PhotoPicker
                  label="Photo for the big moment"
                  value={content.finale.image}
                  onChange={(image) => {
                    patch({ finale: { ...content.finale, image } });
                    setView({ stage: "finale" });
                  }}
                />
              </div>
            )}
            {continueRow(3, [])}
          </StepCard>
        )}

        {/* 5 — after they answer */}
        {visibleSteps >= 4 && (
          <StepCard
            index={4}
            open={open === 4}
            summary={summaries[4]}
            hint={`Their answer is saved for you, and you'll see it on your page. Want ${previewName === "they" ? "them" : previewName} to be able to message you right after? Add a way to reach you.`}
            onChange={() => openStep(4)}
          >
            <div className="flex flex-col gap-1.5">
              <FieldLabel htmlFor="reply" optional>
                Your WhatsApp number, or any link
              </FieldLabel>
              <Input
                id="reply"
                value={content.replyUrl}
                inputMode="url"
                aria-invalid={hasError("reply") || undefined}
                onFocus={() => setView({ stage: "answered", answer: "yes" })}
                onChange={(e) => patch({ replyUrl: e.target.value })}
                placeholder="e.g. +1 555 123 4567 or m.me/yourname"
                className="h-11 text-base"
                autoFocus={!isEdit}
              />
              <p className="text-xs text-muted-foreground">
                {replyHref?.startsWith("https://wa.me/")
                  ? "After they answer, they'll get a button that opens a WhatsApp chat with you."
                  : replyHref
                    ? "After they answer, they'll get a button that opens this link."
                    : "Messenger, Instagram, Telegram — any link works. Include the country code for phone numbers. Leave it empty for no button."}
              </p>
            </div>
            {isEdit
              ? continueRow(4, ["reply"])
              : continueRow(
                  4,
                  ["reply"],
                  <PublishButton
                    publishing={publishing}
                    label="Get my link"
                    onClick={handlePublish}
                  />,
                )}
            {!isEdit && (
              <p className="-mt-2 text-sm text-muted-foreground">
                {publishError ??
                  (draft.status === "too-big"
                    ? "Heads up: your photos are too big to keep as a draft on this device — publish to keep them."
                    : "Nothing is shared until you get your link.")}
              </p>
            )}
          </StepCard>
        )}

        {isEdit && (
          <div className="sticky bottom-4 z-20 flex flex-col gap-2 rounded-3xl bg-card/95 p-4 ring-1 ring-foreground/10 backdrop-blur sm:flex-row sm:items-center sm:justify-between">
            <p
              className={cn(
                "text-sm",
                publishError ? "text-destructive" : "text-muted-foreground",
              )}
            >
              {publishError ??
                (dirty
                  ? "You have changes. They go live on the same link when you save."
                  : "No changes yet.")}
            </p>
            <PublishButton
              publishing={publishing}
              label="Save changes"
              onClick={handlePublish}
              disabled={!dirty}
            />
          </div>
        )}
      </div>

      {/* desktop: the exact theme, live, in a phone */}
      <aside className="hidden lg:block">
        <div className="sticky top-24 flex flex-col items-center gap-3">
          <p className="text-sm font-semibold text-muted-foreground">
            Live preview — tap through it
          </p>
          <PhonePreview
            content={content}
            view={view}
            onViewChange={setView}
            className="h-[min(calc(100dvh-11rem),780px)]"
          />
          {previewControls}
        </div>
      </aside>

      {/* phones: the preview is one tap away */}
      <button
        type="button"
        onClick={() => setMobilePreview(true)}
        className={cn(
          "fixed right-4 z-30 flex h-12 items-center gap-2 rounded-full bg-foreground px-5 text-sm font-semibold text-background shadow-lg lg:hidden",
          isEdit
            ? "bottom-28 sm:bottom-24"
            : "bottom-[max(1rem,env(safe-area-inset-bottom))]",
        )}
      >
        <Eye className="size-4" />
        Preview
      </button>

      {mobilePreview && (
        <div className="fixed inset-0 z-50 flex flex-col bg-black lg:hidden">
          <div className="flex shrink-0 items-center justify-between gap-3 px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-3 text-white">
            <span className="text-sm text-white/70">
              Preview: this is what {previewName}&apos;ll see
            </span>
            <button
              type="button"
              onClick={() => setMobilePreview(false)}
              className="flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-white/15 px-4 text-sm font-semibold"
            >
              <X className="size-4" />
              Done
            </button>
          </div>
          <div className="min-h-0 flex-1 overflow-hidden rounded-t-3xl">
            <PhonePreview
              content={content}
              view={view}
              onViewChange={setView}
              frame={false}
            />
          </div>
        </div>
      )}

      <Dialog open={signInOpen} onOpenChange={setSignInOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Almost there!</DialogTitle>
            <DialogDescription>
              Sign in with Google to get your link. That way you can change it
              later, and you&apos;ll see the moment {previewName} answer
              {recipient ? "s" : ""}. Your page stays exactly as it is.
            </DialogDescription>
          </DialogHeader>
          <Button
            size="lg"
            className="w-full"
            onClick={signInAndPublish}
            disabled={signingIn}
          >
            {signingIn ? <Loader2 className="animate-spin" /> : <LogIn />}
            {signingIn ? "Signing in…" : "Sign in with Google & get my link"}
          </Button>
        </DialogContent>
      </Dialog>
    </main>
  );
};

const PublishButton = ({
  publishing,
  label,
  onClick,
  disabled,
}: {
  publishing: boolean;
  label: string;
  onClick: () => void;
  disabled?: boolean;
}) => (
  <Button size="lg" onClick={onClick} disabled={publishing || disabled}>
    {publishing && <Loader2 className="animate-spin" />}
    {publishing ? "Saving…" : label}
  </Button>
);
