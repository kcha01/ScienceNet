import { Suspense } from "react";
import { ApodRepository } from "../model/ApodRepository";
import { createApodSearch, type ApodSearch, type ApodSearchParams } from "../model/ApodSearch";
import { ApodGallery } from "./ApodGallery";
import { ApodSearchForm } from "./ApodSearchForm";

const messageClass = "rounded-xl border border-line bg-panel p-5";

// Reads the search from the URL and renders the forms with the results.
export async function ApodExplorer({ searchParams }: { searchParams: Promise<ApodSearchParams> }) {
  const search = createApodSearch(await searchParams);

  return (
    <>
      <ApodSearchForm firstDay={search.range.start_date} />
      <section aria-labelledby="apod-results" className="mt-8 border-t border-line pt-6">
        <h2 id="apod-results" className="mb-5 text-2xl font-semibold tracking-tight first-letter:uppercase">{search.heading}</h2>
        <Suspense key={search.heading} fallback={<p role="status" className="text-muted">Ładowanie zdjęć…</p>}>
          <ApodResults search={search} />
        </Suspense>
      </section>
    </>
  );
}

async function ApodResults({ search }: { search: ApodSearch }) {
  const batch = await ApodRepository.getInstance().findBatch(search.range).catch(() => null);
  if (!batch) {
    return <p role="alert" className={`${messageClass} text-red-300`}>Nie udało się pobrać zdjęć z NASA. Spróbuj ponownie za chwilę.</p>;
  }
  if (!batch.entries.length) {
    return <p role="status" className={`${messageClass} text-muted`}>{search.emptyMessage}</p>;
  }
  return <ApodGallery firstBatch={batch} startDate={search.range.start_date} />;
}
