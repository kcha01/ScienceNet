import type { Metadata } from "next";
import { Suspense } from "react";
import { PageTemplate } from "../components/PageTemplate";
import { ArticleSearch } from "./view/ArticleSearch";

export const metadata: Metadata = {
  title: "NASA",
  description: "Czytaj artykuły NASA i oglądaj zdjęcia z kosmosu.",
};

export default function NasaPage({ searchParams }: PageProps<"/nasa">) {
  return (
    <PageTemplate>
      <div className="flex flex-col gap-4">
        <h1 className="text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
          Artykuły NASA
        </h1>
        <p className="text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          Wyszukaj temat, kliknij artykuł, aby go przeczytać, albo kliknij
          zdjęcie, aby je powiększyć.
        </p>
      </div>

      <Suspense
        fallback={
          <p className="text-lg text-zinc-600 dark:text-zinc-400">
            Ładowanie artykułów…
          </p>
        }
      >
        <ArticleSearch searchParams={searchParams} />
      </Suspense>
    </PageTemplate>
  );
}
