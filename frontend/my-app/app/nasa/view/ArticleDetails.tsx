import { notFound } from "next/navigation";
import Link from "next/link";
import { ScienceIcon } from "../../components/ScienceIcon";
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
      <p role="alert" className="text-lg text-red-300">
        Nie udało się pobrać artykułu. Sprawdź, czy backend działa.
      </p>
    );
  }
  if (article === null) {
    notFound();
  }

  return (
    <article className="flex flex-col gap-6">
      <Link href="/#artykuly" className="inline-flex min-h-11 w-fit items-center gap-2 text-sm font-semibold text-accent hover:underline">
        <ScienceIcon name="arrow" className="size-4 rotate-180" /> Wróć do archiwum
      </Link>
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl leading-tight font-semibold tracking-tight wrap-anywhere sm:text-5xl">
          {article.title}
        </h1>
        <ArticleDate value={article.date_created} />
      </div>
      <div className="overflow-hidden rounded-xl border border-line">
        {createArticleMedia(article.image_url).render(article.title)}
      </div>
      {article.description && (
        <p className="text-lg leading-8 wrap-anywhere whitespace-pre-line text-muted">
          {article.description}
        </p>
      )}
    </article>
  );
}
