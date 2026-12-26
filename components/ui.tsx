import Link from "next/link";
import type { ReactNode } from "react";

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="mb-5 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#087c54]">
      <span className="h-1.5 w-1.5 rounded-full bg-[#087c54]" />
      {children}
    </p>
  );
}

export function PageHero({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  lead: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-[#edf1ed] bg-gradient-to-br from-white via-white to-[#f0f7f2]">
      <div className="mx-auto max-w-7xl px-5 pb-20 pt-20 sm:px-8 sm:pb-24 sm:pt-24 lg:px-10 lg:pb-28 lg:pt-28">
        <div className="max-w-5xl">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="max-w-5xl text-[clamp(2.8rem,8vw,6.7rem)] font-black leading-[0.98] tracking-[-0.065em] text-[#14251e]">
            {title}
          </h1>
          <p className="mt-8 max-w-3xl text-lg leading-8 text-[#63736a] sm:text-xl sm:leading-9">
            {lead}
          </p>
          {children ? <div className="mt-9">{children}</div> : null}
        </div>
      </div>
    </section>
  );
}

export function Card({
  title,
  children,
  className = "",
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <article
      className={`group rounded-2xl border border-[#e4ebe6] bg-white p-6 shadow-[0_8px_30px_rgba(20,48,35,0.04)] transition duration-300 hover:-translate-y-1 hover:border-[#b9d9c6] hover:shadow-[0_18px_42px_rgba(20,48,35,0.09)] sm:p-8 ${className}`}
    >
      <div className="mb-5 h-1 w-10 rounded-full bg-[#087c54] transition-all duration-300 group-hover:w-16" />
      <h3 className="text-xl font-bold tracking-[-0.035em] text-[#14251e]">
        {title}
      </h3>
      <div className="mt-4 text-[15px] leading-8 text-[#63736a]">
        {children}
      </div>
    </article>
  );
}

export function StatusBadge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-[#cce6d6] bg-[#edf7f0] px-3.5 py-1.5 text-xs font-bold text-[#087c54]">
      <span className="h-1.5 w-1.5 rounded-full bg-[#159b69]" />
      {children}
    </span>
  );
}

export function ActionLink({
  href,
  children,
  secondary = false,
}: {
  href: string;
  children: ReactNode;
  secondary?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-12 items-center justify-center rounded-xl px-6 py-3 text-sm font-bold transition duration-200 ${
        secondary
          ? "border border-[#dce7df] bg-white text-[#14251e] hover:border-[#9cc9ad] hover:bg-[#f5faf6] hover:text-[#087c54]"
          : "border border-[#087c54] bg-[#087c54] text-white shadow-[0_8px_20px_rgba(8,124,84,0.16)] hover:-translate-y-0.5 hover:border-[#075b40] hover:bg-[#075b40]"
      }`}
    >
      {children}
    </Link>
  );
}
