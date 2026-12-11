import { NextResponse } from "next/server";

/**
 * AI virtual staging endpoint used by the homepage staging studio.
 *
 * The browser uploads a room photo here; this route forwards it to the AI
 * staging provider configured in the environment and returns the staged image.
 *
 *   VIRTUAL_STAGING_API_URL  – provider endpoint that accepts multipart/form-data
 *                              with fields: image (file), room_type, style
 *   VIRTUAL_STAGING_API_KEY  – optional, sent as "Authorization: Bearer <key>"
 *
 * The provider may answer with the image bytes (image/*) or with JSON that
 * contains the result as a URL or data URL in one of: image, imageUrl,
 * image_url, url, output (string or first item of an array), result.
 */
export const runtime = "nodejs";
export const maxDuration = 120;

const MAX_BYTES = 10 * 1024 * 1024;
const TYPES = ["image/jpeg", "image/png", "image/webp"];

function pick(data: unknown): string | null {
  if (!data || typeof data !== "object") return null;
  const d = data as Record<string, unknown>;
  for (const key of ["image", "imageUrl", "image_url", "url", "output", "result"]) {
    const v = d[key];
    if (typeof v === "string" && v) return v;
    if (Array.isArray(v) && typeof v[0] === "string") return v[0];
    if (v && typeof v === "object") { const nested = pick(v); if (nested) return nested; }
  }
  return null;
}

export async function POST(req: Request) {
  const form = await req.formData().catch(() => null);
  const image = form?.get("image");
  const roomType = String(form?.get("roomType") ?? "bedroom").slice(0, 40);
  const style = String(form?.get("style") ?? "modern").slice(0, 40);

  if (!(image instanceof File)) return NextResponse.json({ error: "Please choose a photo to upload." }, { status: 400 });
  if (!TYPES.includes(image.type)) return NextResponse.json({ error: "Please upload a JPG, PNG or WebP photo." }, { status: 415 });
  if (image.size > MAX_BYTES) return NextResponse.json({ error: "That photo is larger than 10 MB. Please upload a smaller one." }, { status: 413 });

  const endpoint = process.env.VIRTUAL_STAGING_API_URL;
  if (!endpoint) {
    return NextResponse.json({ error: "AI staging isn't switched on yet. Please try again soon." }, { status: 503 });
  }

  const upstream = new FormData();
  upstream.append("image", image, image.name || "room.jpg");
  upstream.append("room_type", roomType);
  upstream.append("style", style);

  const headers: Record<string, string> = {};
  if (process.env.VIRTUAL_STAGING_API_KEY) headers.Authorization = `Bearer ${process.env.VIRTUAL_STAGING_API_KEY}`;

  let res: Response;
  try {
    res = await fetch(endpoint, { method: "POST", headers, body: upstream, signal: AbortSignal.timeout(110_000) });
  } catch {
    return NextResponse.json({ error: "Staging took too long. Please try again." }, { status: 504 });
  }
  if (!res.ok) return NextResponse.json({ error: "We couldn't stage this photo. Please try another one." }, { status: 502 });

  const type = res.headers.get("content-type") ?? "";
  if (type.startsWith("image/")) {
    const bytes = Buffer.from(await res.arrayBuffer());
    return NextResponse.json({ image: `data:${type.split(";")[0]};base64,${bytes.toString("base64")}` });
  }
  const result = pick(await res.json().catch(() => null));
  return result
    ? NextResponse.json({ image: result })
    : NextResponse.json({ error: "We couldn't stage this photo. Please try another one." }, { status: 502 });
}
