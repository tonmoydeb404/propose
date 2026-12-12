"use client";

import { THEME_LIST } from "@/components/reveal/themes";
import { ShareActions } from "@/components/share-actions";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DEFAULT_THEME, slugifyName, toReplyHref } from "@/lib/content";
import { MAX_NAME_LENGTH } from "@/lib/limits";
import { cn } from "@/lib/utils";
import type { ThemeId } from "@/types/proposal";
import Link from "next/link";
import { useState } from "react";

// the 10-second path: a name, a style, a link. No account.
export const ProposeModal = ({
  variant = "default",
}: {
  variant?: "default" | "secondary";
}) => {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [theme, setTheme] = useState<ThemeId>(DEFAULT_THEME);
  const [reply, setReply] = useState("");
  const [link, setLink] = useState<string | null>(null);

  const replyHref = toReplyHref(reply);
  const replyInvalid = Boolean(reply.trim()) && !replyHref;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || replyInvalid) return;
    const params = new URLSearchParams();
    if (theme !== DEFAULT_THEME) params.set("theme", theme);
    if (replyHref) params.set("reply", replyHref);
    const query = params.toString();
    setLink(
      `${window.location.origin}/${slugifyName(name)}${query ? `?${query}` : ""}`,
    );
  };

  const handleOpenChange = (next: boolean) => {
    setOpen(next);
    if (!next) setLink(null);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger
        render={
          <Button size="lg" variant={variant}>
            Make a quick link
          </Button>
        }
      />
      <DialogContent className="sm:max-w-md">
        {!link ? (
          <>
            <DialogHeader>
              <DialogTitle>A quick link, no account</DialogTitle>
              <DialogDescription>
                We&apos;ll fill it with sweet words for you. Want to write your
                own?{" "}
                <Link
                  href="/create"
                  className="font-semibold text-primary underline-offset-4 hover:underline"
                >
                  Make a custom page
                </Link>
                .
              </DialogDescription>
            </DialogHeader>
            <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="quick-name">Their name</Label>
                <Input
                  id="quick-name"
                  value={name}
                  maxLength={MAX_NAME_LENGTH}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Alex"
                  className="h-11 text-base"
                  required
                  autoFocus
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <Label>Style</Label>
                <div
                  className="flex flex-wrap gap-2"
                  role="radiogroup"
                  aria-label="Style"
                >
                  {THEME_LIST.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      role="radio"
                      aria-checked={theme === t.id}
                      onClick={() => setTheme(t.id)}
                      className={cn(
                        "rounded-full px-3.5 py-1.5 text-sm font-semibold transition",
                        theme === t.id
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-foreground hover:bg-secondary",
                      )}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <Label htmlFor="quick-reply">
                  Your WhatsApp number or a link{" "}
                  <span className="font-normal text-muted-foreground">
                    (optional)
                  </span>
                </Label>
                <Input
                  id="quick-reply"
                  value={reply}
                  inputMode="url"
                  aria-invalid={replyInvalid || undefined}
                  onChange={(e) => setReply(e.target.value)}
                  placeholder="So they can message you after"
                  className="h-11 text-base"
                />
                {replyInvalid && (
                  <p className="text-xs text-destructive">
                    Use a phone number with the country code, or a full link.
                  </p>
                )}
              </div>

              <Button
                type="submit"
                size="lg"
                disabled={!name.trim() || replyInvalid}
              >
                Make my link
              </Button>
            </form>
          </>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle>Here&apos;s your link 💌</DialogTitle>
              <DialogDescription>
                Send it to {name.trim()}. Open it first if you want to see what
                they&apos;ll see. Good luck — you&apos;ve got this.
              </DialogDescription>
            </DialogHeader>
            <p className="truncate rounded-2xl bg-muted px-4 py-3 font-mono text-sm">
              {link}
            </p>
            <ShareActions link={link} />
            <button
              type="button"
              onClick={() => setLink(null)}
              className="self-start text-sm font-medium text-muted-foreground underline-offset-4 hover:underline"
            >
              Change something
            </button>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
};
