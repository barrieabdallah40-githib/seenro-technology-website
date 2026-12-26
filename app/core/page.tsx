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
  title: 'SEENRO Core',
  description:
    'Discover SEENRO Core, our developing foundational backend and developer infrastructure platform intended to help builders create and operate digital products.',
  alternates: {
    canonical: '/core',
  },
  openGraph: {
    type: "website",
    siteName: "SEENRO Technology",
    title: 'SEENRO Core',
    description:
      'Discover SEENRO Core, our developing foundational backend and developer infrastructure platform intended to help builders create and operate digital products.',
    url: '/core',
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

const capabilities = [
  {
    number: "01",
    title: "Backend infrastructure",
    description:
      "A foundational backend layer intended to support the essential services and operations behind modern applications.",
    details: [
      "Application backend foundations",
      "API-driven services",
      "Infrastructure designed to evolve with products",
    ],
  },
  {
    number: "02",
    title: "Authentication and access",
    description:
      "Identity and access foundations intended to help developers manage how users securely access their applications.",
    details: [
      "User authentication",
      "Access management",
      "Security-conscious application foundations",
    ],
  },
  {
    number: "03",
    title: "Data and storage",
    description:
      "Data and file infrastructure designed to support the information and content that digital products depend on.",
    details: [
      "Application data foundations",
      "File and media storage direction",
      "Data ownership and control",
    ],
  },
  {
    number: "04",
    title: "Developer experience",
    description:
      "Tools and workflows intended to reduce repetitive infrastructure work and help developers concentrate on building.",
    details: [
      "Developer-focused APIs",
      "Integration and management tools",
      "Clearer development workflows",
    ],
  },
];

const principles = [
  {
    title: "Ownership",
    description:
      "Give builders and organisations greater control over their applications, systems and data.",
  },
  {
    title: "Simplicity",
    description:
      "Reduce unnecessary infrastructure complexity without hiding important technical decisions.",
  },
  {
    title: "Reliability",
    description:
      "Treat dependable engineering, security and operational discipline as essential foundations.",
  },
  {
    title: "Room to grow",
    description:
      "Build foundations that can evolve as applications and organisations develop.",
  },
];

export default function CorePage() {
  return (
    <main>
      <PageHero
        eyebrow="Foundational developer infrastructure"
        title={
          <>
            Build your products.
            <br />
            <span className="text-[#087c54]">Own your foundations.</span>
          </>
        }
        lead="SEENRO Core is our developing backend and developer infrastructure platform. Our ambition is to make the essential technology behind digital products more accessible, manageable and independent."
      >
        <div className="flex flex-wrap items-center gap-3">
          <StatusBadge>Under development</StatusBadge>
          <ActionLink href="/contact">Contact our team</ActionLink>
        </div>
      </PageHero>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <Eyebrow>The idea behind Core</Eyebrow>
            <h2 className="text-4xl font-black leading-tight tracking-[-0.06em] text-[#14251e] sm:text-5xl">
              The technology beneath the product matters.
            </h2>
            <p className="mt-7 text-lg leading-8 text-[#63736a]">
              Every digital product depends on foundations that users may
              never see: backend services, identity, data, storage and the
              infrastructure connecting everything together.
            </p>
            <p className="mt-5 leading-8 text-[#718078]">
              We are developing SEENRO Core around these essential building
              blocks, with the goal of helping developers and organisations
              create and operate digital products without having to assemble
              every foundation from scratch.
            </p>
          </div>

          <div className="rounded-3xl border border-[#e4ebe6] bg-[#f7f9f7] p-6 sm:p-9">
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm font-black tracking-[-0.04em] text-[#14251e]">
                SEENRO<span className="text-[#087c54]">.</span> CORE
              </span>
              <StatusBadge>In development</StatusBadge>
            </div>

            <div className="mt-8 rounded-2xl border border-[#cce6d6] bg-white p-5 text-center shadow-sm">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#087c54]">
                Your digital product
              </p>
              <p className="mt-2 text-xl font-bold text-[#14251e]">
                Applications and services
              </p>
            </div>

            <div className="mx-auto h-8 w-px bg-[#b9d9c6]" />

            <div className="grid grid-cols-2 gap-3">
              {["Authentication", "Backend APIs", "Data services", "Storage"].map(
                (item) => (
                  <div
                    key={item}
                    className="rounded-xl border border-[#dce9df] bg-white px-3 py-5 text-center text-sm font-semibold text-[#365044]"
                  >
                    {item}
                  </div>
                ),
              )}
            </div>

            <div className="mx-auto h-8 w-px bg-[#b9d9c6]" />

            <div className="rounded-2xl bg-[#10251c] p-5 text-center">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#80d6a8]">
                The foundation
              </p>
              <p className="mt-2 text-lg font-bold text-white">
                SEENRO Core
              </p>
            </div>

            <p className="mt-5 text-center text-xs leading-6 text-[#718078]">
              Conceptual illustration of the platform direction, not a
              representation of currently available services.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#f5f8f5]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
          <div className="max-w-3xl">
            <Eyebrow>Platform direction</Eyebrow>
            <h2 className="text-4xl font-black tracking-[-0.06em] text-[#14251e] sm:text-5xl">
              Essential building blocks for digital products.
            </h2>
            <p className="mt-6 text-lg leading-8 text-[#63736a]">
              We are working toward a connected foundation that brings
              important backend capabilities and developer workflows
              together.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {capabilities.map((capability) => (
              <article
                key={capability.number}
                className="rounded-3xl border border-[#e4ebe6] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-9"
              >
                <span className="text-xs font-bold tracking-[0.18em] text-[#087c54]">
                  {capability.number}
                </span>
                <h3 className="mt-6 text-2xl font-black tracking-[-0.045em] text-[#14251e]">
                  {capability.title}
                </h3>
                <p className="mt-4 leading-8 text-[#63736a]">
                  {capability.description}
                </p>
                <ul className="mt-6 grid gap-3 border-t border-[#e8eee9] pt-6">
                  {capability.details.map((detail) => (
                    <li
                      key={detail}
                      className="flex items-start gap-3 text-sm leading-6 text-[#52635a]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#087c54]" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="max-w-3xl">
          <Eyebrow>What guides our engineering</Eyebrow>
          <h2 className="text-4xl font-black tracking-[-0.06em] text-[#14251e] sm:text-5xl">
            Foundations, not unnecessary complexity.
          </h2>
          <p className="mt-6 text-lg leading-8 text-[#63736a]">
            The platform's direction is shaped by a simple belief: builders
            should have access to strong technology foundations while
            maintaining meaningful control over what they create.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((principle, index) => (
            <Card key={principle.title} title={principle.title}>
              <span className="mb-3 block text-xs font-bold tracking-[0.15em] text-[#087c54]">
                0{index + 1}
              </span>
              {principle.description}
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-[#10251c]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
          <div className="max-w-3xl">
            <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#80d6a8]">
              Our wider vision
            </p>
            <h2 className="text-4xl font-black leading-tight tracking-[-0.06em] text-white sm:text-6xl">
              More builders. Stronger foundations. Greater digital
              independence.
            </h2>
            <p className="mt-7 text-lg leading-8 text-[#c0d1c7]">
              We are beginning in Sierra Leone with a wider ambition to
              contribute to Africa's technology ecosystem and make the
              foundations of digital innovation more accessible.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ActionLink href="/solutions">Explore our solutions</ActionLink>
              <ActionLink href="/contact" secondary>
                Get in touch
              </ActionLink>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
