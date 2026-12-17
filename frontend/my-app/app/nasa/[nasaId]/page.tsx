import type { Metadata } from "next";
import { Suspense } from "react";
import { PageTemplate } from "../../components/PageTemplate";
import { ArticleDetails } from "../view/ArticleDetails";

export const metadata: Metadata = {
  title: "Artykuł NASA",
  description: "Pełna treść artykułu NASA ze zdjęciem.",
};

export default function NasaArticlePage({
  params,
}: PageProps<"/nasa/[nasaId]">) {
  return (
    <PageTemplate>
      <Suspense
        fallback={
          <p className="text-lg text-zinc-600 dark:text-zinc-400">
            Ładowanie artykułu…
          </p>
        }
      >
        <ArticleDetails params={params} />
      </Suspense>
    </PageTemplate>
  );
}
