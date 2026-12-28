import type { Metadata } from "next";
import {
  ActionLink,
  Card,
  Eyebrow,
  PageHero,
} from "@/components/ui";

export const metadata: Metadata = {
  title: 'Contact SEENRO | Start a Conversation',
  description:
    'Contact SEENRO Technology in Sierra Leone about technology, infrastructure, partnerships and responsible security reports.',
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    type: "website",
    siteName: "SEENRO Technology",
    title: 'Contact SEENRO | Start a Conversation',
    description:
      'Contact SEENRO Technology in Sierra Leone about technology, infrastructure, partnerships and responsible security reports.',
    url: '/contact',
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

export default function ContactPage() {
  return (
    <main>
      <PageHero
        eyebrow="Contact SEENRO Technology"
        title={
          <>
            Let&apos;s start a
            <br />
            <span className="text-[#087c54]">conversation.</span>
          </>
        }
        lead="Have an idea, a project, a question or an opportunity to collaborate? We welcome conversations with developers, entrepreneurs, businesses and institutions."
      >
        <div className="flex flex-wrap gap-3">
          <ActionLink href="mailto:barrievhernor879@gmail.com">
            Send us an email
          </ActionLink>
          <ActionLink href="https://wa.me/23270284063" secondary>
            Message us on WhatsApp
          </ActionLink>
        </div>
      </PageHero>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-24">
        <div className="max-w-3xl">
          <Eyebrow>Get in touch</Eyebrow>
          <h2 className="text-4xl font-black tracking-[-0.06em] text-[#14251e] sm:text-5xl">
            Choose how to reach us.
          </h2>
          <p className="mt-6 text-lg leading-8 text-[#63736a]">
            Whether you are exploring an idea, discussing a project or
            interested in working together, you can contact SEENRO directly.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <Card title="Email">
            <p>
              Best for detailed enquiries, project discussions, proposals and
              collaboration opportunities.
            </p>
            <a
              className="mt-5 inline-block break-all font-bold text-[#087c54] underline-offset-4 hover:underline"
              href="mailto:barrievhernor879@gmail.com"
            >
              barrievhernor879@gmail.com
            </a>
          </Card>

          <Card title="WhatsApp">
            <p>
              For direct messages and conversations with SEENRO.
            </p>
            <a
              className="mt-5 inline-block font-bold text-[#087c54] underline-offset-4 hover:underline"
              href="https://wa.me/23270284063"
              target="_blank"
              rel="noopener noreferrer"
            >
              +232 70 284063
            </a>
          </Card>
        </div>
      </section>

      <section className="bg-[#f5f8f5]">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_0.8fr] lg:px-10 lg:py-24">
          <div>
            <Eyebrow>Make your enquiry useful</Eyebrow>
            <h2 className="text-4xl font-black tracking-[-0.06em] text-[#14251e] sm:text-5xl">
              Give us a little context.
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#63736a]">
              When you reach out, briefly explain who you are, what you are
              working on, the challenge you want to solve and how you think
              SEENRO could help. This helps us understand your enquiry and
              respond more meaningfully.
            </p>
          </div>

          <div className="rounded-3xl border border-[#e1eae3] bg-white p-7 shadow-[0_8px_30px_rgba(20,48,35,0.035)] sm:p-9">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e8f5ec] text-xl font-black text-[#087c54]">
              !
            </div>
            <h3 className="mt-6 text-2xl font-black tracking-[-0.04em] text-[#14251e]">
              Protect your information
            </h3>
            <p className="mt-4 leading-8 text-[#63736a]">
              Never send passwords, API keys, recovery tokens, private
              customer records or other confidential credentials through
              email or WhatsApp.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-24">
        <div className="rounded-3xl bg-[#10251c] px-7 py-12 sm:px-12 sm:py-16">
          <Eyebrow>SEENRO Technology · Sierra Leone</Eyebrow>
          <h2 className="max-w-3xl text-3xl font-black tracking-[-0.05em] text-white sm:text-5xl">
            Better digital foundations begin with a conversation.
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#c0d1c7]">
            We are building towards a future where more people and
            organisations can create, own and shape their digital future.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ActionLink href="/about">Discover SEENRO</ActionLink>
            <ActionLink href="/solutions" secondary>
              Explore our direction
            </ActionLink>
          </div>
        </div>
      </section>
    </main>
  );
}
