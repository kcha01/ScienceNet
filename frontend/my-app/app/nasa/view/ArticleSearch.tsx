import Form from "next/form";
import Link from "next/link";
import { Suspense } from "react";
import { ScienceIcon } from "../../components/ScienceIcon";
import { NasaArticleRepository } from "../model/NasaArticleRepository";
import { ArticleCard } from "./ArticleCard";

const DEFAULT_QUERY = "Supernova";
const BATCH_SIZE = 12;

const topics = [
  { query: "Supernova", label: "Supernowe" },
  { query: "Mars", label: "Mars" },
  { query: "Galaxy", label: "Galaktyki" },
  { query: "Nebula", label: "Mgławice" },
  { query: "James Webb", label: "Teleskop Webba" },
];

const numberFormatter = new Intl.NumberFormat("pl-PL");
const pluralRules = new Intl.PluralRules("pl-PL");
const articleWord: Record<Intl.LDMLPluralRule, string> = {
  zero: "artykułów",
  one: "artykuł",
  two: "artykuły",
  few: "artykuły",
  many: "artykułów",
  other: "artykułu",
};

// Reads the query from the URL, asks the repository for articles
// and renders the search form, the hit counter and the list of results.
export async function ArticleSearch({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { q, limit } = await searchParams;
  const query = (typeof q === "string" && q.trim()) || DEFAULT_QUERY;
  const requestedLimit = typeof limit === "string" ? Number(limit) : BATCH_SIZE;
  const visibleLimit = Number.isSafeInteger(requestedLimit) ? Math.max(BATCH_SIZE, requestedLimit) : BATCH_SIZE;

  return (
    <>
      <Form action="/" scroll={false} role="search" className="flex flex-wrap gap-3 sm:flex-nowrap">
        <label htmlFor="q" className="sr-only">
          Szukaj artykułów
        </label>
        <div className="relative min-w-0 basis-full sm:flex-1">
          <ScienceIcon name="search" className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-accent" />
          <input
            key={query}
            id="q"
            name="q"
            type="search"
            defaultValue={query}
            placeholder="Np. Mars lub James Webb"
            className="min-h-[52px] w-full rounded-lg border border-[#435574] bg-panel py-3 pr-4 pl-12 text-base text-foreground placeholder:text-muted focus-visible:outline-offset-1"
          />
        </div>
        <button
          type="submit"
          className="flex min-h-[52px] w-full shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg bg-accent px-6 text-sm font-semibold text-[#090f20] hover:bg-[#c3d7ff] sm:w-fit"
        >
          Szukaj <ScienceIcon name="arrow" />
        </button>
      </Form>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="mr-2 text-sm font-medium text-muted">Popularne tematy:</span>
        {topics.map((topic) => {
          const active = topic.query.toLowerCase() === query.toLowerCase();
          return (
            <Link
              key={topic.query}
              href={`/?q=${encodeURIComponent(topic.query)}#artykuly`}
              prefetch={false}
              aria-current={active ? "true" : undefined}
              className={`inline-flex min-h-11 items-center rounded-lg border px-3.5 text-sm font-medium ${active ? "border-[#6c90c9] bg-[#1b3056] text-[#dbe8ff]" : "border-line bg-panel text-muted hover:border-accent hover:text-foreground"}`}
            >
              {topic.label}
            </Link>
          );
        })}
      </div>
      <div className="mt-7 border-t border-line pt-5">
        <Suspense key={query} fallback={<p role="status" className="text-muted">Ładowanie wyników…</p>}>
          <ArticleResults query={query} limit={visibleLimit} />
        </Suspense>
      </div>
    </>
  );
}

async function ArticleResults({ query, limit }: { query: string; limit: number }) {
  const result = await NasaArticleRepository.getInstance().search(query).catch(() => null);
  if (!result) {
    return <p role="alert" className="rounded-xl border border-line bg-panel p-5 text-red-300">Nie udało się połączyć z archiwum NASA. Spróbuj ponownie za chwilę.</p>;
  }
  const visible = result.articles.slice(0, limit);
  const hasMore = visible.length < result.articles.length;
  return (
    <>
      <div role="status" className="mb-5 flex flex-wrap items-baseline justify-between gap-2 text-sm text-muted">
        <p className="min-w-0 wrap-anywhere">Wyniki dla: <strong className="text-foreground">{query}</strong></p>
        <p className="font-mono">
          {numberFormatter.format(result.total_hits)} {articleWord[pluralRules.select(result.total_hits)]}
          {visible.length < result.total_hits && ` · pokazano ${numberFormatter.format(visible.length)}`}
        </p>
      </div>
      {result.articles.length ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((article) => (
            <ArticleCard key={article.nasa_id} article={article} />
          ))}
        </div>
      ) : (
        <p className="rounded-xl border border-line bg-panel p-5 text-muted">Brak wyników. Wpisz inną frazę lub wybierz jeden z popularnych tematów.</p>
      )}
      {hasMore && (
        <Link
          href={{ pathname: "/", query: { q: query, limit: limit + BATCH_SIZE } }}
          prefetch={false}
          scroll={false}
          className="mx-auto mt-7 flex min-h-11 w-fit items-center gap-2 rounded-lg border border-[#526782] bg-panel px-5 text-sm font-semibold text-accent hover:border-accent"
        >
          Pokaż więcej <ScienceIcon name="down" />
        </Link>
      )}
    </>
  );
}
