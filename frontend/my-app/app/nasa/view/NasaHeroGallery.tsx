"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ScienceIcon } from "../../components/ScienceIcon";

export type HeroPhoto = { id: string; title: string; src: string };

const PHOTO_DELAY = 20_000;

export function NasaHeroGallery({ photos }: { photos: HeroPhoto[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [shown, setShown] = useState<HeroPhoto | null>(null);
  const [failed, setFailed] = useState<string[]>([]);
  const available = photos.filter((photo) => !failed.includes(photo.id));
  const candidate = available.length ? available[index % available.length] : undefined;
  const caption = shown ?? candidate;

  useEffect(() => {
    if (paused || available.length < 2) return;
    const timer = window.setTimeout(() => setIndex((current) => current + 1), PHOTO_DELAY);
    return () => window.clearTimeout(timer);
  }, [index, paused, available.length]);

  const images = candidate && candidate.id !== shown?.id
    ? shown ? [shown, candidate] : [candidate]
    : shown ? [shown] : [];

  return (
    <>
      {images.map((photo) => (
        <div key={photo.id} className={`pointer-events-none absolute inset-0 -z-20 ${shown && shown.id !== photo.id ? "opacity-0" : ""}`}>
          <Image
            src={photo.src}
            alt=""
            fill
            sizes="100vw"
            loading="eager"
            unoptimized
            className="object-cover object-[60%_center] sm:object-center"
            onLoad={() => setShown(photo)}
            onError={() => setFailed((current) => current.includes(photo.id) ? current : [...current, photo.id])}
          />
        </div>
      ))}
      <div className="pointer-events-none mx-auto max-w-[1328px] px-5 pb-6 sm:px-10 lg:absolute lg:inset-x-0 lg:bottom-14 lg:flex lg:justify-end lg:px-12 lg:pb-0">
        <div className="pointer-events-auto flex w-fit max-w-full items-center gap-2 rounded-lg border border-[#435574] bg-[#080d1d] pr-1 pl-3 text-sm text-[#d6e3fb] lg:max-w-[45%]">
          <ScienceIcon name="target" />
          {caption ? (
            <a
              href={`https://images.nasa.gov/details/${encodeURIComponent(caption.id)}`}
              className="inline-flex min-h-11 min-w-0 items-center gap-2 hover:underline"
            >
              <span className="truncate" title={caption.title}>NASA · {caption.title}</span>
              <ScienceIcon name="external" />
            </a>
          ) : (
            <span className="flex min-h-11 items-center pr-2">Zdjęcia NASA są niedostępne</span>
          )}
          {available.length > 1 && (
            <button
              type="button"
              onClick={() => setPaused((current) => !current)}
              aria-label={paused ? "Wznów zmianę zdjęć NASA" : "Wstrzymaj zmianę zdjęć NASA"}
              className="min-h-11 shrink-0 cursor-pointer rounded-md px-3 text-sm font-semibold text-accent hover:bg-panel"
            >
              {paused ? "Wznów" : "Pauza"}
            </button>
          )}
        </div>
      </div>
    </>
  );
}
