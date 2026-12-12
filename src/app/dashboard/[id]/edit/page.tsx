"use client";

import {
  PageLoading,
  PageMissing,
  useOwnedPage,
} from "@/components/dashboard/use-owned-page";
import { Editor } from "@/components/editor/editor";
import { ProtectedLayout } from "@/components/protected-layout";
import { use } from "react";

export default function EditProposalPage({
  params,
}: PageProps<"/dashboard/[id]/edit">) {
  const { id } = use(params);
  return (
    <ProtectedLayout>
      <EditLoader id={id} />
    </ProtectedLayout>
  );
}

const EditLoader = ({ id }: { id: string }) => {
  const { page } = useOwnedPage(id);
  if (page === undefined) return <PageLoading />;
  if (!page) return <PageMissing />;
  return <Editor mode="edit" page={page} />;
};
