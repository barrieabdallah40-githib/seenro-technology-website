import type { Metadata } from "next";
import { Card, Eyebrow, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact SEENRO Technology about technology, partnerships and responsible security reports.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={<>Start a <span className="text-mint">conversation.</span></>}
        lead="For software, infrastructure, partnership or security enquiries, reach SEENRO Technology directly."
      />
      <section className="border-t border-white/[0.08]">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <Eyebrow>Get in touch</Eyebrow>
          <div className="grid gap-4 md:grid-cols-2">
            <Card title="Email">
              <p>For detailed enquiries and collaboration proposals.</p>
              <a className="mt-4 inline-block break-all font-bold text-mint hover:text-[#70e8b8]" href="mailto:barrievhernor879@gmail.com">barrievhernor879@gmail.com</a>
            </Card>
            <Card title="WhatsApp">
              <p>For messages and direct conversations.</p>
              <a className="mt-4 inline-block font-bold text-mint hover:text-[#70e8b8]" href="https://wa.me/23270284063">+232 70 284063</a>
            </Card>
          </div>
        </div>
      </section>
      <section className="border-t border-white/[0.08]">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <Eyebrow>Useful enquiry details</Eyebrow>
          <h2 className="max-w-3xl text-3xl font-bold tracking-[-0.04em] sm:text-5xl">Give us the context.</h2>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-[#a5b9af]">Briefly explain your organization or project, the problem you want to address and the best way to continue the conversation.</p>
          <div className="mt-8 rounded-2xl border border-mint/20 bg-mint/[0.05] p-6">
            <p className="font-bold text-paper">Protect your credentials</p>
            <p className="mt-2 text-[#a5b9af]">Never send passwords, API keys, recovery tokens, private customer records or other secrets by email or WhatsApp.</p>
          </div>
        </div>
      </section>
    </>
  );
}
