import { ActionLink, Eyebrow } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-24 sm:px-6 lg:px-8">
      <Eyebrow>404</Eyebrow>
      <h1 className="text-5xl font-black tracking-[-0.05em] sm:text-7xl">Page not found.</h1>
      <p className="mt-6 max-w-xl text-lg leading-8 text-[#a5b9af]">The link may be out of date or the address may be incorrect.</p>
      <div className="mt-8"><ActionLink href="/">Back to home</ActionLink></div>
    </section>
  );
}
