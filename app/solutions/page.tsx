import type { Metadata } from "next";
import { ActionLink, Card, Eyebrow, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Solutions",
  description: "SEENRO Technology's capabilities and development direction across software, infrastructure and developer tools.",
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions & direction"
        title={<>Technology shaped around <span className="text-mint">real work.</span></>}
        lead="Our work spans practical software, developer infrastructure and digital foundations. Current efforts are being developed carefully and will be made available when ready."
      >
        <div className="mt-8"><ActionLink href="/contact">Discuss a technology need</ActionLink></div>
      </PageHero>
      <section className="border-t border-white/[0.08]">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <Eyebrow>Business technology</Eyebrow>
          <h2 className="max-w-3xl text-3xl font-bold tracking-[-0.04em] sm:text-5xl">Operational software for connected organizations.</h2>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-[#a5b9af]">We explore software for customers, teams, records, workflows and service delivery—without assuming that every organization has the same needs or constraints.</p>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            <Card title="Business systems">Workflows, records and tools for day-to-day operations.</Card>
            <Card title="Institutional systems">Structured software for administration and organizational processes.</Card>
            <Card title="Digital services">Reliable interfaces that connect people, applications and information.</Card>
          </div>
        </div>
      </section>
      <section className="border-t border-white/[0.08]">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <Eyebrow>Developer infrastructure</Eyebrow>
          <h2 className="max-w-3xl text-3xl font-bold tracking-[-0.04em] sm:text-5xl">Less setup. Stronger foundations.</h2>
          <div className="mt-10 grid gap-4 lg:grid-cols-2">
            <Card title="SEENRO Core · Under development">
              A foundational backend platform for project resources, credentials and application data.
              <a href="/core" className="mt-5 block font-bold text-mint">Explore the direction →</a>
            </Card>
            <Card title="SEENRO Studio · Under development">
              A planned environment for building websites and web applications with AI-assisted workflows.
            </Card>
          </div>
        </div>
      </section>
      <section className="border-t border-white/[0.08]">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <Eyebrow>Long-term infrastructure</Eyebrow>
          <h2 className="max-w-3xl text-3xl font-bold tracking-[-0.04em] sm:text-5xl">A careful path toward broader infrastructure.</h2>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-[#a5b9af]">Our longer-term direction includes computing, application hosting, databases, storage, networking and managed infrastructure. These are development ambitions, not currently deployed or certified services.</p>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            <Card title="Compute">Application and workload foundations.</Card>
            <Card title="Data">Structured, accessible and secured data systems.</Card>
            <Card title="Operations">Deployment, reliability and infrastructure management.</Card>
          </div>
        </div>
      </section>
      <section className="border-t border-white/[0.08]">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="rounded-3xl border border-mint/20 bg-[#0d1b18] p-7 sm:p-10">
            <Eyebrow>Partnerships</Eyebrow>
            <h2 className="max-w-3xl text-3xl font-bold tracking-[-0.04em] sm:text-5xl">Have a problem worth engineering.</h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-[#a5b9af]">Start with a conversation about the need, the context and the constraints.</p>
            <div className="mt-8"><ActionLink href="/contact">Contact SEENRO</ActionLink></div>
          </div>
        </div>
      </section>
    </>
  );
}
