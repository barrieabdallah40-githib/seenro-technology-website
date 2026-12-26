import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/[0.08]">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 sm:px-6 md:grid-cols-[1.5fr_1fr_1fr] lg:px-8">
        <div>
          <Link href="/" className="text-sm font-black tracking-[0.18em] text-paper">SEENRO<span className="ml-2 text-[9px] tracking-[0.28em] text-[#a5b9af]">TECHNOLOGY</span></Link>
          <p className="mt-4 max-w-sm text-sm leading-7 text-[#9fb1a7]">Independent technology, built for practical and foundational use.</p>
        </div>
        <nav aria-label="Footer navigation" className="grid content-start gap-2 text-sm">
          <Link className="text-[#b4c5bd] hover:text-mint" href="/about">About</Link>
          <Link className="text-[#b4c5bd] hover:text-mint" href="/solutions">Solutions</Link>
          <Link className="text-[#b4c5bd] hover:text-mint" href="/contact">Contact</Link>
        </nav>
        <div className="text-sm leading-7 text-[#9fb1a7]">
          <p className="font-semibold text-paper">ABDALLAH BARRIE</p>
          <p>Founder &amp; CEO</p>
          <p className="mt-3">Sierra Leone</p>
        </div>
      </div>
      <div className="mx-auto flex max-w-6xl flex-col gap-2 border-t border-white/[0.08] px-5 py-5 text-xs text-[#82958b] sm:px-6 md:flex-row md:justify-between lg:px-8">
        <span>© 2026 SEENRO Technology</span>
        <span>Building with clarity and care</span>
      </div>
    </footer>
  );
}
