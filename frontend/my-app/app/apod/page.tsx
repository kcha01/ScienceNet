import type { Metadata } from "next";
import { Suspense } from "react";
import { ScienceIcon } from "../components/ScienceIcon";
import { ApodExplorer } from "./view/ApodExplorer";

export const metadata: Metadata = {
  title: "APOD",
  description: "Astronomiczne zdjęcie dnia NASA: nowe zdjęcie kosmosu na każdy dzień od 1995 roku.",
};

export default function ApodPage({ searchParams }: PageProps<"/apod">) {
  return (
    <main className="mx-auto w-full max-w-[1328px] flex-1 px-5 py-10 sm:px-10 sm:py-14 lg:px-12">
      <p className="mb-3 flex items-center gap-2.5 font-mono text-[12px] tracking-[0.15em] text-accent uppercase">
        <ScienceIcon name="target" /> Astronomy Picture of the Day
      </p>
      <h1 className="text-3xl font-semibold tracking-[-0.04em] sm:text-[2.75rem]">APOD</h1>
      <p className="mt-2 mb-7 max-w-2xl text-base text-muted">
        Astronomiczne zdjęcie dnia NASA. Przeglądaj najnowsze albo znajdź zdjęcie z wybranego dnia lub miesiąca, od 16 czerwca 1995.
      </p>
      <Suspense fallback={<p role="status" className="text-muted">Ładowanie zdjęć…</p>}>
        <ApodExplorer searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
