import { ScienceIcon } from "../../components/ScienceIcon";
import { createArticleMedia } from "../../nasa/view/ArticleMedia";
import { ArticleDate } from "../../nasa/view/ArticleDate";
import type { ApodEntry } from "../model/Apod";

export function ApodCard({ entry }: { entry: ApodEntry }) {
  const isPhoto = entry.media_type === "image";

  return (
    <article className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-line bg-panel">
      {createArticleMedia(entry.image_url).render(entry.title)}
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <ArticleDate value={entry.date} />
          {!isPhoto && (
            <span className="rounded-md border border-[#365176] bg-[#122140] px-2 py-0.5 text-xs font-medium text-accent">
              Wideo / animacja
            </span>
          )}
        </div>
        <h3 className="text-lg leading-snug font-semibold tracking-tight wrap-anywhere">{entry.title}</h3>
        <p className="text-sm wrap-anywhere text-muted">
          <span className="text-foreground">Autor:</span> {entry.credit}
        </p>
        <details className="text-sm text-muted">
          <summary className="min-h-8 cursor-pointer font-semibold text-foreground hover:text-accent">Opis</summary>
          <p lang="en" className="mt-1 leading-relaxed wrap-anywhere">{entry.explanation}</p>
        </details>
        <a
          href={entry.page_url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-flex min-h-8 w-fit items-center gap-2 pt-2 text-sm font-semibold text-accent hover:underline"
        >
          {isPhoto ? "Zobacz na stronie NASA" : "Obejrzyj na stronie NASA"} <ScienceIcon name="external" />
        </a>
      </div>
    </article>
  );
}
