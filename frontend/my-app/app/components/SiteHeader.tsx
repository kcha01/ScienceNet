"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";

const links = [
  { href: "/", label: "Strona główna" },
  { href: "/nasa", label: "NASA" },
  { href: "/o-nas", label: "O nas" },
  { href: "/kontakt", label: "Kontakt" },
];

export function SiteHeader() {
  return (
    <header className="w-full border-b border-black/[.08] bg-white dark:border-white/[.145] dark:bg-black">
      <nav
        aria-label="Główna nawigacja"
        className="mx-auto flex max-w-3xl items-center gap-6 px-16 py-4 text-sm font-medium"
      >
        {/* On routes with runtime params the pathname is unknown during
            prerendering, so the links render without highlight until then. */}
        <Suspense fallback={<NavLinks pathname={null} />}>
          <CurrentNavLinks />
        </Suspense>
      </nav>
    </header>
  );
}

function CurrentNavLinks() {
  return <NavLinks pathname={usePathname()} />;
}

function NavLinks({ pathname }: { pathname: string | null }) {
  return links.map(({ href, label }) => {
    const active = pathname === href;
    return (
      <Link
        key={href}
        href={href}
        aria-current={active ? "page" : undefined}
        className={
          active
            ? "text-black dark:text-zinc-50"
            : "text-zinc-600 transition-colors hover:text-black dark:text-zinc-400 dark:hover:text-zinc-50"
        }
      >
        {label}
      </Link>
    );
  });
}
