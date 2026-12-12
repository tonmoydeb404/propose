import { Editor } from "@/components/editor/editor";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Make your page · Propose" };

// no sign-in needed to start — the draft lives on this device until they publish
export default function CreatePage() {
  return <Editor mode="create" />;
}
