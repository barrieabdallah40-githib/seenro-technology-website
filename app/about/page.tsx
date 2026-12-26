import type { Metadata } from "next";
import {
  ActionLink,
  Card,
  Eyebrow,
  PageHero,
} from "@/components/ui";

export const metadata: Metadata = {
  title: 'About SEENRO',
  description:
    'Learn about SEENRO Technology, our mission to make technology more accessible across Africa, our philosophy and our long-term vision.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    type: "website",
    siteName: "SEENRO Technology",
    title: 'About SEENRO',
    description:
      'Learn about SEENRO Technology, our mission to make technology more accessible across Africa, our philosophy and our long-term vision.',
    url: '/about',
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

const values = [
  {
    number: "01",
    title: "Accessibility",
    description:
      "Technology should be easier to access and use, regardless of where someone lives or the size of their organisation.",
  },
  {
    number: "02",
    title: "Independence",
    description:
      "People and organisations should have greater ownership and control over the systems, applications and data they depend on.",
  },
  {
    number: "03",
    title: "Strong foundations",
    description:
      "Meaningful digital progress requires dependable infrastructure and thoughtful engineering beneath the products people use.",
  },
  {
    number: "04",
    title: "Responsible innovation",
    description:
      "We believe innovation should be purposeful, secure-minded and attentive to the people it is intended to serve.",
  },
];

const ambitions = [
  {
    title: "Empower people",
    description:
      "Make it easier for individuals and creators to turn ideas into useful digital experiences.",
  },
  {
    title: "Equip builders",
    description:
      "Develop foundational tools that help developers and startups build and operate digital products.",
  },
  {
    title: "Support organisations",
    description:
      "Help businesses and institutions strengthen their digital capabilities and modernise how they work.",
  },
  {
    title: "Contribute to Africa",
    description:
      "Help strengthen the technology foundations that support Africa's growing digital ecosystem.",
  },
];

export default function AboutPage() {
  return (
    <main>
      <PageHero
        eyebrow="About SEENRO Technology"
        title={
          <>
            Technology should
            <br />
            <span className="text-[#087c54]">create possibilities.</span>
          </>
        }
        lead="SEENRO is an emerging technology company with roots in Sierra Leone and a vision to contribute to Africa's digital transformation by making technology more accessible, useful and empowering."
      >
        <div className="flex flex-wrap gap-3">
          <ActionLink href="/solutions">Explore what we are building</ActionLink>
          <ActionLink href="/contact" secondary>
            Contact SEENRO
          </ActionLink>
        </div>
      </PageHero>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="grid items-start gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <Eyebrow>Who we are</Eyebrow>
            <h2 className="text-4xl font-black leading-tight tracking-[-0.06em] text-[#14251e] sm:text-5xl">
              African roots. A global technology outlook.
            </h2>
          </div>

          <div className="space-y-6 text-lg leading-8 text-[#63736a]">
            <p>
              SEENRO Technology is being built around a simple belief:
              technology should empower more people to participate in the
              digital world and shape their own digital future.
            </p>
            <p>
              We are focused on the foundations behind digital products,
              developer tools, AI-powered creation and practical technology
              that helps people and organisations build, operate and grow.
            </p>
            <p>
              Our starting point is Sierra Leone. Our ambition reaches across
              Africa and beyond. We want to contribute to an ecosystem where
              people can create more, depend less on unnecessary complexity
              and have greater control over the technology they use.
            </p>
          </div>
        </div>
      </section>

      <section className="overflow-hidden bg-[#10251c]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:px-10 lg:py-28">
          <div>
            <Eyebrow>Our mission</Eyebrow>
            <h2 className="text-4xl font-black leading-tight tracking-[-0.06em] text-white sm:text-6xl">
              Make technology more accessible. Make digital independence
              possible.
            </h2>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-[#c0d1c7]">
              We aim to develop technology and foundational tools that help
              individuals, developers, entrepreneurs, businesses and
              institutions participate more fully in the digital economy.
            </p>
          </div>

          <div className="relative rounded-3xl border border-white/10 bg-white/[0.06] p-7 sm:p-9">
            <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#087c54]/30 blur-3xl" />
            <div className="relative">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#80d6a8]">
                The direction
              </p>
              <div className="mt-7 space-y-4">
                {[
                  "More people building",
                  "Stronger digital foundations",
                  "Greater ownership and control",
                  "A more capable digital ecosystem",
                ].map((item, index) => (
                  <div
                    key={item}
                    className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.05] p-4"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#087c54] text-xs font-bold text-white">
                      0{index + 1}
                    </span>
                    <span className="font-semibold text-white">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="max-w-3xl">
          <Eyebrow>Our philosophy</Eyebrow>
          <h2 className="text-4xl font-black tracking-[-0.06em] text-[#14251e] sm:text-6xl">
            Foundations, not patchwork.
          </h2>
          <p className="mt-7 text-lg leading-8 text-[#63736a]">
            We believe people should not have to navigate disconnected tools
            and unnecessary technical complexity just to bring an idea to
            life. Strong foundations make it easier to build, manage and
            grow digital products with confidence and control.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => (
            <Card key={value.number} title={value.title}>
              <span className="mb-3 block text-xs font-bold tracking-[0.15em] text-[#087c54]">
                {value.number}
              </span>
              {value.description}
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-[#f5f8f5]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
          <div className="max-w-3xl">
            <Eyebrow>Our wider ambition</Eyebrow>
            <h2 className="text-4xl font-black tracking-[-0.06em] text-[#14251e] sm:text-5xl">
              Contributing to the future of digital Africa.
            </h2>
            <p className="mt-6 text-lg leading-8 text-[#63736a]">
              We see an opportunity to help more people and organisations
              become creators and owners of digital technology, rather than
              only consumers of it.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {ambitions.map((ambition, index) => (
              <Card key={ambition.title} title={ambition.title}>
                <span className="mb-3 block text-xs font-bold tracking-[0.15em] text-[#087c54]">
                  0{index + 1}
                </span>
                {ambition.description}
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <Eyebrow>Founder</Eyebrow>
            <h2 className="text-4xl font-black tracking-[-0.06em] text-[#14251e] sm:text-5xl">
              Building with ambition and purpose.
            </h2>
          </div>

          <div className="rounded-3xl border border-[#e4ebe6] bg-white p-8 shadow-[0_8px_30px_rgba(20,48,35,0.035)] sm:p-10">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e8f5ec] text-xl font-black text-[#087c54]">
              AB
            </div>
            <h3 className="mt-7 text-2xl font-black tracking-[-0.045em] text-[#14251e] sm:text-3xl">
              ABDALLAH BARRIE
            </h3>
            <p className="mt-2 font-semibold text-[#087c54]">
              Founder & CEO
            </p>
            <p className="mt-6 leading-8 text-[#63736a]">
              SEENRO was founded on the ambition to build meaningful
              technology, strengthen digital capabilities and create more
              opportunities for people across Africa to participate in the
              digital future.
            </p>
            <p className="mt-4 text-sm font-medium text-[#718078]">
              Sierra Leone
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-[#e5ece7] bg-[#edf5ef]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-24">
          <div className="max-w-3xl">
            <Eyebrow>Be part of the journey</Eyebrow>
            <h2 className="text-4xl font-black tracking-[-0.06em] text-[#14251e] sm:text-5xl">
              The future is something we build together.
            </h2>
            <p className="mt-6 text-lg leading-8 text-[#63736a]">
              We welcome conversations with developers, entrepreneurs,
              businesses, institutions and people who share our belief in
              making technology more accessible.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ActionLink href="/contact">Start a conversation</ActionLink>
              <ActionLink href="/solutions" secondary>
                Explore our direction
              </ActionLink>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
