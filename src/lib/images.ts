"use client";

// photos are shrunk in the browser before they ever leave the device: small enough to keep in a
// local draft and to fit comfortably inside a single Firestore document

const MAX_EDGE = 1280;
const TARGET_BYTES = 350 * 1024;

const loadBitmap = async (
  file: Blob,
): Promise<ImageBitmap | HTMLImageElement> => {
  if ("createImageBitmap" in window) {
    try {
      return await createImageBitmap(file, { imageOrientation: "from-image" });
    } catch {}
  }
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    return img;
  } finally {
    URL.revokeObjectURL(url);
  }
};

const toBlob = (canvas: HTMLCanvasElement, type: string, quality: number) =>
  new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, quality));

const blobToDataUrl = (blob: Blob) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });

export const compressImage = async (file: File): Promise<string> => {
  if (!file.type.startsWith("image/"))
    throw new Error("That file isn't a photo.");

  const source = await loadBitmap(file);
  const width = "naturalWidth" in source ? source.naturalWidth : source.width;
  const height =
    "naturalHeight" in source ? source.naturalHeight : source.height;

  let edge = MAX_EDGE;
  let quality = 0.82;

  for (let attempt = 0; attempt < 6; attempt++) {
    const scale = Math.min(1, edge / Math.max(width, height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    canvas
      .getContext("2d")
      ?.drawImage(source, 0, 0, canvas.width, canvas.height);

    // Safari can't encode webp and silently hands back png — fall back to jpeg there
    let blob = await toBlob(canvas, "image/webp", quality);
    if (!blob || blob.type !== "image/webp")
      blob = await toBlob(canvas, "image/jpeg", quality);
    if (!blob) break;

    if (blob.size <= TARGET_BYTES || attempt === 5) return blobToDataUrl(blob);

    quality -= 0.1;
    edge = Math.round(edge * 0.85);
  }

  throw new Error("We couldn't read that photo. Try a different one.");
};

export const isDataUrl = (src: string) => src.startsWith("data:");

export const dataUrlToBytes = (dataUrl: string) => {
  const [meta, base64] = dataUrl.split(",");
  const type = meta.match(/data:(.*?);/)?.[1] ?? "image/webp";
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return { type, bytes };
};
