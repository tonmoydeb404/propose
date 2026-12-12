import { getStoredImage } from "@/lib/firestore-rest";

// uploaded photos live in Firestore (no paid Storage bucket needed); this serves them as normal,
// long-cached image URLs. Uploads are immutable — a new photo always gets a new id.
export async function GET(
  _request: Request,
  ctx: RouteContext<"/api/img/[id]">,
) {
  const { id } = await ctx.params;
  const image = await getStoredImage(id);

  if (!image) return new Response("Not found", { status: 404 });

  return new Response(new Uint8Array(image.bytes), {
    headers: {
      "Content-Type": image.type,
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
