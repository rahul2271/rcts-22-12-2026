import { serviceSeo } from "@/lib/seo";
import MSwiper from "@/components/MSwiper";
import type { Metadata } from "next";
import Link from "@/components/Link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import Faq from "@/components/Faq";
import Words from "@/components/Words";
import Reveal from "@/components/Reveal";
import ScrollWords from "@/components/ScrollWords";
import Parallax from "@/components/Parallax";
import Scene from "@/components/art/LazyScene";
import ServiceUI from "@/components/art/ServiceUI";
import { themeStyle } from "@/lib/serviceThemes";
import ProcessTimeline from "@/components/ProcessTimeline";
import LeadForm from "@/components/LeadForm";
import ImageReveal from "@/components/ImageReveal";
import FloatingCta from "@/components/FloatingCta";
import { getService, services } from "@/lib/services";
import { subsOf } from "@/lib/subServices";
import Reviews from "@/components/Reviews";
import GuideSection from "@/components/GuideSection";
import { serviceGuides } from "@/lib/guides";
import { industries } from "@/lib/industries";
import { extras, steps } from "@/lib/serviceExtras";
import { breadcrumb } from "@/lib/schema";
import { abs, site } from "@/lib/site";

type P = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  const title = serviceSeo[s.slug]?.[0] ?? `${s.title} in Mohali, India`;
  const description = serviceSeo[s.slug]?.[1] ?? s.short;
  return {
    title, description, keywords: s.keywords,
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: { title: `${title} | ${site.name}`, description: s.short, url: abs(`/services/${s.slug}`), type: "website" },
  };
}

export default async function ServicePage({ params }: P) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const x = extras[s.slug];
  const idx = services.findIndex((a) => a.slug === s.slug);
  const subs = subsOf(s.slug);
  const others = services.filter((o) => o.slug !== s.slug).slice(0, 3);
  return (
    <>
      <JsonLd data={breadcrumb([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }, { name: s.title, path: `/services/${s.slug}` }])} />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Service", name: s.title, serviceType: s.title, description: s.intro,
        provider: { "@id": abs("/#org") }, areaServed: ["IN", "Worldwide"], url: abs(`/services/${s.slug}`),
        hasOfferCatalog: { "@type": "OfferCatalog", name: `${s.title} deliverables`, itemListElement: s.deliverables.map((d) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: d } })) },
      }} />
      <article style={themeStyle(s.slug)}>
        <header className="relative overflow-hidden">
          <div className="absolute -right-32 top-0 -z-10 h-[700px] w-[700px] rounded-full opacity-60" style={{ background: "radial-gradient(circle, rgba(79,70,229,.07), transparent 65%)" }} />
          <div className="container-x grid items-center gap-12 py-24 md:py-32 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <nav aria-label="Breadcrumb" className="eyebrow mb-8"><Link href="/services" className="hover:text-bone">Services</Link> / 0{idx + 1} {s.title}</nav>
              <Words as="h1" text={s.headline} className="h-display text-[clamp(2.1rem,4.6vw,4.4rem)]" />
              <Reveal delay={700}>
                <p className="mt-10 max-w-xl text-lg leading-8 text-bone/70">{s.intro}</p>
                <div className="mt-12 flex flex-wrap gap-4"><a href="#enquire" className="btn btn-solid">Enquire about {s.title.toLowerCase()} <span className="arr">→</span></a><Link href="/services" className="btn">All services</Link></div>
              </Reveal>
            </div>
            <div className="lg:col-span-5"><Parallax speed={30}><Scene kind={s.slug} /></Parallax></div>
          </div>
          <div className="border-y border-line"><div className="container-x"><div className="grid grid-cols-2 gap-px bg-line md:grid-cols-4">
            {[["Typical timeline", x.timeline], ["Team", "Dev + design + SEO under one lead"], ["Reply time", "Within 1 working day"], ["Pricing", "Fixed quote after a short call"]].map(([k, v]) => (
              <div key={k} className="bg-ink px-4 py-4 md:px-6 md:py-8"><p className="text-[10px] uppercase tracking-[0.25em] text-mute">{k}</p><p className="mt-2 font-display text-base md:text-xl font-light">{v}</p></div>
            ))}
          </div></div></div>
        </header>

        <section className="container-x pb-24 pt-10 md:pb-32 md:pt-0">
          <div className="mb-10 max-w-3xl"><p className="eyebrow mb-4">What it looks like</p><Words as="h2" text={`The ${s.title.toLowerCase()} work, *up close.*`} className="h-display text-3xl md:text-5xl" /></div>
          <ServiceUI slug={s.slug} />
        </section>

        <section className="container-x py-32 md:py-44"><ScrollWords className="h-display max-w-5xl text-[clamp(1.7rem,4vw,3.6rem)]" text={x.statement} /></section>
        {subs.length > 0 && (
          <section className="container-x py-24 md:py-32">
            <div className="mb-14 max-w-3xl"><p className="eyebrow mb-4">What we offer</p><Words as="h2" text={`${s.title}, *broken down.*`} className="h-display text-4xl md:text-5xl" /></div>
            <MSwiper className="grid gap-4 md:grid-cols-2" label="What we offer" w="82%">
              {subs.map((o, i) => (
                <Reveal key={o.slug} delay={(i % 2) * 100}>
                  <Link href={`/services/${s.slug}/${o.slug}`} className="group flex h-full flex-col justify-between rounded-2xl border border-line p-8 transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-[0_20px_50px_-25px_rgba(79,70,229,.45)]">
                    <div><span className="font-mono text-xs text-gold">0{i + 1}</span><h3 className="mt-3 font-display text-2xl group-hover:text-gold">{o.title}</h3><p className="mt-3 leading-7 text-bone/65">{o.short}</p></div>
                    <div className="mt-8 flex items-center justify-between text-xs text-mute"><span className="font-mono">{o.timeline}</span><span className="text-gold transition-transform group-hover:translate-x-1">→</span></div>
                  </Link>
                </Reveal>
              ))}
            </MSwiper>
          </section>
        )}

        <section className="border-y border-line bg-coal">
          <div className="container-x grid gap-16 py-28 md:grid-cols-12">
            <div className="md:col-span-4 md:sticky md:top-32 md:self-start"><p className="eyebrow mb-4">What you get</p><Words as="h2" text="Deliverables, *not* promises." className="h-display text-4xl md:text-5xl" /></div>
            <ol className="md:col-span-8 border-t border-line">
              {s.deliverables.map((d, i) => (
                <Reveal key={d} delay={i * 40}>
                  <li className="group flex items-baseline gap-4 border-b border-line py-4 md:gap-6 md:py-8 transition-all duration-500 hover:pl-4">
                    <span className="font-display text-2xl font-light text-gold/85 group-hover:text-gold">0{i + 1}</span>
                    <span className="font-display text-lg font-light leading-snug md:text-3xl">{d}</span>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        <section className="container-x py-28 md:py-40">
          <MSwiper className="mswipe-box grid gap-px bg-line md:grid-cols-2" label="Is this for you">
            <Reveal className="bg-ink p-6 md:p-14"><p className="eyebrow mb-6">This is for you if</p><ul className="space-y-5">{x.forYou.map((t) => <li key={t} className="flex gap-4 leading-7 text-bone/80"><span className="text-gold">✓</span>{t}</li>)}</ul></Reveal>
            <Reveal className="bg-ink p-6 md:p-14" delay={120}><p className="mb-6 text-[11px] uppercase tracking-[0.28em] text-mute">Skip us if</p><ul className="space-y-5">{x.notFor.map((t) => <li key={t} className="flex gap-4 leading-7 text-bone/55"><span className="text-mute">✕</span>{t}</li>)}</ul></Reveal>
          </MSwiper>
        </section>

        <section className="border-t border-line bg-coal"><div className="container-x py-28 md:py-40">
          <p className="eyebrow mb-4">How it runs</p><Words as="h2" text="From first call to *launch.*" className="h-display mb-24 text-4xl md:text-6xl" />
          <ProcessTimeline steps={steps} />
        </div></section>

        <section id="enquire" className="relative scroll-mt-20 overflow-hidden border-t border-line">
          <div className="absolute inset-0 -z-10" style={{ background: "radial-gradient(60% 50% at 20% 0%, rgba(79,70,229,.07), transparent 70%)" }} />
          <div className="container-x grid gap-16 py-28 md:grid-cols-12 md:py-40">
            <div className="md:col-span-5 md:sticky md:top-28 md:self-start">
              <p className="eyebrow mb-4">Enquire</p>
              <Words as="h2" text={`Let’s talk *${s.title.toLowerCase()}.*`} className="h-display text-4xl md:text-6xl" />
              <p className="mt-8 max-w-sm leading-7 text-bone/70">Tell us what you need. You get a straight answer on scope, timeline and price within one working day. No sales script, no pressure.</p>
              <a href={`mailto:${site.email}`} className="mt-8 inline-block border-b border-gold pb-1 text-gold">{site.email}</a>
            </div>
            <div className="md:col-span-7"><LeadForm service={s.title} serviceSlug={s.slug} extras={x.fields} /></div>
          </div>
        </section>

        {serviceGuides[s.slug] && <GuideSection guide={serviceGuides[s.slug]} related={[...subs.slice(0, 4).map((o) => ({ href: `/services/${s.slug}/${o.slug}`, title: o.title })), ...industries.filter((i) => i.build.some(([sv]) => sv === s.slug)).slice(0, 3).map((i) => ({ href: `/industries/${i.slug}`, title: `${s.title} for ${i.title}` }))]} />}
        <Reviews compact />
        <Faq faqs={s.faqs} title={`${s.title} questions, answered.`} />

        <section className="container-x border-t border-line py-20">
          <p className="eyebrow mb-8">Also from us</p>
          <MSwiper className="mswipe-box grid gap-px bg-line md:grid-cols-3" label="Also from us" w="80%">
            {others.map((o) => <Link key={o.slug} href={`/services/${o.slug}`} className="group bg-ink p-8 transition-colors hover:bg-coal"><span className="font-display text-2xl font-light transition-colors group-hover:text-gold">{o.title}</span><p className="mt-3 text-sm leading-6 text-bone/55">{o.short}</p></Link>)}
          </MSwiper>
        </section>
        <FloatingCta label="Enquire" />
      </article>
    </>
  );
}
