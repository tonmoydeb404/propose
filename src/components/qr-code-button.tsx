"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useCanShareFiles } from "@/lib/use-client";
import { Download, QrCode, Share2 } from "lucide-react";
import QRCode from "qrcode";
import { useEffect, useState } from "react";

// for handing the link over in person: on a card, in a gift, on a screen
export const QrCodeButton = ({ link, name }: { link: string; name: string }) => {
  const [open, setOpen] = useState(false);
  const [src, setSrc] = useState<string | null>(null);
  const canShareFiles = useCanShareFiles();

  const fileSlug = name.toLowerCase().replace(/\s+/g, "-");

  useEffect(() => {
    if (!open || !link) return;
    let cancelled = false;
    QRCode.toDataURL(link, {
      width: 640,
      margin: 2,
      color: { dark: "#3a1410", light: "#fffaf5" },
    }).then((url) => !cancelled && setSrc(url));
    return () => {
      cancelled = true;
    };
  }, [open, link]);

  // the QR as a real file so the phone's share sheet can hand it to any app
  const handleShare = () => {
    if (!src) return;
    fetch(src)
      .then((res) => res.blob())
      .then((blob) => {
        const file = new File([blob], `for-${fileSlug}-qr.png`, {
          type: "image/png",
        });
        if (navigator.canShare?.({ files: [file] })) {
          navigator
            .share({
              files: [file],
              title: `For ${name}`,
              text: `Scan this to open ${name}'s page`,
            })
            .catch(() => {});
        }
      });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button variant="secondary">
            <QrCode />
            QR code
          </Button>
        }
      />
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Scan to open</DialogTitle>
          <DialogDescription>
            Print it on a card or slip it into a gift. {name} scans it and the
            page opens.
          </DialogDescription>
        </DialogHeader>
        <div className="flex aspect-square items-center justify-center overflow-hidden rounded-2xl bg-[#fffaf5] ring-1 ring-foreground/10">
          {src ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={src} alt={`QR code for ${name}'s page`} className="size-full" />
          ) : (
            <span className="text-sm text-muted-foreground">Making it…</span>
          )}
        </div>
        {src && (
          <div className="flex gap-2">
            {canShareFiles && (
              <Button variant="secondary" className="flex-1" onClick={handleShare}>
                <Share2 />
                Share
              </Button>
            )}
            <Button
              className={canShareFiles ? "flex-1" : undefined}
              nativeButton={false}
              render={
                <a href={src} download={`for-${fileSlug}-qr.png`}>
                  <Download />
                  Download
                </a>
              }
            />
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};
