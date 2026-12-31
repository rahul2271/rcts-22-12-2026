import type { Metadata } from "next";
import Image from "next/image";
import Link from "@/components/Link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import { getAllSlugs, getPost, readTime } from "@/lib/wp";
import { breadcrumb } from "@/lib/schema";
import { abs, site } from "@/lib/site";

export const revalidate = 300;
type P = { params: Promise<{ slug: string }> };
export async function generateStaticParams() { return (await getAllSlugs()).map((s) => ({ slug: s.slug })); }

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const p = await getPost((await params).slug);
  if (!p) return {};
  return {
    title: p.title, description: p.excerpt.slice(0, 160), alternates: { canonical: `/blogs/${p.slug}` },
    openGraph: { type: "article", title: p.title, description: p.excerpt.slice(0, 160), url: abs(`/blogs/${p.slug}`), publishedTime: p.date, modifiedTime: p.modified, authors: [p.author], images: p.image ? [{ url: p.image }] : undefined },
    twitter: { card: "summary_large_image", title: p.title, description: p.excerpt.slice(0, 160), images: p.image ? [p.image] : undefined },
  };
}

export default async function Post({ params }: P) {
  const p = await getPost((await params).slug);
  if (!p) notFound();
  return (
    <>
      <JsonLd data={breadcrumb([{ name: "Home", path: "/" }, { name: "Insights", path: "/blogs" }, { name: p.title, path: `/blogs/${p.slug}` }])} />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "BlogPosting", headline: p.title, description: p.excerpt,
        image: p.image ? [p.image] : [abs("/opengraph-image")], datePublished: p.date, dateModified: p.modified,
        author: { "@type": "Person", name: p.author, url: abs("/about") }, publisher: { "@id": abs("/#org") },
        mainEntityOfPage: abs(`/blogs/${p.slug}`), inLanguage: "en-IN", wordCount: p.content.replace(/<[^>]*>/g, " ").split(/\s+/).length,
      }} />
      <article className="container-x py-20 md:py-28 max-w-3xl">
        <Link href="/blogs" className="eyebrow">← Insights</Link>
        <h1 className="h-display text-4xl md:text-6xl mt-8">{p.title}</h1>
        <p className="mt-6 text-sm text-mute">{p.author} · <time dateTime={p.date}>{new Date(p.date).toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" })}</time> · {readTime(p.content)} min read</p>
        {p.image && <div className="relative mt-12 aspect-[16/9]"><Image src={p.image} alt={p.imageAlt || p.title} fill priority sizes="768px" className="object-cover" /></div>}
        <div className="prose-rc mt-12" dangerouslySetInnerHTML={{ __html: p.content }} />
        <div className="mt-20 border border-line p-10">
          <p className="font-display text-3xl font-light">Want this done for your business?</p>
          <Link href="/contact" className="btn btn-solid mt-6">Talk to {site.name} →</Link>
        </div>
      </article>
    </>
  );
}
