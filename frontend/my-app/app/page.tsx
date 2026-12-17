import { Suspense } from "react";
import { ScienceIcon } from "./components/ScienceIcon";
import { ArticleSearch } from "./nasa/view/ArticleSearch";

export default function Home({ searchParams }: PageProps<"/">) {
  return (
    <main className="flex-1">
      <section aria-labelledby="hero-title" className="relative isolate border-b border-line bg-[#080d1d]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[url('/nasa-nebula.webp')] bg-cover bg-[position:60%_center] sm:bg-center" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,#080d1d_0%,#080d1d_24%,#080d1de0_40%,#080d1d26_80%),linear-gradient(0deg,#080d1d_0%,transparent_52%)] max-sm:bg-[linear-gradient(90deg,#080d1df5,#080d1d94),linear-gradient(0deg,#080d1d,transparent)]" />
        <div className="relative mx-auto max-w-[1328px] px-5 pt-16 pb-10 sm:px-10 sm:pt-24 sm:pb-14 lg:px-12">
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#365176] bg-[#122140] px-3.5 py-1.5 font-mono text-[12px] font-medium tracking-[0.13em] text-accent uppercase">
            <span className="size-1.5 rounded-full bg-accent" />
            Archiwum NASA
          </div>
          <h1 id="hero-title" className="max-w-3xl text-[clamp(2.5rem,8.4vw,6.5rem)] leading-[0.97] font-semibold tracking-[-0.07em] text-foreground">
            Odkrywaj<br /><span className="text-[#a9c7ff]">Wszechświat.</span>
          </h1>
          <p className="mt-6 max-w-[30rem] text-base leading-relaxed text-muted sm:text-lg">
            Przeszukuj archiwum NASA. Zobacz zdjęcia odległych galaktyk i poznaj historie misji, które zmieniły nasze spojrzenie na kosmos.
          </p>
          <a href="#artykuly" className="mt-8 inline-flex min-h-12 items-center gap-3 rounded-lg bg-accent px-5 text-sm font-semibold text-[#090f20] hover:bg-[#c3d7ff]">
            Przeglądaj archiwum <ScienceIcon name="down" />
          </a>
          <div className="mt-10 flex items-center gap-3 font-mono text-[12px] tracking-[0.14em] text-[#c3d2ed] uppercase sm:mt-14">
            <span className="w-7 border-t border-accent" />
            01 / Eksploracja kosmosu
          </div>
          <span className="absolute right-12 bottom-14 hidden items-center gap-2 rounded-md bg-[#080d1d] px-3 py-2 font-mono text-[12px] tracking-widest text-[#c3d2ed] uppercase lg:inline-flex">
            <ScienceIcon name="target" /> Wizualizacja mgławicy
          </span>
        </div>
      </section>

      <section id="artykuly" aria-labelledby="archive-title" className="mx-auto max-w-[1328px] px-5 py-10 sm:px-10 sm:py-14 lg:px-12">
        <div className="mb-7">
          <p className="mb-3 flex items-center gap-2.5 font-mono text-[12px] tracking-[0.15em] text-accent uppercase">
            <ScienceIcon name="database" /> Biblioteka cyfrowa
          </p>
          <h2 id="archive-title" className="text-3xl font-semibold tracking-[-0.04em] sm:text-[2.75rem]">Artykuły NASA</h2>
          <p className="mt-2 text-base text-muted">Znajdź artykuły i zdjęcia według tematu, misji lub obiektu.</p>
        </div>
        <Suspense fallback={<p role="status" className="text-muted">Ładowanie archiwum…</p>}>
          <ArticleSearch searchParams={searchParams} />
        </Suspense>
      </section>
    </main>
  );
}
