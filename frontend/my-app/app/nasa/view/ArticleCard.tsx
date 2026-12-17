import Link from "next/link";
import { ScienceIcon } from "../../components/ScienceIcon";
import type { NasaArticle } from "../model/NasaArticle";
import { createArticleMedia } from "./ArticleMedia";
import { ArticleDate } from "./ArticleDate";

// One card template shared by every article, whatever media it has.
// The title link stretches over the whole card, so a click anywhere
// opens the article; only the photo sits above it and opens the modal.
export function ArticleCard({ article }: { article: NasaArticle }) {
  const media = createArticleMedia(article.image_url);

  return (
    <article className="relative flex min-w-0 flex-col overflow-hidden rounded-xl border border-line bg-panel hover:border-[#5a78a7]">
      {media.render(article.title)}
      <div className="flex flex-1 flex-col gap-3 p-5">
        <ArticleDate value={article.date_created} />
        <h3 className="text-lg leading-snug font-semibold tracking-tight wrap-anywhere">
          <Link
            href={`/nasa/${encodeURIComponent(article.nasa_id)}`}
            prefetch={false}
            className="after:absolute after:inset-0 after:rounded-xl focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-accent"
          >
            {article.title}
          </Link>
        </h3>
        {article.description && (
          <p className="line-clamp-2 text-sm leading-relaxed wrap-anywhere text-muted">
            {article.description}
          </p>
        )}
        <span aria-hidden="true" className="mt-auto inline-flex min-h-8 items-center gap-2 pt-2 text-sm font-semibold text-accent">
          Czytaj artykuł <ScienceIcon name="arrow" />
        </span>
      </div>
    </article>
  );
}
