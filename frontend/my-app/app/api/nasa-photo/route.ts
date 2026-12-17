import { NASA_PHOTO_ORIGIN, NASA_PHOTO_PATH } from "../../nasa/model/nasaPhotoSource";

const imageTypes = new Set(["image/jpeg", "image/png", "image/webp"]);

export async function GET(request: Request) {
  const path = new URL(request.url).searchParams.get("path") ?? "";
  if (!NASA_PHOTO_PATH.test(path)) return new Response(null, { status: 400 });

  try {
    const upstream = await fetch(new URL(path, NASA_PHOTO_ORIGIN), {
      redirect: "error",
      signal: AbortSignal.timeout(8000),
    });
    const type = upstream.headers.get("content-type")?.split(";")[0] ?? "";
    if (!upstream.ok || !upstream.body || !imageTypes.has(type)) {
      await upstream.body?.cancel();
      return new Response(null, { status: 502 });
    }
    return new Response(upstream.body, {
      headers: { "Content-Type": type, "Cache-Control": "public, max-age=86400", "X-Content-Type-Options": "nosniff" },
    });
  } catch {
    return new Response(null, { status: 502 });
  }
}
