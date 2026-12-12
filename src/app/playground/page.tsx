"use client";

import { PhonePreview } from "@/components/reveal/phone-preview";
import { THEME_LIST } from "@/components/reveal/themes";
import type { RevealView } from "@/components/reveal/types";
import { isThemeId, quickContent } from "@/lib/content";
import type { ThemeId } from "@/types/proposal";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useMemo, useState } from "react";

// theme workbench: /playground?theme=letter&steps=3&frame=1
export default function PlaygroundPage() {
  return (
    <Suspense>
      <Playground />
    </Suspense>
  );
}

function Playground() {
  const router = useRouter();
  const params = useSearchParams();
  const themeParam = params.get("theme");
  const theme: ThemeId = isThemeId(themeParam) ? themeParam : "cinematic";
  const stepLimit = Number(params.get("steps")) || undefined;
  const framed = params.get("frame") === "1";

  const [view, setView] = useState<RevealView>({ stage: "intro" });
  const content = useMemo(() => {
    const base = {
      ...quickContent({ name: "Alex", theme, replyUrl: "+15551234567" }),
      senderName: "Sam",
    };
    return { ...base, steps: base.steps.slice(0, stepLimit) };
  }, [theme, stepLimit]);

  const set = (key: string, value: string | null) => {
    const next = new URLSearchParams(params.toString());
    if (value === null) next.delete(key);
    else next.set(key, value);
    router.replace(`/playground?${next}`, { scroll: false });
    setView({ stage: "intro" });
  };

  return (
    <div className="flex h-dvh flex-col">
      <div className="fixed top-3 right-3 z-50 flex items-center gap-1 rounded-full border border-border bg-background/95 p-1 text-sm shadow-xs backdrop-blur">
        <select
          value={theme}
          onChange={(e) => set("theme", e.target.value)}
          className="rounded-full bg-transparent px-3 py-1.5 font-semibold outline-none"
        >
          {THEME_LIST.map((t) => (
            <option key={t.id} value={t.id}>
              {t.label}
            </option>
          ))}
        </select>
        <button
          type="button"
          onClick={() => set("frame", framed ? null : "1")}
          className="rounded-full px-3 py-1.5 font-semibold hover:bg-muted"
        >
          {framed ? "Full screen" : "Phone"}
        </button>
      </div>

      {framed ? (
        <div className="flex flex-1 items-center justify-center bg-muted p-6">
          <PhonePreview
            content={content}
            view={view}
            onViewChange={setView}
            className="h-[min(90dvh,780px)]"
          />
        </div>
      ) : (
        <PhonePreview
          content={content}
          view={view}
          onViewChange={setView}
          frame={false}
        />
      )}
    </div>
  );
}
