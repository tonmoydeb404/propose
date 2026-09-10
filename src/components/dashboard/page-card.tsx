"use client";

import { CopyLinkButton } from "@/components/copy-link-button";
import { Button } from "@/components/ui/button";
import { Card, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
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
import { useProposals } from "@/context/proposals-context";
import type { ProposalPage } from "@/types/proposal";
import { PenLine, Trash2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

// Firestore returns a Timestamp (with toDate()) on read, though the type says number
const formatDate = (value: unknown) => {
  const date =
    value && typeof value === "object" && "toDate" in value
      ? (value as { toDate: () => Date }).toDate()
      : typeof value === "number"
        ? new Date(value)
        : null;

  if (!date) return "";
  return date.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

export const PageCard = ({
  page,
  onDeleted,
}: {
  page: ProposalPage;
  onDeleted: (id: string) => void;
}) => {
  const { deletePage } = useProposals();
  const [open, setOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const link =
    typeof window !== "undefined"
      ? `${window.location.origin}/${page.id}`
      : `/${page.id}`;

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await deletePage(page.id, page.ownerUid);
      onDeleted(page.id);
    } finally {
      setDeleting(false);
      setOpen(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">{page.name}</CardTitle>
        <p className="text-sm text-muted-foreground">
          {page.steps.length} step{page.steps.length === 1 ? "" : "s"} · made{" "}
          {formatDate(page.createdAt)}
        </p>
      </CardHeader>

      <CardFooter className="flex-wrap gap-2">
        <CopyLinkButton link={link} />

        <Button
          size="sm"
          variant="outline"
          nativeButton={false}
          render={
            <Link href={`/dashboard/${page.id}/edit`}>
              <PenLine />
              Edit
            </Link>
          }
        />

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger
            render={
              <Button size="sm" variant="destructive">
                <Trash2 />
                Delete
              </Button>
            }
          />
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Delete &ldquo;{page.name}&rdquo;?</DialogTitle>
              <DialogDescription>
                The link will stop working right away, and this can&apos;t be
                undone.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose
                render={<Button variant="outline">Keep it</Button>}
              />
              <Button
                variant="destructive"
                onClick={handleDelete}
                disabled={deleting}
              >
                {deleting ? "Deleting..." : "Yes, delete it"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </CardFooter>
    </Card>
  );
};
