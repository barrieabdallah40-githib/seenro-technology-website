import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-[#e5ece7] bg-[#f7f9f7]">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.6fr_1fr_1fr] lg:px-10 lg:py-20">
        <div>
          <Link href="/" className="inline-flex items-center gap-3">
            <img
              src="/seenro-symbol.png"
              alt="SEENRO Technology logo"
              width={44}
              height={44}
              className="h-11 w-11 shrink-0 rounded-xl border border-[#dce6df] object-cover shadow-xs"
            />
            <div>
              <span className="block text-2xl font-black leading-none tracking-[-0.075em] text-[#14251e]">
                SEENRO<span className="text-[#1479ed]">.</span>
              </span>
              <span className="mt-1 block text-[9px] font-bold tracking-[0.34em] text-[#718078]">
                TECHNOLOGY
              </span>
            </div>
          </Link>
          <p className="mt-6 max-w-md text-[15px] leading-8 text-[#63736a]">
            Building technology that makes digital innovation more accessible
            and empowers people and organisations to shape their own digital
            future.
          </p>
          <p className="mt-5 text-sm font-semibold text-[#087c54]">
            Foundations, not patchwork.
          </p>
        </div>

        <nav aria-label="Footer navigation" className="grid content-start gap-4 text-sm">
          <h2 className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-[#14251e]">
            Explore
          </h2>
          <Link className="text-[#63736a] transition hover:text-[#087c54]" href="/solutions">Solutions</Link>
          <Link className="text-[#63736a] transition hover:text-[#087c54]" href="/core">SEENRO Core</Link>
          <Link className="text-[#63736a] transition hover:text-[#087c54]" href="/security-ai">Security &amp; AI</Link>
          <Link className="text-[#63736a] transition hover:text-[#087c54]" href="/about">About SEENRO</Link>
          <Link className="text-[#63736a] transition hover:text-[#087c54]" href="/contact">Contact</Link>
          <Link className="text-[#63736a] transition hover:text-[#087c54]" href="/faq">Frequently Asked Questions</Link>
        </nav>

        <div className="text-sm leading-7">
          <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-[#14251e]">
            Company
          </h2>
          <p className="font-bold tracking-wide text-[#14251e]">ABDALLAH BARRIE</p>
          <p className="text-[#63736a]">Founder &amp; CEO</p>
          <p className="mt-4 text-[#63736a]">Sierra Leone</p>
          <a
            href="mailto:barrievhernor879@gmail.com"
            className="mt-2 inline-block text-sm font-medium text-[#1479ed] transition-colors hover:text-[#0d5fbd]"
          >
            barrievhernor879@gmail.com
          </a>
        </div>
      </div>

      <div className="border-t border-[#e5ece7]">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-xs text-[#718078] sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">
          <span>© {new Date().getFullYear()} SEENRO Technology. All rights reserved.</span>
          <span>Building with clarity, independence and care.</span>
        </div>
      </div>
    </footer>
  );
}
