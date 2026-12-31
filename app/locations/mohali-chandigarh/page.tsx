import MSwiper from "@/components/MSwiper";
import type { Metadata } from "next";
import Link from "@/components/Link";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import Faq from "@/components/Faq";
import { services } from "@/lib/services";
import { industries } from "@/lib/industries";
import { breadcrumb } from "@/lib/schema";
import { abs, site } from "@/lib/site";

export const metadata: Metadata = { title: "Web Designing & SEO Company in Mohali", description: "RC Tech Solutions is a Mohali-based team for websites, CRMs, SEO and digital marketing, serving Chandigarh, Panchkula, Zirakpur, Kharar, Punjab and clients across India.", alternates: { canonical: "/locations/mohali-chandigarh" } };
const faqs = [{ q: "Where is RC Tech Solutions located?", a: "We are based in Mohali, Punjab, and work with businesses across the Chandigarh tricity (Chandigarh, Mohali, Panchkula), the rest of Punjab, India and overseas." }, { q: "Can we meet in person?", a: "If you are in the tricity, yes. Most project work is remote through video calls and shared tools, which keeps things fast for everyone." }, { q: "Do you handle local SEO for tricity businesses?", a: "Yes. Google Business Profile, local landing pages and citations for clinics, shops, institutes and service providers in Mohali, Chandigarh and Panchkula." }];
export default function Location() {
  return (
    <>
      <JsonLd data={breadcrumb([{ name: "Home", path: "/" }, { name: "Locations", path: "/locations/mohali-chandigarh" }])} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ProfessionalService", name: site.name, url: abs("/locations/mohali-chandigarh"), areaServed: ["Mohali", "Chandigarh", "Panchkula", "Punjab", "India"], address: { "@type": "PostalAddress", addressLocality: "Mohali", addressRegion: "Punjab", addressCountry: "IN" } }} />
      <PageHero eyebrow="Mohali · Chandigarh · Panchkula" title="Your local tech team in the *tricity.*" lead="We are based in Mohali and build websites, software and growth for businesses in the Chandigarh tricity, across Punjab and beyond." />
      <section className="container-x grid gap-10 pb-16 md:grid-cols-12 md:pb-24">
        <div className="md:col-span-7 space-y-5 text-lg leading-8 text-bone/75">
          <p>Being local matters for a few things: you can meet us, we understand your market, and for local search we know which neighbourhood and area terms your customers actually use in Mohali, Chandigarh and Panchkula.</p>
          <p>Being based here does not limit us. Most of our work runs remotely with clients across India and overseas, because that is how modern projects move fast. Local clients simply get the option of sitting down with the team.</p>
          <p>The tricity has a strong mix of clinics and hospitals, coaching institutes, real estate developers, D2C brands and service businesses. These are the markets where we have the most to offer.</p>
        </div>
        <aside className="md:col-span-5 rounded-3xl border border-line p-8"><p className="eyebrow mb-4">Contact</p><p className="font-display text-2xl font-semibold">Mohali, Punjab, India</p><a href={`mailto:${site.email}`} className="mt-3 block text-gold underline">{site.email}</a><Link href="/start" className="btn btn-solid mt-6">Start a project <span className="arr">→</span></Link></aside>
      </section>
      <section className="border-y border-line bg-coal"><div className="container-x py-16 md:py-24"><p className="eyebrow mb-4">What we do for tricity businesses</p><MSwiper className="grid gap-4 md:grid-cols-2 lg:grid-cols-3" label="Services" w="75%">{services.map((s) => <Link key={s.slug} href={`/services/${s.slug}`} className="rounded-2xl border border-line bg-ink p-6 transition-colors hover:border-gold"><h2 className="font-display text-xl font-semibold">{s.title}</h2><p className="mt-2 text-sm leading-6 text-bone/65">{s.short}</p></Link>)}</MSwiper></div></section>
      <section className="container-x py-16 md:py-24"><p className="eyebrow mb-4">Industries we know</p><ul className="flex flex-wrap gap-2">{industries.map((i) => <li key={i.slug}><Link href={`/industries/${i.slug}`} className="chip">{i.title}</Link></li>)}</ul></section>
      <Faq faqs={faqs} title="Local questions, answered." />
    </>
  );
}
