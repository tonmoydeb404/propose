"use client";

import { CopyLinkButton } from "@/components/copy-link-button";
import { Button } from "@/components/ui/button";
import { ExternalLink, MessageCircle, Share2 } from "lucide-react";
import { useCanShare } from "@/lib/use-client";

// copy, WhatsApp, and the phone's own share sheet when there is one
export const ShareActions = ({
  link,
  size = "default",
}: {
  link: string;
  size?: "default" | "sm";
}) => {
  const canShare = useCanShare();

  const text = "I made something for you 💌";
  // cancelling the sheet counts as a no, not an error
  const share = () => navigator.share({ text, url: link }).catch(() => {});

  return (
    <div className="flex flex-wrap gap-2">
      {canShare && (
        // on a phone this opens the system share sheet, so it leads the row
        <Button size={size} onClick={share}>
          <Share2 />
          Share
        </Button>
      )}
      <CopyLinkButton
        link={link}
        size={size}
        variant={canShare ? "secondary" : "default"}
      />
      <Button
        size={size}
        variant="secondary"
        nativeButton={false}
        render={
          <a
            href={`https://wa.me/?text=${encodeURIComponent(`${text} ${link}`)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle />
            WhatsApp
          </a>
        }
      />
      <Button
        size={size}
        variant="ghost"
        nativeButton={false}
        render={
          <a href={link} target="_blank" rel="noopener noreferrer">
            <ExternalLink />
            Open it
          </a>
        }
      />
    </div>
  );
};
