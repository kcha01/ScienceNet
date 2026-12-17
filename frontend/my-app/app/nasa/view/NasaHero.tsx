import { randomInt } from "node:crypto";
import { connection } from "next/server";
import { NasaArticleRepository } from "../model/NasaArticleRepository";
import { NASA_PHOTO_ORIGIN, NASA_PHOTO_PATH } from "../model/nasaPhotoSource";
import { NasaHeroGallery, type HeroPhoto } from "./NasaHeroGallery";

const subjects = ["Hubble nebula", "spiral galaxy"];

export async function NasaHero() {
  await connection();
  const repository = NasaArticleRepository.getInstance();
  const results = await Promise.allSettled(subjects.map((subject) =>
    repository.search(subject, { signal: AbortSignal.timeout(5000), next: { revalidate: 3600 } }),
  ));
  const pool = new Map<string, HeroPhoto>();
  for (const result of results) {
    if (result.status !== "fulfilled") continue;
    for (const { nasa_id, title, image_url } of result.value.articles) {
      if (!image_url?.startsWith(`${NASA_PHOTO_ORIGIN}/`)) continue;
      const { pathname } = new URL(image_url);
      if (!NASA_PHOTO_PATH.test(pathname)) continue;
      const src = `/api/nasa-photo?${new URLSearchParams({ path: pathname })}`;
      pool.set(nasa_id, { id: nasa_id, title, src });
    }
  }

  const photos = [...pool.values()];
  const selection: HeroPhoto[] = [];
  while (photos.length && selection.length < 16) {
    const index = randomInt(photos.length);
    selection.push(photos.splice(index, 1)[0]);
  }

  return <NasaHeroGallery photos={selection} />;
}
