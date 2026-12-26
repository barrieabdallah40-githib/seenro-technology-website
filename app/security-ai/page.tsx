import type { Metadata } from "next";
import {
  ActionLink,
  Card,
  Eyebrow,
  PageHero,
  StatusBadge,
} from "@/components/ui";

export const metadata: Metadata = {
  title: 'Security & AI',
  description:
    "Explore SEENRO's approach to security-conscious engineering, privacy, data ownership and responsible artificial intelligence.",
  alternates: {
    canonical: '/security-ai',
  },
  openGraph: {
    type: "website",
    siteName: "SEENRO Technology",
    title: 'Security & AI',
    description:
      "Explore SEENRO's approach to security-conscious engineering, privacy, data ownership and responsible artificial intelligence.",
    url: '/security-ai',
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

const principles = [
  {
    number: "01",
    title: "Security by design",
    description:
      "Security should be considered from the beginning of the engineering process, not added as an afterthought.",
    details: [
      "Thoughtful system architecture",
      "Careful access and permission design",
      "Security-conscious development practices",
    ],
  },
  {
    number: "02",
    title: "Privacy and data ownership",
    description:
      "People and organisations should have meaningful control over their information and understand how their data is handled.",
    details: [
      "Respect for user privacy",
      "Clear data-handling practices",
      "Greater control over digital information",
    ],
  },
  {
    number: "03",
    title: "Reliable engineering",
    description:
      "Digital foundations should be designed with maintainability, resilience and responsible operation in mind.",
    details: [
      "Careful engineering decisions",
      "Maintainable systems",
      "Reliability as an ongoing priority",
    ],
  },
  {
    number: "04",
    title: "Responsible AI",
    description:
      "Artificial intelligence should be developed and applied thoughtfully, with attention to its limitations and real-world effects.",
    details: [
      "Human-centred applications",
      "Awareness of model limitations",
      "Responsible development and use",
    ],
  },
];

const commitments = [
  {
    title: "Transparency",
    description:
      "Communicate what our technology does, what it does not do and where limitations exist.",
  },
  {
    title: "Accountability",
    description:
      "Take responsibility for engineering decisions and continuously improve our practices.",
  },
  {
    title: "User control",
    description:
      "Respect the ability of people and organisations to manage their digital systems and information.",
  },
  {
    title: "Continuous improvement",
    description:
      "Treat security, privacy and reliability as ongoing responsibilities rather than one-time achievements.",
  },
];

export default function SecurityAIPage() {
  return (
    <main>
      <PageHero
        eyebrow="Security, privacy and responsible innovation"
        title={
          <>
            Innovation must be
            <br />
            <span className="text-[#087c54]">built on trust.</span>
          </>
        }
        lead="We believe useful technology should also be thoughtfully engineered. Security, privacy, reliability and responsible innovation are important considerations in the systems SEENRO is working to build."
      >
        <div className="flex flex-wrap items-center gap-3">
          <StatusBadge>Engineering principles</StatusBadge>
          <ActionLink href="/contact">Talk to SEENRO</ActionLink>
        </div>
      </PageHero>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <Eyebrow>Why trust matters</Eyebrow>
            <h2 className="text-4xl font-black leading-tight tracking-[-0.06em] text-[#14251e] sm:text-5xl">
              Technology should empower, not expose.
            </h2>
            <p className="mt-7 text-lg leading-8 text-[#63736a]">
              As more of our lives and businesses move into digital systems,
              the way those systems are designed matters. People need
              technology they can understand, manage and trust.
            </p>
            <p className="mt-5 leading-8 text-[#718078]">
              Our direction is to make security-conscious engineering,
              respect for privacy and responsible technology practices part
              of how we approach product development.
            </p>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-[#e1ebe4] bg-[#f3f8f4] p-7 sm:p-10">
            <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#d9eee0] blur-3xl" />
            <div className="relative">
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-black tracking-[-0.04em] text-[#14251e]">
                  SEENRO<span className="text-[#087c54]">.</span>
                </span>
                <span className="rounded-full border border-[#cce3d2] bg-white px-3 py-1 text-xs font-semibold text-[#087c54]">
                  Our approach
                </span>
              </div>

              <div className="mt-10 rounded-2xl border border-[#dce9df] bg-white p-6 shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#e8f5ec] text-2xl text-[#087c54]">
                    ◈
                  </div>
                  <div>
                    <p className="font-bold text-[#14251e]">
                      Trustworthy foundations
                    </p>
                    <p className="mt-1 text-sm text-[#718078]">
                      Principles that guide our work
                    </p>
                  </div>
                </div>

                <div className="mt-7 grid gap-3 sm:grid-cols-2">
                  {[
                    "Security",
                    "Privacy",
                    "Reliability",
                    "Responsibility",
                  ].map((item) => (
                    <div
                      key={item}
                      className="rounded-xl border border-[#e4ebe6] bg-[#f8faf8] px-4 py-4 text-sm font-semibold text-[#365044]"
                    >
                      <span className="mr-2 text-[#087c54]">✓</span>
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <p className="mt-5 text-center text-xs leading-6 text-[#718078]">
                An illustration of the principles guiding our engineering
                direction, not a security certification or product audit.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f5f8f5]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
          <div className="max-w-3xl">
            <Eyebrow>Our areas of focus</Eyebrow>
            <h2 className="text-4xl font-black tracking-[-0.06em] text-[#14251e] sm:text-5xl">
              Principles that shape better technology.
            </h2>
            <p className="mt-6 text-lg leading-8 text-[#63736a]">
              These are the considerations we want to carry through our
              products, infrastructure and future applications of AI.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {principles.map((principle) => (
              <article
                key={principle.number}
                className="rounded-3xl border border-[#e4ebe6] bg-white p-7 shadow-[0_8px_30px_rgba(20,48,35,0.035)] transition duration-300 hover:-translate-y-1 hover:border-[#b9d9c6] hover:shadow-[0_18px_42px_rgba(20,48,35,0.08)] sm:p-9"
              >
                <span className="text-xs font-bold tracking-[0.18em] text-[#087c54]">
                  {principle.number}
                </span>
                <h3 className="mt-6 text-2xl font-black tracking-[-0.045em] text-[#14251e] sm:text-3xl">
                  {principle.title}
                </h3>
                <p className="mt-5 leading-8 text-[#63736a]">
                  {principle.description}
                </p>
                <ul className="mt-7 grid gap-3 border-t border-[#e8eee9] pt-6">
                  {principle.details.map((detail) => (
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
          <Eyebrow>How we want to work</Eyebrow>
          <h2 className="text-4xl font-black tracking-[-0.06em] text-[#14251e] sm:text-5xl">
            Trust is earned through practice.
          </h2>
          <p className="mt-6 text-lg leading-8 text-[#63736a]">
            We do not believe trust comes from statements alone. It comes
            from the decisions, safeguards and engineering practices behind
            the technology people use.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {commitments.map((commitment, index) => (
            <Card key={commitment.title} title={commitment.title}>
              <span className="mb-3 block text-xs font-bold tracking-[0.15em] text-[#087c54]">
                0{index + 1}
              </span>
              {commitment.description}
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-[#10251c]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
          <div className="max-w-3xl">
            <Eyebrow>Technology with responsibility</Eyebrow>
            <h2 className="text-4xl font-black leading-tight tracking-[-0.06em] text-white sm:text-6xl">
              Build boldly. Engineer responsibly.
            </h2>
            <p className="mt-7 text-lg leading-8 text-[#c0d1c7]">
              Our ambition is to contribute to a digital future where
              innovation and accessibility go hand in hand with security,
              privacy and greater digital independence.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ActionLink href="/solutions">Explore our solutions</ActionLink>
              <ActionLink href="/about" secondary>
                Learn about SEENRO
              </ActionLink>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
