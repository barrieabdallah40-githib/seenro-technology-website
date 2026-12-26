import type { Metadata } from "next";
import { ActionLink, Card, Eyebrow, PageHero, StatusBadge } from "@/components/ui";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about SEENRO Technology, our mission, vision and founder and CEO ABDALLAH BARRIE.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About SEENRO"
        title={<>Independent by design. <span className="text-mint">Purposeful by choice.</span></>}
        lead="SEENRO Technology is an independent technology company based in Sierra Leone, developing the software and infrastructure foundations that can help people and organizations build with confidence."
      />
      <section className="border-t border-white/[0.08]">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <Eyebrow>Mission</Eyebrow>
              <h2 className="text-3xl font-bold tracking-[-0.04em] sm:text-5xl">Make useful technology accessible, secure and dependable.</h2>
              <p className="mt-6 text-lg leading-8 text-[#a5b9af]">We build practical software and foundational systems that reduce friction for developers and organizations, with a focus on clarity, resilience and responsible growth.</p>
            </div>
            <div>
              <Eyebrow>Vision</Eyebrow>
              <h2 className="text-3xl font-bold tracking-[-0.04em] sm:text-5xl">Technology with the reach to connect opportunity.</h2>
              <p className="mt-6 text-lg leading-8 text-[#a5b9af]">We envision a future where organizations of every size can access the tools and infrastructure they need without unnecessary complexity.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="border-t border-white/[0.08]">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <Eyebrow>Principles</Eyebrow>
          <h2 className="text-3xl font-bold tracking-[-0.04em] sm:text-5xl">How we choose to build.</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card title="Security first">Design protections into foundations rather than treating trust as an afterthought.</Card>
            <Card title="Honest progress">Clearly distinguish development work, long-term direction and publicly available products.</Card>
            <Card title="Practical innovation">Start with real needs and avoid complexity that does not serve the problem.</Card>
            <Card title="Accessibility">Consider affordability, usability and different levels of technical experience.</Card>
            <Card title="Responsible growth">Expand capabilities only as engineering and operations are ready.</Card>
            <Card title="Independent thinking">Develop original direction while collaborating with suitable partners.</Card>
          </div>
        </div>
      </section>
      <section className="border-t border-white/[0.08]">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-6 md:grid-cols-[0.7fr_1.3fr] sm:py-20 lg:px-8 lg:py-24">
          <div className="grid aspect-square max-h-72 place-items-center rounded-3xl border border-mint/20 bg-[radial-gradient(circle_at_center,rgba(69,214,160,.16),transparent_58%),linear-gradient(145deg,#10271f,#091510)] text-6xl font-black tracking-[-0.08em] text-mint">AB</div>
          <div>
            <Eyebrow>Founder &amp; CEO</Eyebrow>
            <h2 className="text-4xl font-bold tracking-[-0.04em] sm:text-5xl">ABDALLAH BARRIE</h2>
            <p className="mt-4 text-lg text-mint">Founder &amp; Chief Executive Officer</p>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#a5b9af]">Leading SEENRO Technology’s product direction, engineering strategy and long-term vision.</p>
          </div>
        </div>
      </section>
      <section className="border-t border-white/[0.08]">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <Eyebrow>Current stage</Eyebrow>
          <h2 className="max-w-3xl text-3xl font-bold tracking-[-0.04em] sm:text-5xl">Building in focused stages.</h2>
          <div className="mt-8 flex flex-wrap gap-3">
            <StatusBadge>SEENRO Core — Under development</StatusBadge>
            <StatusBadge>SEENRO Studio — Under development</StatusBadge>
          </div>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-[#a5b9af]">Our products remain in development. Broader software, institutional systems and infrastructure work are part of our direction, not claims of publicly available services.</p>
          <div className="mt-8"><ActionLink href="/solutions">View our direction</ActionLink></div>
        </div>
      </section>
    </>
  );
}
