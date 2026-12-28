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
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#e8eee9] bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex min-h-[104px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-3"
          aria-label="SEENRO Technology home"
          onClick={() => setOpen(false)}
        >
          <img
            src="/seenro-symbol.png"
            alt="SEENRO Technology logo"
            width={64}
            height={64}
            className="h-16 w-16 shrink-0 object-contain"
          />
          <div>
            <span className="block text-[22px] font-black leading-none tracking-[-0.075em] text-[#14251e]">
              SEENRO<span className="text-[#087c54]">.</span>
            </span>
            <span className="mt-1 block text-[8px] font-bold tracking-[0.34em] text-[#718078]">
              TECHNOLOGY
            </span>
          </div>
        </Link>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-xl border border-[#e4ebe6] text-[#14251e] hover:bg-[#f4f8f5] md:hidden"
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
          className={`${open ? "flex" : "hidden"} absolute left-0 top-[104px] w-full flex-col gap-1 border-b border-[#e8eee9] bg-white px-5 py-5 shadow-lg md:static md:flex md:w-auto md:flex-row md:items-center md:gap-1 md:border-0 md:bg-transparent md:p-0 md:shadow-none`}
        >
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={`rounded-lg px-3 py-2.5 text-sm font-semibold transition ${
                  active
                    ? "bg-[#eaf5ee] text-[#087c54]"
                    : "text-[#52635a] hover:bg-[#f4f8f5] hover:text-[#14251e]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="ml-1 mt-2 inline-flex min-h-11 items-center justify-center rounded-xl bg-[#087c54] px-5 text-sm font-bold text-white transition hover:bg-[#075b40] md:ml-2 md:mt-0"
          >
            Get in touch
          </Link>
        </nav>
      </div>
    </header>
  );
}
