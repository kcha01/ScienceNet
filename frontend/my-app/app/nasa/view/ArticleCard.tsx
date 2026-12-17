import Link from "next/link";
import type { NasaArticle } from "../model/NasaArticle";
import { createArticleMedia } from "./ArticleMedia";
import { ArticleDate } from "./ArticleDate";

// One card template shared by every article, whatever media it has.
// The title link stretches over the whole card, so a click anywhere
// opens the article; only the photo sits above it and opens the modal.
export function ArticleCard({ article }: { article: NasaArticle }) {
  const media = createArticleMedia(article.image_url);

  return (
    <article className="relative flex flex-col gap-4 rounded-lg border border-black/[.08] p-6 transition-colors hover:bg-black/[.02] dark:border-white/[.145] dark:hover:bg-white/[.03]">
      {media.render(article.title)}
      <div className="flex flex-col gap-2">
        <h2 className="text-xl font-semibold text-black dark:text-zinc-50">
          <Link
            href={`/nasa/${encodeURIComponent(article.nasa_id)}`}
            className="after:absolute after:inset-0"
          >
            {article.title}
          </Link>
        </h2>
        <ArticleDate value={article.date_created} />
      </div>
      {article.description && (
        <p className="line-clamp-3 text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          {article.description}
        </p>
      )}
    </article>
  );
}
