import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import Words from "@/components/Words";
import Reveal from "@/components/Reveal";
import DynamicForm from "@/components/DynamicForm";
import { breadcrumb } from "@/lib/schema";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Start a Project: Tell Us What You Need",
  description: "Tell RC Tech Solutions what you need, your goal and budget, and get a straight answer within one working day.",
  alternates: { canonical: "/start" },
};
export default function Start() {
  return (
    <>
      <JsonLd data={breadcrumb([{ name: "Home", path: "/" }, { name: "Start a project", path: "/start" }])} />
      <section className="container-x grid gap-2.5 py-20 max-md:!py-2.5 md:grid-cols-12 md:gap-16 md:py-32">
        <div className="md:col-span-5 md:sticky md:top-28 md:self-start">
          <p className="eyebrow mb-6 max-md:hidden">Start a project</p>
          <Words as="h1" text="Tell us. Then we *talk.*" className="h-display text-lg md:text-[clamp(2.4rem,5vw,4.6rem)]" />
          <Reveal delay={400} className="max-md:hidden">
            <p className="mt-8 leading-7 text-bone/70">Tell us what you need and roughly what you are working with. You get a straight answer on fit, scope and price within one working day.</p>
            <ul className="mt-10 space-y-4 text-sm">{["Fixed quote in writing", "Founder-led team", "No sales script, no pressure"].map((t) => <li key={t} className="flex gap-3"><span className="text-gold">✓</span>{t}</li>)}</ul>
            <p className="mt-10 text-sm text-mute">Prefer email? <a className="border-b border-gold text-gold" href={`mailto:${site.email}`}>{site.email}</a></p>
            {site.booking && <a href={site.booking} target="_blank" rel="noopener noreferrer" className="btn mt-6">Or book a call directly <span className="arr">↗</span></a>}
          </Reveal>
        </div>
        <div className="md:col-span-7"><div className="rounded-2xl border border-[#C3CAE0] bg-ink p-3.5 shadow-[0_24px_60px_-36px_rgba(11,16,32,.45)] md:rounded-3xl md:p-10"><DynamicForm /></div></div>
      </section>
    </>
  );
}
