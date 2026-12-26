import type { Metadata } from "next";
import { ActionLink, Card, Eyebrow, PageHero, StatusBadge } from "@/components/ui";

export const metadata: Metadata = {
  title: "Security & AI",
  description: "SEENRO Technology's security and AI research direction.",
};

export default function SecurityAIPage() {
  return (
    <>
      <PageHero
        eyebrow="Security & AI"
        title={<>Defensive thinking. <span className="text-mint">Practical progress.</span></>}
        lead="Security and AI are areas of research and engineering across SEENRO’s direction. No standalone AI or security product is publicly released."
      >
        <div className="mt-7"><StatusBadge>Research direction</StatusBadge></div>
      </PageHero>
      <section className="border-t border-white/[0.08]">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <Eyebrow>Areas of interest</Eyebrow>
          <h2 className="max-w-3xl text-3xl font-bold tracking-[-0.04em] sm:text-5xl">Problems worth solving responsibly.</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            <Card title="Vulnerability awareness">AI-assisted understanding of software weaknesses and security patterns.</Card>
            <Card title="Threat detection">Research into identifying suspicious activity and automated attacks.</Card>
            <Card title="Practical AI">Useful applications for developers and organizations where reliability matters.</Card>
          </div>
        </div>
      </section>
      <section className="border-t border-white/[0.08]">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <Eyebrow>Responsible development</Eyebrow>
          <h2 className="max-w-3xl text-3xl font-bold tracking-[-0.04em] sm:text-5xl">Measure before release.</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <Card title="Defensive use">Keep work lawful, authorized and focused on protecting systems.</Card>
            <Card title="Risk evaluation">Assess accuracy, false positives and operational impact before deployment.</Card>
            <Card title="Data minimization">Use the least information necessary for a defined purpose.</Card>
            <Card title="Transparent limits">Describe what a system can and cannot do without overstating results.</Card>
          </div>
        </div>
      </section>
      <section className="border-t border-white/[0.08]">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="rounded-3xl border border-mint/20 bg-[#0d1b18] p-7 sm:p-10">
            <Eyebrow>Responsible reports</Eyebrow>
            <h2 className="text-3xl font-bold tracking-[-0.04em] sm:text-5xl">Found a security concern?</h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-[#a5b9af]">Share enough information to understand the issue without including passwords, API keys or personal records.</p>
            <div className="mt-8"><ActionLink href="/contact">Contact the team</ActionLink></div>
          </div>
        </div>
      </section>
    </>
  );
}
