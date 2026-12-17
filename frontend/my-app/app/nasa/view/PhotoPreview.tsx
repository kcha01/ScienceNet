"use client";

import Image from "next/image";
import { useRef, type MouseEvent } from "react";

type PhotoPreviewProps = {
  src: string;
  title: string;
};

// Thumbnail that opens the full photo in a native modal <dialog>.
export function PhotoPreview({ src, title }: PhotoPreviewProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const closeOnBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) {
      event.currentTarget.close();
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        aria-label={`Powiększ zdjęcie: ${title}`}
        className="relative z-10 aspect-video w-full cursor-zoom-in overflow-hidden rounded-lg bg-zinc-100 dark:bg-zinc-900"
      >
        <Image
          src={src}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, 640px"
          className="object-cover transition-transform hover:scale-105"
        />
      </button>

      <dialog
        ref={dialogRef}
        onClick={closeOnBackdropClick}
        aria-label={title}
        className="m-auto w-[90vw] max-w-5xl rounded-lg bg-white text-black backdrop:bg-black/80 dark:bg-black dark:text-zinc-50"
      >
        <div className="flex flex-col gap-4 p-6">
          <div className="relative h-[70vh] w-full">
            <Image
              src={src}
              alt={title}
              fill
              sizes="90vw"
              className="object-contain"
            />
          </div>
          <div className="flex items-center justify-between gap-4">
            <p className="text-lg font-semibold">{title}</p>
            <form method="dialog">
              <button
                type="submit"
                className="flex h-12 items-center justify-center rounded-full bg-foreground px-5 text-base font-medium text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc]"
              >
                Zamknij
              </button>
            </form>
          </div>
        </div>
      </dialog>
    </>
  );
}
