import type { Metadata } from "next";
import Link from "next/link";
import {
  ActionLink,
  Card,
  Eyebrow,
  StatusBadge,
} from "@/components/ui";

export const metadata: Metadata = {
  title: "Building Technology for Africa's Digital Future",
  description:
    "SEENRO is building foundational technology and digital tools to make innovation more accessible and accelerate Africa's digital transformation.",
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: "website",
    siteName: "SEENRO Technology",
    title: "Building Technology for Africa's Digital Future",
    description:
      "SEENRO is building foundational technology and digital tools to make innovation more accessible and accelerate Africa's digital transformation.",
    url: '/',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&h=630&q=85',
        width: 1200,
        height: 630,
        alt: "Contemporary architecture representing the foundations of future technology",
      },
    ],
  },
};

const audiences = [
  {
    number: "01",
    title: "Individuals & creators",
    description:
      "Make technology more accessible so people can turn ideas into useful digital experiences and opportunities.",
  },
  {
    number: "02",
    title: "Developers & startups",
    description:
      "Build on stronger foundations, reduce unnecessary complexity and focus on creating products that matter.",
  },
  {
    number: "03",
    title: "Businesses",
    description:
      "Adopt digital tools, modernise operations and build more effective ways to serve customers.",
  },
  {
    number: "04",
    title: "Institutions",
    description:
      "Explore practical technology foundations that support digital services, innovation and long-term capability.",
  },
];

const principles = [
  {
    title: "Accessibility",
    description:
      "Technology should be easier to understand, access and use, regardless of where someone starts.",
  },
  {
    title: "Independence",
    description:
      "People and organisations should have greater ownership and control over their digital systems and data.",
  },
  {
    title: "Strong foundations",
    description:
      "Reliable infrastructure and thoughtful engineering should come before unnecessary complexity.",
  },
];

export default function HomePage() {
  return (
    <main>
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#f5f9f6]">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[540px] w-[540px] rounded-full bg-[#dcefe3] opacity-70 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-16 sm:px-8 sm:pb-24 sm:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-10 lg:pb-28 lg:pt-24">
          <div>
            <Eyebrow>Technology for a more connected future</Eyebrow>

            <h1 className="max-w-3xl text-[clamp(3.2rem,8vw,6.6rem)] font-black leading-[0.94] tracking-[-0.075em] text-[#14251e]">
              Building the foundations of{" "}
              <span className="text-[#087c54]">what comes next.</span>
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-8 text-[#63736a] sm:text-xl sm:leading-9">
              We are making technology more accessible, empowering people to
              build independently and helping accelerate Africa&apos;s digital
              transformation.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <ActionLink href="/solutions">Explore our solutions</ActionLink>
              <ActionLink href="/about" secondary>
                Discover SEENRO
              </ActionLink>
            </div>

            <div className="mt-12 flex items-center gap-3 border-t border-[#dfe9e2] pt-6">
              <span className="h-2 w-2 rounded-full bg-[#087c54]" />
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#63736a]">
                Independent technology. African roots. Global ambition.
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-[2rem] border border-white bg-white p-2 shadow-[0_30px_80px_rgba(22,61,39,0.13)]">
              <img
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=85"
                alt="Contemporary architecture representing the foundations of future technology"
                className="h-[350px] w-full rounded-[1.5rem] object-cover sm:h-[460px] lg:h-[540px]"
                fetchPriority="high"
                decoding="async"
              />
            </div>

            <div className="absolute -bottom-7 left-3 max-w-[260px] rounded-2xl border border-[#e4ebe6] bg-white p-5 shadow-xl sm:-left-7 sm:p-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#087c54]">
                Our philosophy
              </p>
              <p className="mt-2 text-xl font-bold tracking-tight text-[#14251e]">
                Foundations, not patchwork.
              </p>
              <p className="mt-2 text-sm leading-6 text-[#63736a]">
                Build on what matters. Create without unnecessary limits.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10 lg:py-32">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <Eyebrow>Why we exist</Eyebrow>
            <h2 className="max-w-md text-4xl font-black leading-tight tracking-[-0.06em] text-[#14251e] sm:text-5xl">
              Technology should create possibilities, not barriers.
            </h2>
          </div>
          <div>
            <p className="text-xl leading-9 text-[#52635a]">
              Across Africa, people and organisations have ideas worth
              building. But access to the right technology, infrastructure
              and practical digital capabilities can remain a barrier.
            </p>
            <p className="mt-6 text-base leading-8 text-[#718078]">
              SEENRO exists to help change that. We are building technology
              foundations and digital tools that help people create, adopt
              and manage digital solutions with greater independence.
            </p>
            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-3 text-sm font-bold text-[#087c54] hover:gap-4"
            >
              Learn about our mission <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* IMAGE / MISSION */}
      <section className="bg-[#f5f8f5]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-10 lg:py-28">
          <div className="overflow-hidden rounded-[1.75rem]">
            <img
              src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=85"
              alt="Electronic technology components and circuit board"
              className="h-[320px] w-full object-cover sm:h-[440px]"
              loading="lazy"
            />
          </div>
          <div>
            <Eyebrow>Our direction</Eyebrow>
            <h2 className="text-4xl font-black leading-tight tracking-[-0.06em] text-[#14251e] sm:text-5xl">
              A stronger digital foundation for Africa.
            </h2>
            <p className="mt-7 text-base leading-8 text-[#63736a]">
              Digital transformation requires more than individual
              applications. It needs accessible infrastructure, capable
              builders, useful tools and organisations that can confidently
              operate their own digital systems.
            </p>
            <p className="mt-5 text-base leading-8 text-[#63736a]">
              Our ambition is to contribute to those foundations, beginning
              in Sierra Leone and looking toward the wider African continent.
            </p>
            <div className="mt-8">
              <ActionLink href="/solutions">See what we are building</ActionLink>
            </div>
          </div>
        </div>
      </section>

      {/* WHO WE EMPOWER */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10 lg:py-32">
        <div className="max-w-2xl">
          <Eyebrow>Who we empower</Eyebrow>
          <h2 className="text-4xl font-black tracking-[-0.06em] text-[#14251e] sm:text-5xl">
            More people should be able to build with technology.
          </h2>
          <p className="mt-6 text-lg leading-8 text-[#63736a]">
            We want to make digital capabilities more accessible across the
            people and organisations shaping Africa&apos;s future.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {audiences.map((item) => (
            <article
              key={item.number}
              className="rounded-2xl border border-[#e4ebe6] bg-white p-6 transition hover:-translate-y-1 hover:shadow-xl sm:p-7"
            >
              <span className="text-xs font-bold tracking-[0.16em] text-[#087c54]">
                {item.number}
              </span>
              <h3 className="mt-8 text-xl font-bold tracking-tight text-[#14251e]">
                {item.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-[#718078]">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* FOUNDATIONS */}
      <section className="overflow-hidden bg-[#10251c] text-white">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10 lg:py-32">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <div>
              <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#80d6a8]">
                Foundations, not patchwork
              </p>
              <h2 className="text-4xl font-black leading-tight tracking-[-0.06em] text-white sm:text-6xl">
                Build on stronger foundations.
              </h2>
              <p className="mt-7 max-w-lg text-base leading-8 text-[#c0d1c7]">
                We believe the next generation of digital products should be
                built on dependable foundations, with greater control,
                flexibility and room to grow.
              </p>
              <div className="mt-9">
                <ActionLink href="/solutions">Explore our approach</ActionLink>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              {principles.map((item, index) => (
                <div
                  key={item.title}
                  className={`rounded-2xl border border-white/10 bg-white/[0.05] p-7 ${
                    index === 2 ? "sm:col-span-2" : ""
                  }`}
                >
                  <span className="text-xs font-bold tracking-[0.16em] text-[#80d6a8]">
                    0{index + 1}
                  </span>
                  <h3 className="mt-5 text-xl font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[#c0d1c7]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHAT WE ARE BUILDING */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10 lg:py-32">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <Eyebrow>Our technology direction</Eyebrow>
            <h2 className="text-4xl font-black tracking-[-0.06em] text-[#14251e] sm:text-5xl">
              Building tools for what comes next.
            </h2>
            <p className="mt-6 text-lg leading-8 text-[#63736a]">
              Our work focuses on foundational technology, digital products
              and responsible innovation.
            </p>
          </div>
          <Link
            href="/solutions"
            className="text-sm font-bold text-[#087c54] hover:underline"
          >
            Explore all solutions →
          </Link>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-[#e4ebe6] bg-[#f7f9f7] p-7 sm:p-10">
            <StatusBadge>Under development</StatusBadge>
            <h3 className="mt-7 text-3xl font-black tracking-[-0.05em] text-[#14251e]">
              SEENRO Core
            </h3>
            <p className="mt-5 max-w-xl leading-8 text-[#63736a]">
              Our foundational backend and developer infrastructure
              direction, designed to help builders create and operate
              digital products with greater independence.
            </p>
            <Link
              href="/core"
              className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#087c54]"
            >
              Discover SEENRO Core <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="rounded-3xl border border-[#e4ebe6] bg-[#f7f9f7] p-7 sm:p-10">
            <StatusBadge>In development</StatusBadge>
            <h3 className="mt-7 text-3xl font-black tracking-[-0.05em] text-[#14251e]">
              AI &amp; digital creation
            </h3>
            <p className="mt-5 max-w-xl leading-8 text-[#63736a]">
              Exploring AI-powered tools that can make building digital
              experiences more accessible and help turn ideas into useful
              products.
            </p>
            <Link
              href="/security-ai"
              className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#087c54]"
            >
              Explore our AI direction <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* CLOSING */}
      <section className="bg-[#edf5ef]">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10 lg:py-32">
          <div className="max-w-4xl">
            <Eyebrow>Building the future together</Eyebrow>
            <h2 className="text-4xl font-black leading-tight tracking-[-0.065em] text-[#14251e] sm:text-6xl">
              The future is built by those who make it possible.
            </h2>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-[#63736a]">
              We believe Africa&apos;s digital future should be shaped by
              people with the tools, knowledge and freedom to build.
              We are working toward that future.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ActionLink href="/contact">Connect with SEENRO</ActionLink>
              <ActionLink href="/about" secondary>
                Learn about our vision
              </ActionLink>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
