"use client";

import { ImagePicker } from "@/components/dashboard/image-picker";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/context/auth-context";
import { useProposals } from "@/context/proposals-context";
import { MAX_STEPS_PER_PAGE } from "@/lib/limits";
import { cn } from "@/lib/utils";
import type { ProposalPage, ProposalStep } from "@/types/proposal";
import { ArrowDown, ArrowUp, ChevronDown, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

const DEFAULT_IMAGE = "/images/image-01.webp";

const makeStep = (): ProposalStep => ({
  id: `step-${Math.random().toString(36).slice(2, 9)}`,
  text: "",
  image: DEFAULT_IMAGE,
});

type Phase = "name" | "steps" | "final" | "review";

const PHASES: Phase[] = ["name", "steps", "final", "review"];

export const PageWizard = ({
  mode,
  page,
}: {
  mode: "create" | "edit";
  page?: ProposalPage;
}) => {
  const router = useRouter();
  const { user } = useAuth();
  const { createPage, updatePage } = useProposals();

  const [phase, setPhase] = useState<Phase>("name");
  const [name, setName] = useState(page?.name ?? "");
  const [steps, setSteps] = useState<ProposalStep[]>(
    page?.steps.length ? page.steps : [makeStep()],
  );
  const [finalStep, setFinalStep] = useState<ProposalStep>(
    page?.finalStep ?? { id: "final", text: "", image: DEFAULT_IMAGE },
  );
  const [openStepId, setOpenStepId] = useState<string | null>(
    steps[0]?.id ?? null,
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const phaseIndex = PHASES.indexOf(phase);

  const goTo = (next: Phase) => {
    setError(null);
    setPhase(next);
  };

  const updateStep = (id: string, patch: Partial<ProposalStep>) => {
    setSteps((current) =>
      current.map((step) => (step.id === id ? { ...step, ...patch } : step)),
    );
  };

  const removeStep = (id: string) => {
    setSteps((current) => current.filter((step) => step.id !== id));
    if (openStepId === id) setOpenStepId(null);
  };

  const moveStep = (id: string, direction: -1 | 1) => {
    setSteps((current) => {
      const index = current.findIndex((step) => step.id === id);
      const swapWith = index + direction;
      if (index < 0 || swapWith < 0 || swapWith >= current.length)
        return current;
      const next = [...current];
      [next[index], next[swapWith]] = [next[swapWith], next[index]];
      return next;
    });
  };

  const addStep = () => {
    if (steps.length >= MAX_STEPS_PER_PAGE) return;
    const step = makeStep();
    setSteps((current) => [...current, step]);
    setOpenStepId(step.id);
  };

  const handleSave = async () => {
    if (!user) return;
    setSaving(true);
    setError(null);
    try {
      const input = {
        ownerUid: user.uid,
        name: name.trim(),
        steps,
        finalStep,
      };
      if (mode === "edit" && page) {
        await updatePage(page.id, input);
      } else {
        await createPage(input);
      }
      router.push("/dashboard");
    } catch (err) {
      setError(
        err instanceof Error && err.message.includes("up to")
          ? "You're at your page limit — delete one to make room, then try again."
          : "Something went wrong saving your page. Please try again.",
      );
    } finally {
      setSaving(false);
    }
  };

  const canContinue =
    (phase === "name" && Boolean(name.trim())) ||
    (phase === "steps" && steps.every((step) => step.text.trim())) ||
    (phase === "final" && Boolean(finalStep.text.trim())) ||
    phase === "review";

  const primaryLabel =
    phase === "review"
      ? saving
        ? "Saving..."
        : mode === "edit"
          ? "Save changes"
          : "Create page"
      : "Continue";

  const handlePrimary = () => {
    if (phase === "review") {
      handleSave();
      return;
    }
    goTo(PHASES[Math.min(phaseIndex + 1, PHASES.length - 1)]);
  };

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 px-4 py-16">
      <div>
        <div className="flex items-center gap-1.5" aria-hidden="true">
          {PHASES.map((p, i) => (
            <span
              key={p}
              className={cn(
                "h-1.5 flex-1 rounded-full",
                i <= phaseIndex ? "bg-primary" : "bg-muted",
              )}
            />
          ))}
        </div>
        <p className="mt-2 text-xs font-medium tracking-[0.03em] text-muted-foreground uppercase">
          Step {phaseIndex + 1} of {PHASES.length}
        </p>
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {phase === "name" && (
        <Card>
          <CardHeader>
            <CardTitle>What&apos;s their name?</CardTitle>
            <CardDescription>
              We&apos;ll use it to greet them when they open your page.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="wizard-name">Their name</Label>
              <Input
                id="wizard-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Alex"
                autoFocus
              />
            </div>
          </CardContent>
        </Card>
      )}

      {phase === "steps" && (
        <Card>
          <CardHeader>
            <CardTitle>Build up to the moment</CardTitle>
            <CardDescription>
              Add a few things you want to say first — they show one at a time
              before the big question. You can add up to {MAX_STEPS_PER_PAGE}.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {steps.map((step, i) => {
              const isOpen = openStepId === step.id;
              return (
                <div key={step.id} className="rounded-lg bg-muted/50">
                  <div className="flex items-center gap-1 p-2">
                    <div className="flex flex-col">
                      <Button
                        size="icon-xs"
                        variant="ghost"
                        onClick={() => moveStep(step.id, -1)}
                        disabled={i === 0}
                        aria-label="Move step up"
                      >
                        <ArrowUp />
                      </Button>
                      <Button
                        size="icon-xs"
                        variant="ghost"
                        onClick={() => moveStep(step.id, 1)}
                        disabled={i === steps.length - 1}
                        aria-label="Move step down"
                      >
                        <ArrowDown />
                      </Button>
                    </div>
                    <button
                      type="button"
                      onClick={() => setOpenStepId(isOpen ? null : step.id)}
                      className="flex flex-1 items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm"
                      aria-expanded={isOpen}
                    >
                      <span className="flex-1 truncate">
                        {step.text.trim() || (
                          <span className="text-muted-foreground">
                            Not written yet
                          </span>
                        )}
                      </span>
                      <ChevronDown
                        className={cn(
                          "size-4 shrink-0 text-muted-foreground transition-transform",
                          isOpen && "rotate-180",
                        )}
                      />
                    </button>
                    <Button
                      size="icon-sm"
                      variant="ghost"
                      onClick={() => removeStep(step.id)}
                      disabled={steps.length <= 1}
                      aria-label="Remove step"
                    >
                      <Trash2 />
                    </Button>
                  </div>

                  {isOpen && (
                    <div className="flex flex-col gap-3 px-2 pb-3">
                      <div className="flex flex-col gap-1.5">
                        <Label htmlFor={`step-text-${step.id}`}>
                          What they&apos;ll read
                        </Label>
                        <Textarea
                          id={`step-text-${step.id}`}
                          value={step.text}
                          onChange={(e) =>
                            updateStep(step.id, { text: e.target.value })
                          }
                          placeholder="e.g. Remember our first date?"
                          autoFocus
                        />
                      </div>
                      <ImagePicker
                        value={step.image}
                        onChange={(image) => updateStep(step.id, { image })}
                      />
                    </div>
                  )}
                </div>
              );
            })}
            <Button
              variant="secondary"
              className="self-start"
              onClick={addStep}
              disabled={steps.length >= MAX_STEPS_PER_PAGE}
            >
              Add a step
            </Button>
          </CardContent>
        </Card>
      )}

      {phase === "final" && (
        <Card>
          <CardHeader>
            <CardTitle>Now, the big question</CardTitle>
            <CardDescription>
              This is the last thing they&apos;ll see — say exactly what you
              mean.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="final-text">Your message</Label>
              <Textarea
                id="final-text"
                value={finalStep.text}
                onChange={(e) =>
                  setFinalStep((c) => ({ ...c, text: e.target.value }))
                }
                placeholder="e.g. Will you be my valentine?"
                autoFocus
              />
            </div>
            <ImagePicker
              value={finalStep.image}
              onChange={(image) => setFinalStep((c) => ({ ...c, image }))}
            />
          </CardContent>
        </Card>
      )}

      {phase === "review" && (
        <Card>
          <CardHeader>
            <CardTitle>Ready to send?</CardTitle>
            <CardDescription>
              Here&apos;s everything, one more time.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-sm">
            <p>
              <span className="font-semibold">For:</span> {name}
            </p>
            <p>
              <span className="font-semibold">Steps:</span> {steps.length}
            </p>
            <p>
              <span className="font-semibold">Final message:</span>{" "}
              {finalStep.text}
            </p>
          </CardContent>
        </Card>
      )}

      <div className="sticky bottom-4 z-10 flex items-center justify-between gap-3 rounded-full border border-border bg-card/90 px-4 py-2 shadow-xs backdrop-blur-sm sm:static sm:rounded-none sm:border-0 sm:bg-transparent sm:px-0 sm:py-0 sm:shadow-none sm:backdrop-blur-none">
        {phaseIndex > 0 ? (
          <Button
            variant="ghost"
            onClick={() => goTo(PHASES[phaseIndex - 1])}
            disabled={saving}
          >
            Back
          </Button>
        ) : (
          <span />
        )}
        <Button onClick={handlePrimary} disabled={!canContinue || saving}>
          {primaryLabel}
        </Button>
      </div>
    </main>
  );
};
