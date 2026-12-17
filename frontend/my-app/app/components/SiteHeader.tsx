"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { ScienceIcon } from "./ScienceIcon";

const links = [
  { href: "/", label: "Archiwum NASA" },
  { href: "/apod", label: "APOD" },
  { href: "/o-nas", label: "O nas" },
  { href: "/kontakt", label: "Kontakt" },
];

export function SiteHeader() {
  return (
    <header className="border-b border-line bg-[#090e1b]">
      <div className="mx-auto flex min-h-[72px] max-w-[1328px] flex-wrap items-center justify-between gap-x-5 px-5 py-2 sm:px-10 lg:px-12">
        <Link href="/" className="flex min-h-11 shrink-0 items-center gap-3">
          <span className="grid size-9 place-items-center rounded-lg border border-[#365176] bg-[#142341] text-accent">
            <ScienceIcon name="orbit" className="size-[22px]" />
          </span>
          <span className="text-sm font-bold tracking-[0.08em]">ScienceNet</span>
        </Link>
        <nav aria-label="Główna nawigacja" className="flex flex-wrap items-center gap-x-5 text-sm font-medium sm:gap-x-8">
          <Suspense fallback={<NavLinks pathname={null} />}>
            <CurrentNavLinks />
          </Suspense>
        </nav>
        <a href="https://images.nasa.gov/" className="hidden min-h-11 items-center gap-2 font-mono text-sm text-muted hover:text-foreground lg:inline-flex">
          images.nasa.gov <ScienceIcon name="external" />
        </a>
      </div>
    </header>
  );
}

function CurrentNavLinks() {
  return <NavLinks pathname={usePathname()} />;
}

function NavLinks({ pathname }: { pathname: string | null }) {
  return links.map(({ href, label }) => {
    const active = pathname === href;
    const inSection = active || (href === "/" && pathname?.startsWith("/nasa/"));
    return (
      <Link
        key={href}
        href={href}
        aria-current={active ? "page" : undefined}
        className={`inline-flex min-h-11 items-center border-b-2 ${inSection ? "border-accent text-accent" : "border-transparent text-muted hover:text-foreground"}`}
      >
        {label}
      </Link>
    );
  });
}
