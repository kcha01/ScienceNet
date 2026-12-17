import { notFound } from "next/navigation";
import { NasaArticleRepository } from "../model/NasaArticleRepository";
import { createArticleMedia } from "./ArticleMedia";
import { ArticleDate } from "./ArticleDate";

// Full view of a single article picked by its nasa_id from the URL.
export async function ArticleDetails({
  params,
}: {
  params: Promise<{ nasaId: string }>;
}) {
  const { nasaId } = await params;
  const article = await NasaArticleRepository.getInstance()
    .findById(decodeURIComponent(nasaId))
    .catch(() => undefined);

  if (article === undefined) {
    return (
      <p role="alert" className="text-lg text-red-600 dark:text-red-400">
        Nie udało się pobrać artykułu. Sprawdź, czy backend działa.
      </p>
    );
  }
  if (article === null) {
    notFound();
  }

  return (
    <article className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
          {article.title}
        </h1>
        <ArticleDate value={article.date_created} />
      </div>
      {createArticleMedia(article.image_url).render(article.title)}
      {article.description && (
        <p className="whitespace-pre-line text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          {article.description}
        </p>
      )}
    </article>
  );
}
