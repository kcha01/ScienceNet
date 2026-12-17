import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "O nas",
  description: "Poznaj nasz zespół i to, czym się zajmujemy.",
};

export default function AboutPage() {
  return (
    <div className="flex flex-1 justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex w-full max-w-3xl flex-col gap-10 bg-white px-16 py-24 dark:bg-black">
        <h1 className="text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
          O nas
        </h1>

        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-semibold text-black dark:text-zinc-50">
            Kim jesteśmy
          </h2>
          <p className="text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Jesteśmy zespołem, który tworzy nowoczesne rozwiązania łączące
            naukę, dane i sztuczną inteligencję. Tutaj opisz krótko historię
            projektu i ludzi, którzy za nim stoją.
          </p>
        </section>

        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-semibold text-black dark:text-zinc-50">
            Czym się zajmujemy
          </h2>
          <ul className="flex list-disc flex-col gap-2 pl-6 text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            <li>Budujemy aplikacje webowe w Next.js.</li>
            <li>Rozwijamy usługi backendowe w Pythonie.</li>
            <li>Wdrażamy modele AI w praktycznych zastosowaniach.</li>
          </ul>
        </section>

        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-semibold text-black dark:text-zinc-50">
            Nasze wartości
          </h2>
          <p className="text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Stawiamy na przejrzystość, jakość kodu i otwartą współpracę.
          </p>
        </section>

        <Link
          href="/kontakt"
          className="flex h-12 w-full items-center justify-center rounded-full bg-foreground px-5 text-base font-medium text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] sm:w-fit"
        >
          Skontaktuj się z nami
        </Link>
      </main>
    </div>
  );
}
