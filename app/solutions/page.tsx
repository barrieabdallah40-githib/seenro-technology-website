import type { Metadata } from "next";
import Link from "next/link";
import {
  ActionLink,
  Card,
  Eyebrow,
  PageHero,
  StatusBadge,
} from "@/components/ui";

export const metadata: Metadata = {
  title: 'Solutions',
  description:
    "Explore SEENRO's technology direction: foundational infrastructure, developer tools, AI-powered creation, digital transformation and responsible innovation.",
  alternates: {
    canonical: '/solutions',
  },
  openGraph: {
    type: "website",
    siteName: "SEENRO Technology",
    title: 'Solutions',
    description:
      "Explore SEENRO's technology direction: foundational infrastructure, developer tools, AI-powered creation, digital transformation and responsible innovation.",
    url: '/solutions',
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

const solutions = [
  {
    number: "01",
    title: "Foundational technology",
    description:
      "The infrastructure and essential technology foundations that help power digital products, applications and services.",
    areas: [
      "Backend and application infrastructure",
      "Cloud and data foundations",
      "Services that support digital products",
    ],
    status: "Under development",
  },
  {
    number: "02",
    title: "Developer tools",
    description:
      "Tools and capabilities intended to help developers and technical teams build, manage and ship digital products with less unnecessary complexity.",
    areas: [
      "Developer-focused platforms",
      "Application development foundations",
      "Simpler workflows for builders",
    ],
    status: "Under development",
  },
  {
    number: "03",
    title: "AI-powered creation",
    description:
      "Exploring practical uses of artificial intelligence that make it easier for people to turn ideas into useful digital experiences.",
    areas: [
      "AI-assisted digital creation",
      "Tools that support people with different skill levels",
      "More accessible ways to build digital experiences",
    ],
    status: "In development",
  },
  {
    number: "04",
    title: "Digital transformation",
    description:
      "Helping businesses and organisations understand and adopt technology to improve how they operate, deliver services and create value.",
    areas: [
      "Digital tools for organisations",
      "Modernising business operations",
      "Practical technology adoption",
    ],
    status: "Developing our approach",
  },
  {
    number: "05",
    title: "Security and responsible innovation",
    description:
      "Making security, privacy, reliability and responsible engineering important considerations throughout the technology we build.",
    areas: [
      "Security-conscious engineering",
      "Privacy and data ownership",
      "Responsible AI and technology practices",
    ],
    status: "Ongoing development",
  },
];

const audiences = [
  {
    title: "Individuals and creators",
    description:
      "People with ideas who need more accessible ways to participate in the digital world.",
  },
  {
    title: "Developers and startups",
    description:
      "Builders who want dependable foundations and more room to focus on their products.",
  },
  {
    title: "Businesses",
    description:
      "Organisations seeking practical ways to adopt technology and improve their operations.",
  },
  {
    title: "Institutions",
    description:
      "Institutions exploring stronger digital capabilities, systems and services.",
  },
];

export default function SolutionsPage() {
  return (
    <main>
      <PageHero
        eyebrow="What we are building"
        title={
          <>
            Technology that moves{" "}
            <span className="text-[#087c54]">possibility forward.</span>
          </>
        }
        lead="SEENRO is developing foundational technology and practical digital tools to make innovation more accessible, strengthen digital independence and help accelerate Africa's digital transformation."
      >
        <div className="flex flex-wrap gap-3">
          <ActionLink href="/contact">Talk to SEENRO</ActionLink>
          <ActionLink href="/about" secondary>
            Our mission
          </ActionLink>
        </div>
      </PageHero>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="max-w-3xl">
          <Eyebrow>Our areas of focus</Eyebrow>
          <h2 className="text-4xl font-black tracking-[-0.06em] text-[#14251e] sm:text-5xl">
            Building beyond individual applications.
          </h2>
          <p className="mt-6 text-lg leading-8 text-[#63736a]">
            We believe meaningful digital progress needs more than isolated
            products. It requires strong foundations, capable builders,
            accessible tools and organisations equipped to shape their own
            digital future.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {solutions.map((solution) => (
            <article
              key={solution.number}
              className="rounded-3xl border border-[#e4ebe6] bg-white p-7 shadow-[0_8px_30px_rgba(20,48,35,0.035)] transition duration-300 hover:-translate-y-1 hover:border-[#b9d9c6] hover:shadow-[0_18px_42px_rgba(20,48,35,0.08)] sm:p-9"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs font-bold tracking-[0.18em] text-[#087c54]">
                  {solution.number}
                </span>
                <StatusBadge>{solution.status}</StatusBadge>
              </div>

              <h3 className="mt-8 text-2xl font-black tracking-[-0.045em] text-[#14251e] sm:text-3xl">
                {solution.title}
              </h3>

              <p className="mt-5 leading-8 text-[#63736a]">
                {solution.description}
              </p>

              <div className="mt-7 border-t border-[#e8eee9] pt-6">
                <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.18em] text-[#087c54]">
                  Areas of exploration
                </p>
                <ul className="grid gap-3">
                  {solution.areas.map((area) => (
                    <li
                      key={area}
                      className="flex items-start gap-3 text-sm leading-6 text-[#52635a]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#087c54]" />
                      {area}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-8 max-w-3xl text-sm leading-7 text-[#718078]">
          These areas describe SEENRO's development direction. Individual
          products and capabilities are not necessarily available yet.
        </p>
      </section>

      <section className="bg-[#f5f8f5]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <div>
              <Eyebrow>Who we serve</Eyebrow>
              <h2 className="text-4xl font-black leading-tight tracking-[-0.06em] text-[#14251e] sm:text-5xl">
                Technology should open doors for everyone.
              </h2>
              <p className="mt-6 leading-8 text-[#63736a]">
                Our ambition is to make useful technology more accessible to
                the people and organisations creating Africa's future.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {audiences.map((audience, index) => (
                <Card key={audience.title} title={audience.title}>
                  <span className="mb-2 block text-xs font-bold tracking-[0.15em] text-[#087c54]">
                    0{index + 1}
                  </span>
                  {audience.description}
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="overflow-hidden rounded-[2rem] bg-[#10251c] px-7 py-14 text-white sm:px-12 sm:py-16 lg:px-16">
          <div className="max-w-3xl">
            <Eyebrow>Our philosophy</Eyebrow>
            <h2 className="text-4xl font-black leading-tight tracking-[-0.06em] text-white sm:text-6xl">
              Foundations, not patchwork.
            </h2>
            <p className="mt-7 text-lg leading-8 text-[#c0d1c7]">
              We want people and organisations to build on dependable
              technology, retain greater control over their digital systems
              and grow without unnecessary complexity or dependence.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ActionLink href="/core">Explore SEENRO Core</ActionLink>
              <ActionLink href="/about" secondary>
                Understand our vision
              </ActionLink>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[#e5ece7] bg-[#edf5ef]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-24">
          <div className="max-w-3xl">
            <Eyebrow>Start a conversation</Eyebrow>
            <h2 className="text-4xl font-black tracking-[-0.06em] text-[#14251e] sm:text-5xl">
              Have an idea for a more digital future?
            </h2>
            <p className="mt-6 text-lg leading-8 text-[#63736a]">
              We welcome conversations with builders, businesses,
              organisations and people who share our interest in making
              technology more accessible.
            </p>
            <div className="mt-8">
              <ActionLink href="/contact">Connect with SEENRO</ActionLink>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
