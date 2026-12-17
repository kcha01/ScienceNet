import type { Metadata } from "next";
import Link from "next/link";
import { PageTemplate } from "../components/PageTemplate";

export const metadata: Metadata = {
  title: "O nas",
  description: "Poznaj nasz zespół i to, czym się zajmujemy.",
};

export default function AboutPage() {
  return (
    <PageTemplate>
      <h1 className="text-4xl font-semibold tracking-tight">O nas</h1>

      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-semibold">Kim jesteśmy</h2>
        <p className="text-lg leading-8 text-muted">
          Jesteśmy zespołem, który tworzy nowoczesne rozwiązania łączące
          naukę, dane i sztuczną inteligencję. Tutaj opisz krótko historię
          projektu i ludzi, którzy za nim stoją.
        </p>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-semibold">Czym się zajmujemy</h2>
        <ul className="flex list-disc flex-col gap-2 pl-6 text-lg leading-8 text-muted">
          <li>Budujemy aplikacje webowe w Next.js.</li>
          <li>Rozwijamy usługi backendowe w Pythonie.</li>
          <li>Wdrażamy modele AI w praktycznych zastosowaniach.</li>
        </ul>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-semibold">Nasze wartości</h2>
        <p className="text-lg leading-8 text-muted">
          Stawiamy na przejrzystość, jakość kodu i otwartą współpracę.
        </p>
      </section>

      <Link
        href="/kontakt"
        className="flex min-h-12 w-full items-center justify-center rounded-lg bg-accent px-5 text-base font-semibold text-[#090f20] hover:bg-[#c3d7ff] sm:w-fit"
      >
        Skontaktuj się z nami
      </Link>
    </PageTemplate>
  );
}
