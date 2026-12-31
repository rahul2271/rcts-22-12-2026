import MSwiper from "@/components/MSwiper";
import type { Metadata } from "next";
import Link from "@/components/Link";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import { services } from "@/lib/services";
import { industries } from "@/lib/industries";
import { serviceGuides, industryGuides } from "@/lib/guides";
import { getPosts } from "@/lib/wp";
import { breadcrumb } from "@/lib/schema";

export const revalidate = 300;
export const metadata: Metadata = { title: "Guides & Resources: Web, SEO, CRM and Growth", description: "Practical guides on web development, CRM, SEO, design and marketing, plus industry guides and free tools from RC Tech Solutions.", alternates: { canonical: "/resources" } };
export default async function Resources() {
  const { posts } = await getPosts(1, 3);
  return (
    <>
      <JsonLd data={breadcrumb([{ name: "Home", path: "/" }, { name: "Resources", path: "/resources" }])} />
      <PageHero eyebrow="Resources" title="Guides that *actually* help." lead="Plain-English guides from the people who do the work. No gated PDFs, no fluff." />
      <section className="container-x pb-16 md:pb-24"><p className="eyebrow mb-5">Free tool</p><Link href="/audit" className="group flex flex-col justify-between gap-4 rounded-3xl border border-line p-8 transition-colors hover:border-gold md:flex-row md:items-center"><div><h2 className="font-display text-2xl font-semibold group-hover:text-gold md:text-3xl">Free website check</h2><p className="mt-2 max-w-xl text-bone/65">Paste your address and get a 60-second score on speed, SEO basics, schema, mobile and more.</p></div><span className="btn btn-solid">Check my site →</span></Link></section>
      <section className="container-x pb-16 md:pb-24"><p className="eyebrow mb-5">Guides by service</p><MSwiper className="grid gap-4 md:grid-cols-2" w="80%" label="Guides by service">{services.map((s) => <Link key={s.slug} href={`/services/${s.slug}#guide-h`} className="rounded-2xl border border-line p-6 transition-colors hover:border-gold"><span className="font-mono text-xs text-gold">{s.title}</span><h2 className="mt-2 font-display text-xl font-semibold">{serviceGuides[s.slug]?.title}</h2><p className="mt-2 text-sm leading-6 text-bone/65">{serviceGuides[s.slug]?.intro}</p></Link>)}</MSwiper></section>
      <section className="border-y border-line bg-coal"><div className="container-x py-16 md:py-24"><p className="eyebrow mb-5">Guides by industry</p><MSwiper className="grid gap-4 md:grid-cols-2" w="80%" label="Guides by industry">{industries.map((i) => <Link key={i.slug} href={`/industries/${i.slug}#guide-h`} className="rounded-2xl border border-line bg-ink p-6 transition-colors hover:border-gold"><span className="font-mono text-xs text-gold">{i.title}</span><h2 className="mt-2 font-display text-xl font-semibold">{industryGuides[i.slug]?.title}</h2><p className="mt-2 text-sm leading-6 text-bone/65">{industryGuides[i.slug]?.intro}</p></Link>)}</MSwiper></div></section>
      {posts.length > 0 && <section className="container-x py-16 md:py-24"><div className="mb-6 flex items-end justify-between"><p className="eyebrow">Latest from the blog</p><Link href="/blog" className="text-sm text-gold">All articles →</Link></div><div className="grid gap-4 md:grid-cols-3">{posts.map((p) => <Link key={p.id} href={`/blog/${p.slug}`} className="rounded-2xl border border-line p-6 hover:border-gold"><h3 className="font-display text-xl font-semibold">{p.title}</h3><p className="mt-2 line-clamp-3 text-sm leading-6 text-bone/65">{p.excerpt}</p></Link>)}</div></section>}
      <section className="container-x pb-24 pt-6"><Link href="/faq" className="btn">Read the FAQ →</Link></section>
    </>
  );
}
