import { industrySeo } from "@/lib/seo";
import MSwiper from "@/components/MSwiper";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "@/components/Link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import Words from "@/components/Words";
import Reveal from "@/components/Reveal";
import Faq from "@/components/Faq";
import LeadForm from "@/components/LeadForm";
import ProjectCard from "@/components/ProjectCard";
import Reviews from "@/components/Reviews";
import GuideSection from "@/components/GuideSection";
import { industryGuides } from "@/lib/guides";
import FloatingCta from "@/components/FloatingCta";
import { industries, getIndustry } from "@/lib/industries";
import { getSub } from "@/lib/subServices";
import { getService } from "@/lib/services";
import { projects } from "@/lib/projects";
import { breadcrumb } from "@/lib/schema";
import { abs, site } from "@/lib/site";

type P = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => industries.map((i) => ({ slug: i.slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const x = getIndustry((await params).slug); if (!x) return {};
  return { title: industrySeo[x.slug] ?? x.title, description: `${x.headline} ${x.short}`.slice(0, 160), keywords: x.keywords, alternates: { canonical: `/industries/${x.slug}` },
    openGraph: { title: `${x.title} | ${site.name}`, description: x.short, url: abs(`/industries/${x.slug}`), type: "website" } };
}
export default async function IndustryPage({ params }: P) {
  const x = getIndustry((await params).slug); if (!x) notFound();
  const url = abs(`/industries/${x.slug}`);
  const builds = x.build.map(([s, sub]) => ({ s, sub, title: getSub(s, sub)?.title || sub, short: getSub(s, sub)?.short || "", parent: getService(s)?.title || "" }));
  const proof = projects.filter((p) => x.projects.includes(p.slug));
  const others = industries.filter((o) => o.slug !== x.slug).slice(0, 3);
  return (
    <>
      <JsonLd data={breadcrumb([{ name: "Home", path: "/" }, { name: "Industries", path: "/industries" }, { name: x.title, path: `/industries/${x.slug}` }])} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: `${x.title}: websites, software and digital marketing`, serviceType: "Digital agency services", description: x.desc, url, audience: { "@type": "Audience", audienceType: x.title }, provider: { "@id": abs("/#org") }, areaServed: ["IN", "Worldwide"] }} />
      <article style={{ ["--accent" as any]: x.theme.a, ["--accent2" as any]: x.theme.b }}>
        <header className="relative overflow-hidden">
          <div className="bg-grid pointer-events-none absolute inset-x-0 top-0 -z-10 h-[700px]" />
          <div className="container-x grid items-center gap-10 py-16 md:py-28 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <nav aria-label="Breadcrumb" className="eyebrow mb-6"><Link href="/industries" className="hover:text-bone">Industries</Link> / {x.title}</nav>
              <Words as="h1" text={x.headline} className="h-display text-[clamp(2.1rem,4.8vw,4.6rem)]" />
              <Reveal delay={500}><p className="mt-7 max-w-xl text-lg leading-8 text-bone/70">{x.desc}</p>
                <div className="mt-9 flex flex-wrap gap-3"><a href="#enquire" className="btn btn-solid">Talk about {x.title.toLowerCase()} <span className="arr">→</span></a><Link href="/industries" className="btn">All industries</Link></div></Reveal>
            </div>
            <div className="lg:col-span-5"><div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-line bg-coal shadow-[0_40px_90px_-50px_rgb(var(--accent)/.7)]"><Image src={`/industries/${x.slug}.jpg`} alt={`${x.title} industry`} fill priority sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" /></div></div>
          </div>
        </header>

        <section className="border-y border-line bg-coal"><div className="container-x py-20 md:py-28">
          <p className="eyebrow mb-4">The problem</p><Words as="h2" text="What holds this industry *back.*" className="h-display mb-12 text-3xl md:text-5xl" />
          <MSwiper className="grid gap-4 md:grid-cols-3" label="Problems" w="78%">{x.pains.map((p, i) => <Reveal key={p} delay={i * 80}><div className="h-full rounded-2xl border border-line bg-ink p-7"><span className="font-mono text-sm text-gold">0{i + 1}</span><p className="mt-4 font-display text-xl font-semibold leading-snug">{p}</p></div></Reveal>)}</MSwiper>
        </div></section>

        <section className="container-x py-20 md:py-28">
          <p className="eyebrow mb-4">What we build</p><Words as="h2" text={`The ${x.title.toLowerCase()} *toolkit.*`} className="h-display mb-12 text-3xl md:text-5xl" />
          <MSwiper className="grid gap-4 md:grid-cols-2" label="What we build" w="80%">{builds.map((b, i) => (
            <Reveal key={b.sub} delay={(i % 2) * 80}><Link href={`/services/${b.s}/${b.sub}`} className="group flex h-full flex-col justify-between rounded-2xl border border-line p-7 transition-colors hover:border-gold">
              <div><span className="font-mono text-xs text-gold">{b.parent}</span><h3 className="mt-2 font-display text-2xl font-semibold group-hover:text-gold">{b.title}</h3><p className="mt-3 leading-7 text-bone/65">{b.short}</p></div><span className="mt-6 font-mono text-xs text-gold">Explore →</span></Link></Reveal>
          ))}</MSwiper>
        </section>

        <section className="border-y border-line bg-coal"><div className="container-x grid gap-12 py-20 md:grid-cols-12 md:py-28">
          <div className="md:col-span-4 md:sticky md:top-28 md:self-start"><p className="eyebrow mb-4">Built in</p><Words as="h2" text="What your system *needs.*" className="h-display text-3xl md:text-4xl" /></div>
          <MSwiper className="grid gap-3 sm:grid-cols-2 md:col-span-8" label="Features" w="70%">{x.features.map((f) => <li key={f} className="flex gap-3 rounded-xl border border-line bg-ink p-5 leading-7"><span className="text-gold">✓</span>{f}</li>)}</MSwiper>
        </div></section>

        {industryGuides[x.slug] && <GuideSection guide={industryGuides[x.slug]} related={builds.map((b) => ({ href: `/services/${b.s}/${b.sub}`, title: b.title }))} />}

        {proof.length > 0 && (
          <section className="container-x py-20 md:py-28"><p className="eyebrow mb-4">Real work in this space</p><Words as="h2" text="We have *built* it." className="h-display mb-12 text-3xl md:text-5xl" />
            <MSwiper className="grid gap-8 md:grid-cols-2" label="Projects">{proof.map((p) => <ProjectCard key={p.slug} p={p} />)}</MSwiper></section>
        )}

        <section id="enquire" className="scroll-mt-20 border-t border-line"><div className="container-x grid gap-12 py-20 md:grid-cols-12 md:py-32">
          <div className="md:col-span-5 md:sticky md:top-28 md:self-start"><p className="eyebrow mb-4">Get a quote</p><Words as="h2" text={`Serving *${x.title.toLowerCase()}?* Say so.`} className="h-display text-4xl md:text-5xl" />
            <p className="mt-6 max-w-sm leading-7 text-bone/70">Tell us what you need. You get a straight answer on scope, timeline and price within one working day.</p><a href={`mailto:${site.email}`} className="mt-8 inline-block border-b border-gold pb-1 text-gold">{site.email}</a></div>
          <div className="md:col-span-7"><LeadForm service={`Industry: ${x.title}`} serviceSlug={`industries/${x.slug}`} extras={[{ name: "need", label: "What do you need?", options: builds.map((b) => b.title) }]} /></div>
        </div></section>

        <Reviews compact />
        <Faq faqs={x.faqs} title={`${x.title}: straight answers.`} />

        <section className="container-x border-t border-line py-16"><p className="eyebrow mb-8">Other industries</p>
          <MSwiper className="grid gap-4 md:grid-cols-3" w="78%" label="Other industries">{others.map((o) => <Link key={o.slug} href={`/industries/${o.slug}`} className="group rounded-2xl border border-line p-6 transition-colors hover:border-gold"><span className="font-display text-2xl font-semibold group-hover:text-gold">{o.title}</span><p className="mt-2 text-sm leading-6 text-bone/60">{o.short}</p></Link>)}</MSwiper></section>
        <FloatingCta label="Get a quote" />
      </article>
    </>
  );
}
