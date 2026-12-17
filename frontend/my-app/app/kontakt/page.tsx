import type { Metadata } from "next";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Kontakt",
  description: "Napisz do nas: odpowiemy najszybciej, jak to możliwe.",
};

export default function ContactPage() {
  return (
    <div className="flex flex-1 justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex w-full max-w-3xl flex-col gap-10 bg-white px-16 py-24 dark:bg-black">
        <div className="flex flex-col gap-4">
          <h1 className="text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            Kontakt
          </h1>
          <p className="text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Masz pytanie lub pomysł na współpracę? Wypełnij formularz, a
            odezwiemy się najszybciej, jak to możliwe.
          </p>
        </div>

        <ContactForm />
      </main>
    </div>
  );
}
