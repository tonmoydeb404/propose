"use client";

import { Button } from "@/components/ui/button";
import { Check, Copy } from "lucide-react";
import { useState } from "react";

export const CopyLinkButton = ({
  link,
  className = "",
  size = "default",
  variant = "default",
}: {
  link: string;
  className?: string;
  size?: "default" | "sm" | "lg";
  variant?: "default" | "secondary";
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(link).then(
      () => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      },
      () => setCopied(false),
    );
  };

  return (
    <Button size={size} variant={variant} className={className} onClick={handleCopy}>
      {copied ? <Check /> : <Copy />}
      {copied ? "Copied!" : "Copy link"}
    </Button>
  );
};
