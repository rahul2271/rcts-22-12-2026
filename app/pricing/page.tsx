import MSwiper from "@/components/MSwiper";
import type { Metadata } from "next";
import Link from "@/components/Link";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import Faq from "@/components/Faq";
import { engagement } from "@/lib/trustData";
import { services } from "@/lib/services";
import { breadcrumb } from "@/lib/schema";

export const metadata: Metadata = { title: "Pricing: How We Quote Websites, CRMs & Marketing", description: "How RC Tech Solutions prices work: fixed quotes, what drives cost for each service, our three engagement models and what we never charge for.", alternates: { canonical: "/pricing" } };
const drivers: Record<string, string[]> = {
  "web-development": ["Number of unique page types and templates", "Custom features such as booking, payments or portals", "How much content we write versus you supply", "Integrations with CRM, WhatsApp, payments"],
  "crm-erp-development": ["Number of modules and user roles", "Integrations (accounting, WhatsApp, telephony)", "Data migration from spreadsheets or old systems", "Reporting and compliance requirements"],
  "ui-ux-design": ["Number of screens and flows", "Depth of research and testing", "Whether a full design system is needed", "Web only, or web and mobile"],
  seo: ["Size of the site and competitiveness of your market", "Amount of content to be written", "Local versus national targeting", "Technical debt to fix"],
  "social-media-marketing": ["Platforms and posting frequency", "Share of video and design in the mix", "Community management scope", "Paid promotion alongside"],
  "video-production": ["Length and complexity of edits", "Volume per month", "Motion graphics or live footage guidance", "Number of formats and revisions"],
  "digital-marketing": ["Number of channels and campaigns", "Creative production needs", "Tracking and landing page work", "Management scope (ad spend is paid directly by you)"],
};
const faqs = [{ q: "Why don’t you list prices?", a: "Two projects that look similar can differ by several times in effort. A list price would either be too low to be true or too high to be fair. We quote after a short call, in writing, as a fixed price." }, { q: "Do you charge by the hour?", a: "Not for scoped projects. You get a fixed price for a defined scope. Retainers are monthly with a defined set of deliverables." }, { q: "Are there hidden costs?", a: "No. Third-party costs such as hosting, domains, premium plugins and ad spend are listed in the proposal, and you pay those providers directly." }, { q: "Can I start small?", a: "Yes. We often phase larger work, starting with the module or page that matters most, so you see value before committing further." }, { q: "What if my budget is limited?", a: "Tell us. We will say what is realistic, and suggest a smaller first phase rather than cutting corners." }];
export default function Pricing() {
  return (
    <>
      <JsonLd data={breadcrumb([{ name: "Home", path: "/" }, { name: "Pricing", path: "/pricing" }])} />
      <PageHero eyebrow="Pricing" title="Fixed quotes. *No* surprises." lead="We do not publish a price list because honest pricing depends on scope. We do publish how we price, what drives cost, and what we will never do." />
      <section className="container-x pb-16 md:pb-24"><p className="eyebrow mb-4">Three ways to work with us</p>
        <MSwiper className="grid gap-5 md:grid-cols-3" label="Engagement models">{engagement.map((e) => (
          <div key={e.t} className={`flex flex-col rounded-3xl border p-8 ${e.featured ? "on-dark border-bone bg-bone text-ink" : "border-line"}`}><h2 className="font-display text-2xl font-semibold">{e.t}</h2><p className={`mt-2 text-sm leading-6 ${e.featured ? "text-ink/65" : "text-bone/60"}`}>{e.for}</p><ul className="mt-6 flex-1 space-y-2.5">{e.pts.map((p) => <li key={p} className="flex gap-3 text-sm leading-6"><span className={e.featured ? "text-[#A5B4FC]" : "text-gold"}>✓</span>{p}</li>)}</ul>
            <Link href="/start" className={`btn mt-8 justify-center ${e.featured ? "!border-ink !bg-ink !text-bone" : ""}`}>{e.cta} →</Link></div>))}</MSwiper></section>
      <section className="border-y border-line bg-coal"><div className="container-x py-16 md:py-24"><p className="eyebrow mb-4">What drives cost</p><h2 className="h-display mb-10 max-w-3xl text-3xl md:text-5xl">The honest list, service by service.</h2>
        <MSwiper className="grid gap-4 md:grid-cols-2" label="What drives cost" w="82%">{services.map((s) => <div key={s.slug} className="rounded-2xl border border-line bg-ink p-6"><h3 className="font-display text-xl font-semibold"><Link href={`/services/${s.slug}`} className="hover:text-gold">{s.title}</Link></h3><ul className="mt-3 space-y-2">{drivers[s.slug].map((d) => <li key={d} className="flex gap-3 text-sm leading-6 text-bone/75"><span className="text-gold">›</span>{d}</li>)}</ul></div>)}</MSwiper></div></section>
      <section className="container-x grid gap-10 py-16 md:grid-cols-2 md:py-24">
        <div className="rounded-3xl border border-line p-8"><p className="eyebrow mb-4">What we promise</p><ul className="space-y-3">{["A written fixed quote before work starts", "Third-party costs listed separately and paid by you directly", "Clear change requests, never silent scope creep", "You own what we build"].map((t) => <li key={t} className="flex gap-3 leading-7"><span className="text-gold">✓</span>{t}</li>)}</ul></div>
        <div className="rounded-3xl bg-coal p-8"><p className="mb-4 font-mono text-xs text-mute">// what we will not do</p><ul className="space-y-3">{["Pad hours to inflate invoices", "Hide costs in fine print", "Lock you in with proprietary tools", "Promise rankings or results nobody can guarantee"].map((t) => <li key={t} className="flex gap-3 leading-7 text-bone/65"><span className="text-mute">✕</span>{t}</li>)}</ul></div>
      </section>
      <Faq faqs={faqs} title="Pricing questions, answered." />
      <section className="container-x pb-24"><Link href="/start" className="btn btn-solid">Get a fixed quote <span className="arr">→</span></Link></section>
    </>
  );
}
