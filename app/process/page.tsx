import MSwiper from "@/components/MSwiper";
import type { Metadata } from "next";
import Link from "@/components/Link";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import Faq from "@/components/Faq";
import Reveal from "@/components/Reveal";
import { breadcrumb } from "@/lib/schema";
import { abs } from "@/lib/site";

export const metadata: Metadata = { title: "How We Work: Our Process From Call to Launch", description: "Our six-step process: discovery, proposal, design, build, launch and growth. What happens at each stage and what we need from you.", alternates: { canonical: "/process" } };
const phases = [
  { n: "01", t: "Discovery call", d: "A direct conversation, usually 30 to 45 minutes. We ask what you want to achieve, who your buyers are, what has not worked and what budget you are working with. If we are not the right team, we say so and point you elsewhere.", out: "A shared understanding of the goal and constraints.", need: "Someone who can speak for the business and make decisions." },
  { n: "02", t: "Proposal and fixed quote", d: "Within a few days you get a written proposal: scope, deliverables, timeline, price and what is out of scope. It is a fixed quote, so you know the cost before we start. We would rather argue about scope now than invoice for surprises later.", out: "A signed scope, timeline and price.", need: "Review and sign-off. Questions are welcome." },
  { n: "03", t: "Design and planning", d: "For websites and products we design the structure and the key screens first, in Figma, and share them for feedback. For marketing work we agree positioning, channels and measurement. Nothing is built until the direction is approved.", out: "Approved designs or an approved plan.", need: "Brand assets, content you already have, and timely feedback." },
  { n: "04", t: "Build in sprints", d: "Development, content and SEO work happens in short sprints with a working preview you can open and test. Each sprint ends with a review. Technical SEO, schema, forms, analytics and security are part of the build, not an add-on.", out: "A working preview at the end of every sprint.", need: "Feedback within a couple of working days so momentum holds." },
  { n: "05", t: "Testing and launch", d: "We test on real devices and browsers, check speed and accessibility, set up redirects and tracking, and run a launch checklist. Launch day is planned, not improvised, and we monitor closely afterwards.", out: "A live, tracked and documented product.", need: "Access to domain and hosting, and final approvals." },
  { n: "06", t: "Support and growth", d: "After launch we offer maintenance, performance monitoring and ongoing growth work such as SEO, content and campaigns. You can take what we built and run with it, or keep us on a plan.", out: "Handover documentation and an optional ongoing plan.", need: "Nothing, unless you want us to keep improving results." },
];
const faqs = [{ q: "How long does a typical project take?", a: "A focused marketing website takes roughly three to six weeks. Custom CRMs and ERPs run in phases over several months. Your proposal states the timeline in writing." }, { q: "Do I need to prepare anything before the call?", a: "No. A rough idea of your goal, your audience and your budget range is enough." }, { q: "Who will I talk to during the project?", a: "You have a named lead and direct access to the founder. There is no account-manager relay." }, { q: "What if I want changes mid-project?", a: "We handle changes through a simple change request: what it is, what it costs and what it moves. You always decide." }];
export default function Process() {
  return (
    <>
      <JsonLd data={breadcrumb([{ name: "Home", path: "/" }, { name: "How we work", path: "/process" }])} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "HowTo", name: "How RC Tech Solutions runs a project", url: abs("/process"), step: phases.map((p, i) => ({ "@type": "HowToStep", position: i + 1, name: p.t, text: p.d })) }} />
      <PageHero eyebrow="How we work" title="Six steps. *No* mystery." lead="Here is exactly what happens from the first call to launch and beyond, and what we need from you at each stage." />
      <div className="container-x pb-20 md:pb-28"><MSwiper className="md:space-y-5" label="Project phases">{phases.map((p, i) => (
        <Reveal key={p.n} delay={(i % 2) * 60}><div className="grid h-full content-start gap-4 md:gap-6 rounded-3xl border border-line p-6 md:grid-cols-12 md:p-10">
          <div className="md:col-span-4"><span className="font-mono text-sm text-gold">{p.n}</span><h2 className="mt-2 font-display text-3xl font-semibold">{p.t}</h2></div>
          <div className="md:col-span-8"><p className="leading-8 text-bone/75">{p.d}</p><div className="mt-5 grid gap-4 sm:grid-cols-2"><p className="rounded-xl bg-coal p-4 text-sm"><span className="font-mono text-xs text-gold">// you get </span>{p.out}</p><p className="rounded-xl bg-coal p-4 text-sm"><span className="font-mono text-xs text-gold">// we need </span>{p.need}</p></div></div>
        </div></Reveal>))}</MSwiper>
        <div className="mt-12 flex flex-wrap gap-3"><Link href="/start" className="btn btn-solid">Start with a call <span className="arr">→</span></Link><Link href="/pricing" className="btn">How we price</Link></div></div>
      <Faq faqs={faqs} title="Process questions, answered." />
    </>
  );
}
