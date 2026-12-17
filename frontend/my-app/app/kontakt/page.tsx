import type { Metadata } from "next";
import { PageTemplate } from "../components/PageTemplate";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Kontakt",
  description: "Napisz do nas: odpowiemy najszybciej, jak to możliwe.",
};

export default function ContactPage() {
  return (
    <PageTemplate>
      <div className="flex flex-col gap-4">
        <h1 className="text-4xl font-semibold tracking-tight">Kontakt</h1>
        <p className="text-lg leading-8 text-muted">
          Masz pytanie lub pomysł na współpracę? Wypełnij formularz, a
          odezwiemy się najszybciej, jak to możliwe.
        </p>
      </div>

      <ContactForm />
    </PageTemplate>
  );
}
