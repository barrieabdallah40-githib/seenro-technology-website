import Link from "next/link";
import type { ReactNode } from "react";

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.22em] text-mint">{children}</p>;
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
    <section className="mx-auto max-w-6xl px-5 pb-16 pt-16 sm:px-6 sm:pb-20 sm:pt-20 lg:px-8 lg:pb-24 lg:pt-24">
      <div className="max-w-4xl">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="text-[clamp(2.7rem,11vw,6.5rem)] font-black leading-[0.94] tracking-[-0.065em] text-paper">{title}</h1>
        <p className="mt-7 max-w-3xl text-lg leading-8 text-[#a5b9af] sm:text-xl sm:leading-9">{lead}</p>
        {children}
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
    <article className={`rounded-2xl border border-white/[0.10] bg-gradient-to-br from-[#10271f]/95 to-[#091510]/95 p-6 ${className}`}>
      <h3 className="text-lg font-bold tracking-[-0.02em] text-paper">{title}</h3>
      <div className="mt-3 text-[15px] leading-7 text-[#a5b9af]">{children}</div>
    </article>
  );
}

export function StatusBadge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex rounded-full border border-mint/25 bg-mint/[0.08] px-3 py-1 text-xs font-bold text-mint">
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
      className={`inline-flex min-h-12 items-center justify-center rounded-xl px-5 py-3 text-sm font-bold transition ${
        secondary
          ? "border border-white/[0.14] bg-white/[0.025] text-paper hover:border-mint/50 hover:text-mint"
          : "border border-mint bg-mint text-[#06251a] hover:bg-[#70e8b8]"
      }`}
    >
      {children}
    </Link>
  );
}
