import "server-only";

import { normalizePage } from "@/lib/content";
import type { ProposalPage } from "@/types/proposal";
import { cache } from "react";

// server-side reads go through Firestore's REST API: no SDK in the server bundle, and the
// public `allow get` rules mean the web API key is all we need

const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;

type FirestoreValue = {
  stringValue?: string;
  integerValue?: string;
  doubleValue?: number;
  booleanValue?: boolean;
  timestampValue?: string;
  nullValue?: null;
  bytesValue?: string;
  arrayValue?: { values?: FirestoreValue[] };
  mapValue?: { fields?: Record<string, FirestoreValue> };
};

const decodeValue = (value: FirestoreValue): unknown => {
  if ("stringValue" in value) return value.stringValue;
  if ("integerValue" in value) return Number(value.integerValue);
  if ("doubleValue" in value) return value.doubleValue;
  if ("booleanValue" in value) return value.booleanValue;
  if ("timestampValue" in value) return value.timestampValue;
  if ("bytesValue" in value) return value.bytesValue;
  if ("arrayValue" in value)
    return (value.arrayValue?.values ?? []).map(decodeValue);
  if ("mapValue" in value) return decodeFields(value.mapValue?.fields);
  return null;
};

const decodeFields = (fields: Record<string, FirestoreValue> = {}) =>
  Object.fromEntries(
    Object.entries(fields).map(([key, value]) => [key, decodeValue(value)]),
  );

const getDocument = async (
  path: string,
): Promise<Record<string, unknown> | null> => {
  if (!projectId || !apiKey) return null;
  // ids come from the URL — keep them to the characters Firestore auto-ids use
  if (!/^[A-Za-z0-9_-]{1,64}$/.test(path.split("/").pop() ?? "")) return null;

  const host =
    process.env.NEXT_PUBLIC_FIREBASE_EMULATORS === "1"
      ? `http://${process.env.NEXT_PUBLIC_FIRESTORE_EMULATOR_HOST ?? "127.0.0.1:8180"}`
      : "https://firestore.googleapis.com";
  const res = await fetch(
    `${host}/v1/projects/${projectId}/databases/(default)/documents/${path}?key=${apiKey}`,
    { cache: "no-store" },
  );
  if (!res.ok) return null;
  const json = (await res.json()) as {
    fields?: Record<string, FirestoreValue>;
  };
  return decodeFields(json.fields);
};

export const getPublicPage = cache(
  async (id: string): Promise<ProposalPage | null> => {
    const raw = await getDocument(`pages/${id}`);
    return raw ? normalizePage(id, raw) : null;
  },
);

export const getStoredImage = async (
  id: string,
): Promise<{ type: string; bytes: Buffer } | null> => {
  const raw = await getDocument(`images/${id}`);
  if (!raw || typeof raw.data !== "string") return null;
  return {
    type: typeof raw.type === "string" ? raw.type : "image/webp",
    bytes: Buffer.from(raw.data, "base64"),
  };
};
