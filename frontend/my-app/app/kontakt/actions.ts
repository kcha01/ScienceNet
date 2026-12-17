"use server";

export type ContactState = {
  status: "idle" | "success" | "error";
  message: string;
  errors?: Partial<Record<"name" | "email" | "message", string>>;
  values?: { name: string; email: string; message: string };
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function sendContactMessage(
  _prevState: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const values = {
    name: String(formData.get("name") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
    message: String(formData.get("message") ?? "").trim(),
  };

  const errors: ContactState["errors"] = {};
  if (values.name.length < 2) errors.name = "Podaj imię (min. 2 znaki).";
  if (!EMAIL_RE.test(values.email)) errors.email = "Podaj poprawny adres e-mail.";
  if (values.message.length < 10)
    errors.message = "Wiadomość powinna mieć co najmniej 10 znaków.";

  if (Object.keys(errors).length > 0) {
    return {
      status: "error",
      message: "Popraw zaznaczone pola.",
      errors,
      values,
    };
  }

  // TODO: podłączyć faktyczną wysyłkę (np. e-mail albo endpoint backendu w Pythonie).
  // Na razie wiadomość jest tylko zapisywana w logach serwera.
  console.log("Nowa wiadomość z formularza kontaktowego:", values);

  return {
    status: "success",
    message: "Dziękujemy! Twoja wiadomość została przyjęta.",
  };
}
