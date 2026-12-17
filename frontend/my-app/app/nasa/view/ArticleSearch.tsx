import Form from "next/form";
import { NasaArticleRepository } from "../model/NasaArticleRepository";
import { ArticleCard } from "./ArticleCard";

const DEFAULT_QUERY = "Supernova";

const inputClass =
  "w-full rounded-lg border border-black/[.08] bg-white px-4 py-3 text-base text-black outline-none transition-colors focus:border-black/40 dark:border-white/[.145] dark:bg-zinc-950 dark:text-zinc-50 dark:focus:border-white/40";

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
  const { q } = await searchParams;
  const query = (typeof q === "string" && q.trim()) || DEFAULT_QUERY;
  const result = await NasaArticleRepository.getInstance()
    .search(query)
    .catch(() => null);

  return (
    <>
      <Form action="/nasa" className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor="q" className="sr-only">
          Szukaj artykułów
        </label>
        <input
          id="q"
          name="q"
          type="search"
          defaultValue={query}
          className={inputClass}
        />
        <button
          type="submit"
          className="flex h-12 w-full shrink-0 items-center justify-center rounded-full bg-foreground px-5 text-base font-medium text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] sm:w-fit"
        >
          Szukaj
        </button>
      </Form>

      {result === null ? (
        <p role="alert" className="text-lg text-red-600 dark:text-red-400">
          Nie udało się pobrać artykułów. Sprawdź, czy backend działa.
        </p>
      ) : (
        <>
          <p
            role="status"
            className="text-lg text-zinc-600 dark:text-zinc-400"
          >
            Fraza „{query}”: znaleziono{" "}
            <strong className="font-semibold text-black dark:text-zinc-50">
              {numberFormatter.format(result.total_hits)}
            </strong>{" "}
            {articleWord[pluralRules.select(result.total_hits)]}
            {result.articles.length < result.total_hits &&
              `, wyświetlono ${result.articles.length}`}
            .
          </p>
          <div className="flex flex-col gap-6">
            {result.articles.map((article) => (
              <ArticleCard key={article.nasa_id} article={article} />
            ))}
          </div>
        </>
      )}
    </>
  );
}
