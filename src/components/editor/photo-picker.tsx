"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { ImageIcon } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

const GALLERY_IMAGES = [
  "/images/image-01.webp",
  "/images/image-02.webp",
  "/images/image-03.webp",
  "/images/image-04.webp",
  "/images/image-05.webp",
  "/images/image-06.webp",
  "/images/image-07.webp",
];

export const ImagePicker = ({
  value,
  onChange,
}: {
  value: string;
  onChange: (image: string) => void;
}) => {
  const [open, setOpen] = useState(false);
  const [showUrlInput, setShowUrlInput] = useState(
    Boolean(value) && !GALLERY_IMAGES.includes(value),
  );

  return (
    <div className="flex flex-col gap-2">
      <Label>Photo for this moment</Label>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger
          render={
            <button
              type="button"
              className="flex items-center gap-3 rounded-lg bg-muted/50 p-2 text-left transition hover:bg-muted"
            >
              <span className="relative size-12 shrink-0 overflow-hidden rounded-md ring-1 ring-foreground/10">
                <Image
                  src={value}
                  alt=""
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </span>
              <span className="flex flex-1 items-center gap-1.5 text-sm font-medium text-primary">
                <ImageIcon className="size-4" />
                Change photo
              </span>
            </button>
          }
        />
        <DialogContent className="bottom-0 top-auto left-0 max-h-[85dvh] w-full max-w-full translate-x-0 translate-y-0 gap-4 overflow-y-auto rounded-t-2xl rounded-b-none data-open:slide-in-from-bottom-8 sm:top-1/2 sm:left-1/2 sm:max-w-md sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-xl sm:data-open:slide-in-from-bottom-0">
          <DialogHeader>
            <DialogTitle>Pick a photo</DialogTitle>
          </DialogHeader>

          <div className="grid grid-cols-4 gap-2 sm:grid-cols-5">
            {GALLERY_IMAGES.map((src) => (
              <button
                type="button"
                key={src}
                onClick={() => {
                  onChange(src);
                  setShowUrlInput(false);
                  setOpen(false);
                }}
                className={cn(
                  "relative aspect-square overflow-hidden rounded-md ring-2 ring-offset-2 ring-offset-background transition",
                  !showUrlInput && value === src
                    ? "ring-primary"
                    : "ring-transparent hover:ring-border",
                )}
                aria-label="Choose this photo"
                aria-pressed={!showUrlInput && value === src}
              >
                <Image
                  src={src}
                  alt=""
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>

          {!showUrlInput ? (
            <button
              type="button"
              onClick={() => setShowUrlInput(true)}
              className="self-start text-sm text-primary underline underline-offset-4 hover:no-underline"
            >
              or paste a photo link instead
            </button>
          ) : (
            <div className="flex flex-col gap-1.5">
              <Input
                value={GALLERY_IMAGES.includes(value) ? "" : value}
                onChange={(e) => onChange(e.target.value)}
                placeholder="https://..."
                autoFocus
              />
              <button
                type="button"
                onClick={() => setShowUrlInput(false)}
                className="self-start text-sm text-primary underline underline-offset-4 hover:no-underline"
              >
                or choose from the gallery instead
              </button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};
