"use client";

import Image from "next/image";
import { useRef, useState, type MouseEvent } from "react";
import { ScienceIcon } from "../../components/ScienceIcon";

type PhotoPreviewProps = {
  src: string;
  title: string;
};

export function PhotoPlaceholder() {
  return (
    <div className="flex aspect-video w-full items-center justify-center gap-2 border-b border-line bg-[#131f36] text-sm text-muted">
      <ScienceIcon name="target" /> Zdjęcie niedostępne
    </div>
  );
}

// Thumbnail that opens the full photo in a native modal <dialog>.
export function PhotoPreview({ src, title }: PhotoPreviewProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [failedThumbnail, setFailedThumbnail] = useState(false);
  const [failedLarge, setFailedLarge] = useState(false);

  const closeOnBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) {
      event.currentTarget.close();
    }
  };

  if (failedThumbnail) return <PhotoPlaceholder />;

  return (
    <>
      <button
        type="button"
        onClick={() => {
          dialogRef.current?.showModal();
          setOpen(true);
        }}
        aria-label={`Powiększ zdjęcie: ${title}`}
        aria-haspopup="dialog"
        className="group/photo relative z-10 aspect-video w-full cursor-zoom-in overflow-hidden border-b border-line bg-[#131f36] focus-visible:-outline-offset-4"
      >
        <Image
          src={src}
          alt={title}
          fill
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 400px"
          className="object-cover motion-safe:transition-transform motion-safe:group-hover/photo:scale-105"
          onError={() => setFailedThumbnail(true)}
        />
        <span className="absolute right-3 bottom-3 grid size-8 place-items-center rounded-md border border-[#526782] bg-[#090e1b] text-foreground">
          <ScienceIcon name="expand" />
        </span>
      </button>

      <dialog
        ref={dialogRef}
        onClose={() => setOpen(false)}
        onClick={closeOnBackdropClick}
        aria-label={title}
        className="m-auto max-h-[92dvh] w-[90vw] max-w-5xl overflow-y-auto rounded-xl border border-line bg-panel text-foreground backdrop:bg-black/85"
      >
        <div className="flex flex-col gap-4 p-4 sm:p-6">
          <div className="relative grid h-[64dvh] w-full place-items-center rounded-lg bg-background">
            {open && (failedLarge ? (
              <p className="px-4 text-center text-sm text-muted">Nie udało się załadować powiększenia.</p>
            ) : (
              <Image
                src={src}
                alt={title}
                fill
                sizes="90vw"
                className="object-contain"
                onError={() => setFailedLarge(true)}
              />
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="min-w-0 text-base font-semibold wrap-anywhere">{title}</p>
            <form method="dialog">
              <button
                type="submit"
                className="inline-flex min-h-11 cursor-pointer items-center rounded-lg bg-accent px-4 text-sm font-semibold text-[#090f20] hover:bg-[#c3d7ff]"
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
