import type { ReactNode } from "react";

export function PageTemplate({ children }: { children: ReactNode }) {
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-9 px-5 py-12 sm:px-10 sm:py-20">
      {children}
    </main>
  );
}
