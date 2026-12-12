"use client";

import { normalizePage } from "@/lib/content";
import { db } from "@/lib/firebase";
import { dataUrlToBytes, isDataUrl } from "@/lib/images";
import { MAX_PAGES_PER_USER } from "@/lib/limits";
import type {
  ProposalAnswerValue,
  ProposalContent,
  ProposalPage,
} from "@/types/proposal";
import {
  Bytes,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from "firebase/firestore";

export class PageLimitError extends Error {}

const requireDb = () => {
  if (!db)
    throw new Error(
      "Firebase is not configured. Set NEXT_PUBLIC_FIREBASE_* env vars.",
    );
  return db;
};

const UPLOAD_PREFIX = "/api/img/";

const uploadedImageIds = (content: Pick<ProposalContent, "steps" | "finale">) =>
  [...content.steps.map((s) => s.image), content.finale.image]
    .filter((src) => src.startsWith(UPLOAD_PREFIX))
    .map((src) => src.slice(UPLOAD_PREFIX.length));

// swaps every draft data: URL for an uploaded /api/img/<id> URL (the same photo used twice uploads once)
const uploadDraftImages = async (
  content: ProposalContent,
  ownerUid: string,
): Promise<ProposalContent> => {
  const database = requireDb();
  const uploaded = new Map<string, string>();

  const resolve = async (src: string) => {
    if (!isDataUrl(src)) return src;
    const existing = uploaded.get(src);
    if (existing) return existing;

    const { type, bytes } = dataUrlToBytes(src);
    const ref = doc(collection(database, "images"));
    await setDoc(ref, {
      ownerUid,
      type,
      data: Bytes.fromUint8Array(bytes),
      createdAt: serverTimestamp(),
    });
    const url = `${UPLOAD_PREFIX}${ref.id}`;
    uploaded.set(src, url);
    return url;
  };

  const steps = [];
  for (const step of content.steps)
    steps.push({ ...step, image: await resolve(step.image) });
  const finaleImage = await resolve(content.finale.image);

  return {
    ...content,
    steps,
    finale: { ...content.finale, image: finaleImage },
  };
};

const deleteImages = async (ids: string[]) => {
  const database = requireDb();
  // best effort: a leftover image is harmless, a failed save is not
  await Promise.allSettled(
    ids.map((id) => deleteDoc(doc(database, "images", id))),
  );
};

const toDocument = (content: ProposalContent) => ({
  theme: content.theme,
  recipientName: content.recipientName.trim(),
  senderName: content.senderName.trim(),
  intro: content.intro.trim(),
  steps: content.steps.map((s) => ({
    id: s.id,
    text: s.text.trim(),
    image: s.image,
  })),
  finale: {
    question: content.finale.question.trim(),
    message: content.finale.message.trim(),
    image: content.finale.image,
  },
  replyUrl: content.replyUrl.trim(),
});

export const listMyPages = async (uid: string): Promise<ProposalPage[]> => {
  const snapshot = await getDocs(
    query(collection(requireDb(), "pages"), where("ownerUid", "==", uid)),
  );
  return snapshot.docs
    .map((d) => normalizePage(d.id, d.data()))
    .sort((a, b) => b.createdAt - a.createdAt);
};

export const getPage = async (pageId: string): Promise<ProposalPage | null> => {
  const snapshot = await getDoc(doc(requireDb(), "pages", pageId));
  return snapshot.exists() ? normalizePage(snapshot.id, snapshot.data()) : null;
};

// creates a page, atomically bumping the owner's page count so the cap can't be raced
export const createPage = async (
  ownerUid: string,
  draft: ProposalContent,
): Promise<string> => {
  const database = requireDb();
  const userRef = doc(database, "users", ownerUid);

  // check the cap before uploading photos, so a full account doesn't leave orphans behind
  const before = await getDoc(userRef);
  if ((before.data()?.pageCount ?? 0) >= MAX_PAGES_PER_USER)
    throw new PageLimitError();

  const content = await uploadDraftImages(draft, ownerUid);
  const pageRef = doc(collection(database, "pages"));

  try {
    await runTransaction(database, async (transaction) => {
      const userSnap = await transaction.get(userRef);
      const pageCount = userSnap.data()?.pageCount ?? 0;
      if (pageCount >= MAX_PAGES_PER_USER) throw new PageLimitError();

      transaction.set(pageRef, {
        ...toDocument(content),
        ownerUid,
        answer: null,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      transaction.set(userRef, { pageCount: pageCount + 1 }, { merge: true });
    });
  } catch (err) {
    await deleteImages(uploadedImageIds(content));
    throw err;
  }

  return pageRef.id;
};

export const updatePage = async (
  page: ProposalPage,
  draft: ProposalContent,
): Promise<void> => {
  const content = await uploadDraftImages(draft, page.ownerUid);
  await updateDoc(doc(requireDb(), "pages", page.id), {
    ...toDocument(content),
    updatedAt: serverTimestamp(),
  });

  const kept = new Set(uploadedImageIds(content));
  await deleteImages(uploadedImageIds(page).filter((id) => !kept.has(id)));
};

export const deletePage = async (page: ProposalPage): Promise<void> => {
  const database = requireDb();
  const userRef = doc(database, "users", page.ownerUid);

  await runTransaction(database, async (transaction) => {
    const userSnap = await transaction.get(userRef);
    const pageCount = userSnap.data()?.pageCount ?? 0;
    transaction.delete(doc(database, "pages", page.id));
    transaction.set(
      userRef,
      { pageCount: Math.max(0, pageCount - 1) },
      { merge: true },
    );
  });

  await deleteImages(uploadedImageIds(page));
};

// the recipient's tap — no sign-in; the rules only allow touching the `answer` field
export const recordAnswer = async (
  pageId: string,
  value: ProposalAnswerValue,
): Promise<void> => {
  if (!db) return;
  await updateDoc(doc(db, "pages", pageId), {
    answer: { value, at: Date.now() },
  });
};
