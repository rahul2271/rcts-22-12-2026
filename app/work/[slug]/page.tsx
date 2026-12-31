import type { Metadata } from "next";
import Image from "next/image";
import Link from "@/components/Link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import Words from "@/components/Words";
import Reveal from "@/components/Reveal";
import { getProject, projects, projectImage } from "@/lib/projects";
import { getService } from "@/lib/services";
import { breadcrumb } from "@/lib/schema";
import { abs } from "@/lib/site";

type P = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  return { title: `${p.name}: ${p.kind}`, description: `${p.tagline} ${p.brief}`.slice(0, 160), alternates: { canonical: `/work/${p.slug}` },
    openGraph: { title: `${p.name} | RC Tech Solutions`, description: p.tagline, url: abs(`/work/${p.slug}`), type: "article" } };
}
export default async function Project({ params }: P) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const img = projectImage(p.slug);
  const next = projects[(projects.findIndex((x) => x.slug === p.slug) + 1) % projects.length];
  const meta = [["Type", p.kind], ["Role", p.role], ["Stack", p.stack.join(", ")]];
  return (
    <>
      <JsonLd data={breadcrumb([{ name: "Home", path: "/" }, { name: "Work", path: "/work" }, { name: p.name, path: `/work/${p.slug}` }])} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "CreativeWork", name: p.name, description: p.brief, url: abs(`/work/${p.slug}`), creator: { "@id": abs("/#org") }, ...(p.url ? { sameAs: p.url } : {}) }} />
      <article>
        <header className="container-x py-24 md:py-32">
          <nav aria-label="Breadcrumb" className="eyebrow mb-8"><Link href="/work" className="hover:text-bone">Work</Link> / {p.name}</nav>
          <Words as="h1" text={p.name} className="h-display text-[clamp(2.8rem,8vw,7rem)]" />
          <p className="mt-6 max-w-2xl font-display text-2xl text-bone/70 md:text-4xl">{p.tagline}</p>
          <dl className="mt-16 grid gap-px border-y border-line bg-line sm:grid-cols-3">
            {meta.map(([k, v]) => <div key={k} className="bg-ink py-6 sm:px-6 first:sm:pl-0"><dt className="text-[10px] uppercase tracking-[0.25em] text-mute">{k}</dt><dd className="mt-2">{v}</dd></div>)}
          </dl>
          {p.url && <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn mt-10">Visit {p.url.replace("https://", "")} <span className="arr">↗</span></a>}
        </header>
        {p.results && p.results.length > 0 && <div className="container-x pb-16"><div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">{p.results.map((r) => <div key={r.label} className="bg-ink p-8"><p className="font-display text-5xl">{r.value}</p><p className="mt-2 text-xs uppercase tracking-[0.2em] text-mute">{r.label}</p></div>)}</div></div>}
        {img && <div className="container-x"><div className="relative aspect-[1900/920] overflow-hidden bg-coal"><Image src={img} alt={`${p.name} screenshot`} fill priority sizes="1280px" className="object-contain" /></div></div>}
        <section className="container-x grid gap-16 py-24 md:grid-cols-12 md:py-32">
          <div className="md:col-span-4"><p className="eyebrow">The brief</p></div>
          <Reveal className="md:col-span-8"><p className="font-display text-3xl leading-snug md:text-4xl">{p.brief}</p></Reveal>
        </section>
        <section className="border-y border-line bg-coal"><div className="container-x grid gap-16 py-24 md:grid-cols-12">
          <div className="md:col-span-4"><p className="eyebrow">What we built</p></div>
          <ol className="md:col-span-8 border-t border-line">
            {p.built.map((b, i) => <li key={b} className="flex gap-6 border-b border-line py-6"><span className="text-gold">0{i + 1}</span><span className="text-lg leading-8">{b}</span></li>)}
          </ol>
        </div></section>
        <section className="container-x py-24">
          <p className="eyebrow mb-6">Services involved</p>
          <div className="flex flex-wrap gap-3">{p.services.map((s) => { const sv = getService(s); return sv ? <Link key={s} href={`/services/${s}`} className="chip">{sv.title}</Link> : null; })}</div>
        </section>
        <section className="border-t border-line"><div className="container-x grid gap-10 py-24 md:grid-cols-2 md:py-32">
          <div><Words as="h2" text="Want something *like this?*" className="h-display text-4xl md:text-6xl" /><Link href="/contact" className="btn btn-solid mt-10">Start a project <span className="arr">→</span></Link></div>
          <Link href={`/work/${next.slug}`} className="group border-t border-line pt-8 md:border-l md:border-t-0 md:pl-12 md:pt-0"><p className="eyebrow">Next project</p><p className="mt-4 font-display text-5xl transition-colors group-hover:text-gold md:text-6xl">{next.name} →</p></Link>
        </div></section>
      </article>
    </>
  );
}
