import type { Metadata } from "next";
import { ActionLink, Eyebrow, PageHero } from "@/components/ui";
import { FaqContent } from "@/components/faq/faq-content";

export const metadata: Metadata = {
  title: 'Frequently Asked Questions',
  description:
    'Find answers about SEENRO Technology, our mission, products under development, SEENRO Core, partnerships and vision for Africa.',
  alternates: {
    canonical: '/faq',
  },
  openGraph: {
    type: "website",
    siteName: "SEENRO Technology",
    title: 'Frequently Asked Questions',
    description:
      'Find answers about SEENRO Technology, our mission, products under development, SEENRO Core, partnerships and vision for Africa.',
    url: '/faq',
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

export default function FaqPage() {
  return (
    <main>
      <PageHero
        eyebrow="Help & information"
        title={
          <>
            Questions?
            <br />
            <span className="text-[#087c54]">We&apos;ve got answers.</span>
          </>
        }
        lead="Learn more about SEENRO Technology, what we are building, who we serve and how you can be part of our journey."
      >
        <div className="flex flex-wrap gap-3">
          <ActionLink href="/contact">Ask us a question</ActionLink>
          <ActionLink href="/about" secondary>
            Discover SEENRO
          </ActionLink>
        </div>
      </PageHero>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-24">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <Eyebrow>Frequently asked questions</Eyebrow>
          <h2 className="text-3xl font-black tracking-[-0.05em] text-[#14251e] sm:text-5xl">
            Get to know SEENRO.
          </h2>
          <p className="mt-5 text-lg leading-8 text-[#63736a]">
            Explore answers about our company, technology, development
            priorities and the future we want to help build.
          </p>
        </div>

        <FaqContent />
      </section>

      <section className="bg-[#f5f8f5]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-24">
          <div className="rounded-3xl bg-[#10251c] px-7 py-12 sm:px-12 sm:py-16">
            <Eyebrow>Still have questions?</Eyebrow>
            <h2 className="max-w-3xl text-3xl font-black tracking-[-0.05em] text-white sm:text-5xl">
              Some conversations are better started directly.
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#c0d1c7]">
              If you need more information, want to discuss an idea or are
              interested in working with SEENRO, we would be glad to hear
              from you.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ActionLink href="/contact">Contact SEENRO</ActionLink>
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
