import type { Metadata } from "next";
import { ActionLink, Card, Eyebrow, PageHero, StatusBadge } from "@/components/ui";

export const metadata: Metadata = {
  title: "SEENRO Core",
  description: "SEENRO Core is under development as a foundational backend platform.",
};

export default function CorePage() {
  return (
    <>
      <PageHero
        eyebrow="SEENRO Core"
        title={<>A foundation for <span className="text-mint">what comes next.</span></>}
        lead="SEENRO Core is the foundational backend work behind SEENRO’s developer tools. It is under development and is not publicly launched."
      >
        <div className="mt-7"><StatusBadge>Under development</StatusBadge></div>
      </PageHero>

      <section className="border-t border-white/[0.08]">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <Eyebrow>Development direction</Eyebrow>
          <h2 className="max-w-3xl text-3xl font-bold tracking-[-0.04em] sm:text-5xl">Backend foundations, designed clearly.</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            <Card title="Project resources">Workflows for organizing application resources and boundaries.</Card>
            <Card title="Credential management">Project-bound credentials and permission-focused access controls.</Card>
            <Card title="Application data">Data operations that help developers structure application information.</Card>
          </div>
        </div>
      </section>

      <section className="border-t border-white/[0.08]">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <Eyebrow>Security principles</Eyebrow>
          <h2 className="max-w-3xl text-3xl font-bold tracking-[-0.04em] sm:text-5xl">Protecting access from the start.</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <Card title="Project separation">Keeping resources within deliberate application boundaries.</Card>
            <Card title="Scoped access">Designing permissions around the operations an integration requires.</Card>
            <Card title="Secure configuration">Treating keys and secrets as sensitive operational data.</Card>
            <Card title="Defensive engineering">Using validation, review and testing as ongoing development practices.</Card>
          </div>
        </div>
      </section>

      <section className="border-t border-white/[0.08]">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="rounded-3xl border border-mint/20 bg-[#0d1b18] p-7 sm:p-10">
            <Eyebrow>Status</Eyebrow>
            <h2 className="text-3xl font-bold tracking-[-0.04em] sm:text-5xl">No public access yet.</h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-[#a5b9af]">There is no public sign-up or developer portal for SEENRO Core at this stage. We do not publish availability claims until the product is ready for use.</p>
            <div className="mt-8"><ActionLink href="/contact" secondary>Contact SEENRO</ActionLink></div>
          </div>
        </div>
      </section>
    </>
  );
}
