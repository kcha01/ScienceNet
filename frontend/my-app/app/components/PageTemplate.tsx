import type { ReactNode } from "react";

// Shared page frame: grey background with a centred white content column.
export function PageTemplate({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-1 justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex w-full max-w-3xl flex-col gap-10 bg-white px-16 py-24 dark:bg-black">
        {children}
      </main>
    </div>
  );
}
