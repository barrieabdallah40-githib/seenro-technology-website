"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/solutions", label: "Solutions" },
  { href: "/about", label: "About" },
  { href: "/core", label: "SEENRO Core" },
  { href: "/security-ai", label: "Security & AI" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-ink/90 backdrop-blur-xl">
      <div className="mx-auto flex min-h-[72px] max-w-6xl items-center justify-between px-5 sm:px-6 lg:px-8">
        <Link href="/" className="shrink-0 text-[15px] font-black tracking-[0.18em] text-paper" aria-label="SEENRO Technology home">
          SEENRO
          <span className="mt-1 block text-[8px] font-bold tracking-[0.32em] text-[#a5b9af]">TECHNOLOGY</span>
        </Link>
        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-lg border border-white/10 text-paper md:hidden"
          aria-expanded={open}
          aria-controls="main-navigation"
          aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="relative h-4 w-5" aria-hidden="true">
            <span className={`absolute left-0 top-1 h-0.5 w-5 bg-current transition ${open ? "translate-y-[3px] rotate-45" : ""}`} />
            <span className={`absolute bottom-1 left-0 h-0.5 w-5 bg-current transition ${open ? "-translate-y-[3px] -rotate-45" : ""}`} />
          </span>
        </button>
        <nav
          id="main-navigation"
          aria-label="Main navigation"
          className={`${open ? "flex" : "hidden"} absolute left-0 top-[72px] w-full flex-col border-b border-white/10 bg-[#091512] px-5 py-4 md:static md:flex md:w-auto md:flex-row md:items-center md:border-0 md:bg-transparent md:p-0`}
        >
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={`relative px-2 py-3 text-sm font-semibold md:px-2.5 ${active ? "text-mint" : "text-[#b4c5bd] hover:text-paper"}`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
