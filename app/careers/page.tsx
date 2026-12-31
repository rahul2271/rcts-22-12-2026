import MSwiper from "@/components/MSwiper";
import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import LeadForm from "@/components/LeadForm";
import { departments } from "@/lib/team";
import { breadcrumb } from "@/lib/schema";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Careers: Work With RC Tech Solutions in Mohali", description: "We hire developers, designers, SEO specialists, editors and marketers who care about craft and results. How we hire and how to apply.", alternates: { canonical: "/careers" } };
const roles = departments.map((d) => d.title);
export default function Careers() {
  return (
    <>
      <JsonLd data={breadcrumb([{ name: "Home", path: "/" }, { name: "Careers", path: "/careers" }])} />
      <PageHero eyebrow="Careers" title="Good at what you do? *Join us.*" lead="We are a small, founder-led team that cares about craft and results. We hire when projects need it, and we always want to hear from strong people." />
      <section className="container-x pb-16 md:pb-24"><MSwiper className="grid gap-10 md:grid-cols-3" w="80%" label="Why join us">
        {[["Craft over noise", "We would rather ship one thing that works than five that look busy. You will work on real products and real client results."], ["Direct and honest", "Feedback is straight and kind. No politics, no hidden agendas. If something is wrong, we say it early."], ["Ownership", "You will own your work end to end, with a founder who is also hands-on and available."]].map(([t, d]) => <div key={t} className="rounded-3xl border border-line p-8"><h2 className="font-display text-2xl font-semibold">{t}</h2><p className="mt-3 leading-7 text-bone/70">{d}</p></div>)}
      </MSwiper></section>
      <section className="border-y border-line bg-coal"><div className="container-x py-16 md:py-24 grid gap-12 md:grid-cols-12">
        <div className="md:col-span-5"><p className="eyebrow mb-4">Where we hire</p><h2 className="h-display text-3xl md:text-5xl">Five departments.</h2><p className="mt-5 leading-7 text-bone/70">We do not always have a listed opening. When you apply, we keep your details and reach out when a project needs your skills.</p><ul className="mt-6 space-y-2">{roles.map((r) => <li key={r} className="flex gap-3"><span className="text-gold">✓</span>{r}</li>)}</ul></div>
        <div className="md:col-span-7"><p className="eyebrow mb-4">How we hire</p><MSwiper className="space-y-4" label="How we hire" w="80%">{[["Send your work", "Portfolio, GitHub, Behance or samples. Work beats CVs."], ["Short intro call", "We talk about how you think and what you want to build."], ["Paid practical task", "A small, relevant task, kept short, and paid."], ["Decision", "A clear yes or no, quickly."]].map(([t, d], i) => <li key={t} className="flex gap-5 rounded-2xl border border-line bg-ink p-5"><span className="font-mono text-gold">0{i + 1}</span><span><b className="block font-display text-lg">{t}</b><span className="text-sm text-bone/70">{d}</span></span></li>)}</MSwiper></div>
      </div></section>
      <section className="container-x grid gap-12 py-16 md:grid-cols-12 md:py-24">
        <div className="md:col-span-5"><p className="eyebrow mb-4">Apply</p><h2 className="h-display text-3xl md:text-5xl">Send us your work.</h2><p className="mt-5 leading-7 text-bone/70">Share a link to your portfolio or profile in the message. Or email <a className="border-b border-gold text-gold" href={`mailto:${site.email}?subject=Joining%20RC%20Tech%20Solutions`}>{site.email}</a>.</p></div>
        <div className="md:col-span-7"><LeadForm service="Careers application" serviceSlug="careers" extras={[{ name: "role", label: "Which area?", options: roles }]} /></div>
      </section>
    </>
  );
}
