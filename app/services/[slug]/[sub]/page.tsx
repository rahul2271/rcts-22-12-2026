import MSwiper from "@/components/MSwiper";
import type { Metadata } from "next";
import Link from "@/components/Link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import Faq from "@/components/Faq";
import Words from "@/components/Words";
import Reveal from "@/components/Reveal";
import Scene from "@/components/art/LazyScene";
import ServiceUI from "@/components/art/ServiceUI";
import { themeStyle } from "@/lib/serviceThemes";
import ProcessTimeline from "@/components/ProcessTimeline";
import LeadForm from "@/components/LeadForm";
import FloatingCta from "@/components/FloatingCta";
import Reviews from "@/components/Reviews";
import { getService } from "@/lib/services";
import { subServices, getSub, subsOf } from "@/lib/subServices";
import { extras, steps } from "@/lib/serviceExtras";
import { breadcrumb } from "@/lib/schema";
import { abs, site } from "@/lib/site";

type P = { params: Promise<{ slug: string; sub: string }> };
export const generateStaticParams = () => subServices.map((s) => ({ slug: s.service, sub: s.slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug, sub } = await params; const s = getSub(slug, sub); if (!s) return {};
  return { title: `${s.title} in Mohali, India`, description: `${s.short} RC Tech Solutions, Mohali, serving India and overseas.`.slice(0, 160), alternates: { canonical: `/services/${slug}/${sub}` },
    openGraph: { title: `${s.title} | ${site.name}`, description: s.short, url: abs(`/services/${slug}/${sub}`), type: "website" } };
}
export default async function SubPage({ params }: P) {
  const { slug, sub } = await params;
  const s = getSub(slug, sub), parent = getService(slug);
  if (!s || !parent) notFound();
  const x = extras[slug]; const siblings = subsOf(slug).filter((o) => o.slug !== sub);
  const url = abs(`/services/${slug}/${sub}`);
  return (
    <>
      <JsonLd data={breadcrumb([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }, { name: parent.title, path: `/services/${slug}` }, { name: s.title, path: `/services/${slug}/${sub}` }])} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: s.title, serviceType: s.title, description: s.intro, url, provider: { "@id": abs("/#org") }, areaServed: ["IN", "Worldwide"], category: parent.title,
        hasOfferCatalog: { "@type": "OfferCatalog", name: `${s.title} includes`, itemListElement: s.includes.map((d) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: d } })) } }} />
      <article style={themeStyle(slug)}>
        <header className="relative overflow-hidden">
          <div className="bg-grid pointer-events-none absolute inset-x-0 top-0 -z-10 h-[700px]" />
          <div className="container-x grid items-center gap-12 py-24 md:py-32 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <nav aria-label="Breadcrumb" className="eyebrow mb-8"><Link href="/services" className="hover:text-bone">Services</Link> / <Link href={`/services/${slug}`} className="hover:text-bone">{parent.title}</Link> / {s.title}</nav>
              <Words as="h1" text={s.headline} className="h-display text-[clamp(2.1rem,4.6vw,4.4rem)]" />
              <Reveal delay={600}>
                <p className="mt-8 max-w-xl text-lg leading-8 text-bone/70">{s.intro}</p>
                <div className="mt-10 flex flex-wrap gap-4"><a href="#enquire" className="btn btn-solid">Get a quote for {s.title} <span className="arr">→</span></a><Link href={`/services/${slug}`} className="btn">← {parent.title}</Link></div>
              </Reveal>
            </div>
            <div className="lg:col-span-5"><Scene kind={slug} /></div>
          </div>
          <div className="border-y border-line"><div className="container-x"><div className="grid grid-cols-2 gap-px bg-line md:grid-cols-4">
            {[["Typical timeline", s.timeline], ["Team", "Specialists, one lead"], ["Reply time", "Within 1 working day"], ["Pricing", "Fixed quote after a short call"]].map(([k, v]) => <div key={k} className="bg-ink px-4 py-4 md:px-6 md:py-8"><p className="text-[10px] uppercase tracking-[0.25em] text-mute">{k}</p><p className="mt-2 font-display text-base md:text-xl">{v}</p></div>)}
          </div></div></div>
        </header>

        <section className="container-x py-24 md:py-32">
          <div className="mb-10 max-w-3xl"><p className="eyebrow mb-4">What it looks like</p><Words as="h2" text={`${parent.title}, *in practice.*`} className="h-display text-3xl md:text-5xl" /></div>
          <ServiceUI slug={slug} />
        </section>

        <section className="border-y border-line bg-coal"><div className="container-x grid gap-16 py-28 md:grid-cols-12">
          <div className="md:col-span-4 md:sticky md:top-32 md:self-start"><p className="eyebrow mb-4">What is included</p><Words as="h2" text="No vague *deliverables.*" className="h-display text-4xl md:text-5xl" /></div>
          <ol className="md:col-span-8 border-t border-line">{s.includes.map((d, i) => <Reveal key={d} delay={i * 40}><li className="group flex items-baseline gap-4 border-b border-line py-4 md:gap-6 md:py-7 transition-all duration-500 hover:pl-4"><span className="font-mono text-sm text-gold">0{i + 1}</span><span className="font-display text-lg leading-snug md:text-2xl">{d}</span></li></Reveal>)}</ol>
        </div></section>

        <section className="container-x py-24 md:py-32"><MSwiper className="mswipe-box grid gap-px bg-line md:grid-cols-2" label="Is this for you">
          <Reveal className="bg-ink p-6 md:p-14"><p className="eyebrow mb-6">Best for</p><ul className="space-y-5">{s.bestFor.map((t) => <li key={t} className="flex gap-4 leading-7 text-bone/80"><span className="text-gold">✓</span>{t}</li>)}</ul></Reveal>
          <Reveal className="bg-ink p-6 md:p-14" delay={120}><p className="mb-6 font-mono text-xs text-mute">// skip us if</p><ul className="space-y-5">{x.notFor.map((t) => <li key={t} className="flex gap-4 leading-7 text-bone/55"><span className="text-mute">✕</span>{t}</li>)}</ul></Reveal>
        </MSwiper></section>

        <section className="border-t border-line bg-coal"><div className="container-x py-28 md:py-36"><p className="eyebrow mb-4">How it runs</p><Words as="h2" text="From first call to *launch.*" className="h-display mb-20 text-4xl md:text-6xl" /><ProcessTimeline steps={steps} /></div></section>

        <section id="enquire" className="relative scroll-mt-20 overflow-hidden border-t border-line">
          <div className="container-x grid gap-16 py-28 md:grid-cols-12 md:py-40">
            <div className="md:col-span-5 md:sticky md:top-28 md:self-start">
              <p className="eyebrow mb-4">Get a quote</p>
              <Words as="h2" text={`Need *${s.title}?* Say so.`} className="h-display text-4xl md:text-5xl" />
              <p className="mt-6 max-w-sm leading-7 text-bone/70">Tell us what you need. You get a straight answer on scope, timeline and price within one working day. No sales script.</p>
              <a href={`mailto:${site.email}`} className="mt-8 inline-block border-b border-gold pb-1 text-gold">{site.email}</a>
            </div>
            <div className="md:col-span-7"><LeadForm service={`${parent.title} / ${s.title}`} serviceSlug={`${slug}/${sub}`} extras={x.fields} /></div>
          </div>
        </section>

        <Reviews compact />
        <Faq faqs={s.faqs} title={`${s.title}: straight answers.`} />

        <section className="container-x border-t border-line py-20"><p className="eyebrow mb-8">More in {parent.title}</p>
          <MSwiper className="grid gap-4 md:grid-cols-3" label="More services" w="80%">{siblings.slice(0, 3).map((o) => <Link key={o.slug} href={`/services/${slug}/${o.slug}`} className="group rounded-2xl border border-line p-7 transition-colors hover:border-gold"><span className="font-display text-2xl group-hover:text-gold">{o.title}</span><p className="mt-3 text-sm leading-6 text-bone/60">{o.short}</p></Link>)}</MSwiper>
        </section>
        <FloatingCta label="Get a quote" />
      </article>
    </>
  );
}
