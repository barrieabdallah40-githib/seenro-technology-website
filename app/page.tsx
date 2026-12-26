import type { Metadata } from "next";
import { ActionLink, Card, Eyebrow, PageHero, StatusBadge } from "@/components/ui";

export const metadata: Metadata = {
  title: "Infrastructure and technology built with purpose",
  description:
    "SEENRO Technology builds foundational infrastructure, developer tools and digital products for developers, businesses and organizations.",
};

export default function HomePage() {
  return (
    <>
      <PageHero
        eyebrow="Independent technology company · Sierra Leone"
        title={
          <>
            Build the foundations.
            <span className="block text-mint">Scale what matters.</span>
          </>
        }
        lead="SEENRO Technology develops foundational infrastructure, developer tools and practical digital products that help developers, businesses and organizations build for the future."
      >
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ActionLink href="/solutions">Explore our direction</ActionLink>
          <ActionLink href="/about" secondary>About SEENRO</ActionLink>
        </div>
      </PageHero>

      <section className="border-t border-white/[0.08]">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <Eyebrow>Our mission</Eyebrow>
          <h2 className="max-w-3xl text-3xl font-bold leading-tight tracking-[-0.04em] sm:text-5xl">
            Making dependable technology clearer and more accessible.
          </h2>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-[#a5b9af]">
            We are building technology around real operational needs: useful software, secure systems, scalable infrastructure and tools that reduce complexity for the people creating digital solutions.
          </p>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            <Card title="Foundational infrastructure">
              Long-term work toward reliable computing, data and application foundations.
            </Card>
            <Card title="Developer tools">
              Backend systems and workflows designed to help developers build with less repetition.
            </Card>
            <Card title="Digital products">
              Practical applications shaped by the needs of businesses, institutions and communities.
            </Card>
          </div>
        </div>
      </section>

      <section className="border-t border-white/[0.08]">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <Eyebrow>What we are building</Eyebrow>
          <div className="grid gap-4 lg:grid-cols-2">
            <Card title="SEENRO Core">
              <div className="mb-4"><StatusBadge>Under development</StatusBadge></div>
              <p>Our foundational backend platform for project resources, credentials and application data.</p>
              <a href="/core" className="mt-5 inline-block font-bold text-mint hover:text-[#70e8b8]">Explore SEENRO Core →</a>
            </Card>
            <Card title="SEENRO Studio">
              <div className="mb-4"><StatusBadge>Under development</StatusBadge></div>
              <p>A planned AI-powered environment for creating websites and web applications.</p>
              <a href="/solutions" className="mt-5 inline-block font-bold text-mint hover:text-[#70e8b8]">View solutions →</a>
            </Card>
          </div>
        </div>
      </section>

      <section className="border-t border-white/[0.08]">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid gap-10 md:grid-cols-[0.7fr_1.3fr] md:items-center">
            <div className="grid aspect-square max-h-72 place-items-center rounded-3xl border border-mint/20 bg-[radial-gradient(circle_at_center,rgba(69,214,160,.16),transparent_58%),linear-gradient(145deg,#10271f,#091510)] text-6xl font-black tracking-[-0.08em] text-mint">
              AB
            </div>
            <div>
              <Eyebrow>Leadership</Eyebrow>
              <h2 className="text-3xl font-bold tracking-[-0.04em] sm:text-5xl">ABDALLAH BARRIE</h2>
              <p className="mt-3 font-bold text-mint">Founder &amp; CEO</p>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-[#a5b9af]">
                Leading SEENRO Technology’s vision and development as an independent company focused on practical software and infrastructure.
              </p>
              <a href="/about" className="mt-6 inline-block font-bold text-mint hover:text-[#70e8b8]">Learn about SEENRO →</a>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-white/[0.08]">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="rounded-3xl border border-mint/20 bg-[radial-gradient(ellipse_at_top_right,rgba(69,214,160,.12),transparent_55%),linear-gradient(135deg,#10271f,#091510)] p-7 sm:p-10 lg:p-14">
            <Eyebrow>Our ambition</Eyebrow>
            <h2 className="max-w-3xl text-3xl font-bold leading-tight tracking-[-0.04em] sm:text-5xl">From Sierra Leone, building for a connected world.</h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-[#a5b9af]">We contribute to the digital future through careful engineering, transparent progress and technology designed for lasting use.</p>
            <div className="mt-8"><ActionLink href="/contact">Start a conversation</ActionLink></div>
          </div>
        </div>
      </section>
    </>
  );
}
