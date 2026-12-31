import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "@/components/Link";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import Faq from "@/components/Faq";
import LeadForm from "@/components/LeadForm";
import { locations } from "@/lib/locations";
import { services } from "@/lib/services";
import { breadcrumb } from "@/lib/schema";
import { abs, site } from "@/lib/site";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => locations.map((l) => ({ slug: l.slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const l = locations.find((x) => x.slug === slug);
  if (!l) return {};
  return { title: l.title, description: l.description, alternates: { canonical: `/locations/${l.slug}` } };
}
export default async function LocationPage({ params }: P) {
  const { slug } = await params;
  const l = locations.find((x) => x.slug === slug);
  if (!l) notFound();
  return (
    <>
      <JsonLd data={breadcrumb([{ name: "Home", path: "/" }, { name: l.name, path: `/locations/${l.slug}` }])} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: l.title, url: abs(`/locations/${l.slug}`), areaServed: l.areas, provider: { "@type": "Organization", name: site.name, url: site.url } }} />
      <PageHero eyebrow={l.name} title={l.h1} lead={l.lead} />
      <section className="container-x grid gap-6 pb-16 md:grid-cols-3">
        {l.blocks.map(([h, t]) => <div key={h} className="rounded-3xl border border-line p-7"><h2 className="font-display text-2xl">{h}</h2><p className="mt-3 leading-7 text-bone/70">{t}</p></div>)}
      </section>
      <section className="container-x grid gap-10 pb-16 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl">Services</h2>
          <ul className="mt-5 grid gap-3">{services.map((s) => <li key={s.slug}><Link href={`/services/${s.slug}`} className="underline">{s.title}</Link></li>)}</ul>
          <p className="mt-6"><Link href="/work" className="btn">See our work →</Link></p>
        </div>
        <div className="rounded-3xl border border-line p-7"><h2 className="mb-4 font-display text-2xl">Get a free strategy call</h2><LeadForm compact /></div>
      </section>
      <Faq faqs={l.faqs.map(([q, a]) => ({ q, a }))} />
    </>
  );
}
