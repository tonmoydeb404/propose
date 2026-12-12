"use client";

import { ThemeImage } from "@/components/reveal/parts";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { GALLERY_IMAGES } from "@/lib/content";
import { compressImage } from "@/lib/images";
import { cn } from "@/lib/utils";
import { ImagePlus, Link2, Loader2, Upload } from "lucide-react";
import { useRef, useState } from "react";

export const PhotoPicker = ({
  value,
  onChange,
  label = "Photo",
}: {
  value: string;
  onChange: (image: string) => void;
  label?: string;
}) => {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [link, setLink] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  const choose = (src: string) => {
    onChange(src);
    setError(null);
    setOpen(false);
  };

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    setBusy(true);
    setError(null);
    try {
      choose(await compressImage(file));
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "We couldn't use that photo.",
      );
    } finally {
      setBusy(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  const handleLink = () => {
    const value = link.trim();
    if (!/^https:\/\/\S+$/i.test(value)) {
      setError("Paste a full photo link that starts with https://");
      return;
    }
    choose(value);
    setLink("");
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <button
            type="button"
            className="group flex w-full items-center gap-3 rounded-2xl border border-dashed border-border bg-background/60 p-2 text-left transition hover:border-primary/40 hover:bg-secondary/40"
          >
            <span className="relative size-14 shrink-0 overflow-hidden rounded-xl bg-muted ring-1 ring-foreground/10">
              {value && <ThemeImage src={value} sizes="56px" />}
            </span>
            <span className="flex flex-col">
              <span className="text-xs font-medium text-muted-foreground">
                {label}
              </span>
              <span className="flex items-center gap-1.5 text-sm font-semibold text-primary">
                <ImagePlus className="size-4" />
                Change photo
              </span>
            </span>
          </button>
        }
      />
      <DialogContent className="max-h-[88dvh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Choose a photo</DialogTitle>
          <DialogDescription>
            Use one of your own, or pick from ours. Your photo is made smaller
            before it&apos;s saved, so it loads fast for them.
          </DialogDescription>
        </DialogHeader>

        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => handleFile(e.target.files?.[0])}
        />
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          disabled={busy}
          className="flex h-24 w-full flex-col items-center justify-center gap-1 rounded-2xl border-2 border-dashed border-primary/30 bg-secondary/40 text-sm font-semibold text-secondary-foreground transition hover:border-primary/60 hover:bg-secondary/70 disabled:opacity-60"
        >
          {busy ? (
            <>
              <Loader2 className="size-5 animate-spin" />
              Getting your photo ready…
            </>
          ) : (
            <>
              <Upload className="size-5" />
              Upload from your phone or computer
            </>
          )}
        </button>

        {error && <p className="text-sm text-destructive">{error}</p>}

        <div>
          <p className="mb-2 text-sm font-semibold">Or pick one of ours</p>
          <div className="grid grid-cols-4 gap-2">
            {GALLERY_IMAGES.map((src) => (
              <button
                type="button"
                key={src}
                onClick={() => choose(src)}
                className={cn(
                  "relative aspect-square overflow-hidden rounded-xl ring-2 ring-offset-2 ring-offset-background transition",
                  value === src
                    ? "ring-primary"
                    : "ring-transparent hover:ring-border",
                )}
                aria-label="Use this photo"
                aria-pressed={value === src}
              >
                <ThemeImage src={src} sizes="120px" />
              </button>
            ))}
          </div>
        </div>

        <details className="group text-sm">
          <summary className="flex cursor-pointer list-none items-center gap-1.5 font-medium text-muted-foreground hover:text-foreground">
            <Link2 className="size-4" />
            Paste a link to a photo instead
          </summary>
          <div className="mt-2 flex gap-2">
            <Input
              value={link}
              onChange={(e) => setLink(e.target.value)}
              placeholder="https://…"
              onKeyDown={(e) =>
                e.key === "Enter" && (e.preventDefault(), handleLink())
              }
            />
            <button
              type="button"
              onClick={handleLink}
              className="shrink-0 rounded-full bg-secondary px-4 font-semibold text-secondary-foreground"
            >
              Use
            </button>
          </div>
        </details>
      </DialogContent>
    </Dialog>
  );
};
