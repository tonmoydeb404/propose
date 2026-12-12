"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { deletePage } from "@/lib/proposals";
import type { ProposalPage } from "@/types/proposal";
import { Trash2 } from "lucide-react";
import { useState } from "react";

export const DeletePageButton = ({
  page,
  onDeleted,
  size = "default",
}: {
  page: ProposalPage;
  onDeleted: () => void;
  size?: "default" | "sm";
}) => {
  const [open, setOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleDelete = async () => {
    setDeleting(true);
    setError(null);
    try {
      await deletePage(page);
      setOpen(false);
      onDeleted();
    } catch {
      setError("We couldn't delete it just now. Please try again.");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button size={size} variant="destructive">
            <Trash2 />
            Delete
          </Button>
        }
      />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete the page for {page.recipientName}?</DialogTitle>
          <DialogDescription>
            The link will stop working right away, and this can&apos;t be
            undone.
          </DialogDescription>
        </DialogHeader>
        {error && <p className="text-sm text-destructive">{error}</p>}
        <DialogFooter>
          <DialogClose render={<Button variant="outline">Keep it</Button>} />
          <Button
            variant="destructive"
            onClick={handleDelete}
            disabled={deleting}
          >
            {deleting ? "Deleting…" : "Yes, delete it"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
