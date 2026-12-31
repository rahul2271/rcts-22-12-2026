import type { Metadata } from "next";
import Link from "@/components/Link";
import Image from "next/image";
import JsonLd from "@/components/JsonLd";
import { getPosts, readTime } from "@/lib/wp";
import { breadcrumb } from "@/lib/schema";

export const revalidate = 300;
export const metadata: Metadata = {
  title: "Insights: Web, SEO, CRM & Growth, Straight Talk",
  description: "Practical, no-fluff articles on web development, SEO, CRM/ERP and digital growth from the RC Tech Solutions team.",
  alternates: { canonical: "/blogs" },
};
type SP = { searchParams: Promise<{ page?: string }> };

export default async function Blog({ searchParams }: SP) {
  const page = Math.max(1, Number((await searchParams).page) || 1);
  const { posts, totalPages } = await getPosts(page);
  return (
    <>
      <JsonLd data={breadcrumb([{ name: "Home", path: "/" }, { name: "Insights", path: "/blog" }])} />
      <section className="container-x py-24 md:py-32">
        <p className="eyebrow mb-6">Insights</p>
        <h1 className="h-display text-5xl md:text-7xl max-w-4xl">Useful. Direct. No filler.</h1>
        {posts.length === 0 ? (
          <p className="mt-16 text-bone/60">New articles are on the way.</p>
        ) : (
          <div className="mt-20 grid gap-x-8 gap-y-16 md:grid-cols-3">
            {posts.map((p) => (
              <article key={p.id} className="group">
                <Link href={`/blogs/${p.slug}`}>
                  {p.image && <div className="relative aspect-[4/3] overflow-hidden bg-coal"><Image src={p.image} alt={p.imageAlt || p.title} fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" /></div>}
                  <p className="eyebrow mt-6">{p.category || "Insight"} · {readTime(p.content)} min</p>
                  <h2 className="mt-3 font-display text-2xl  leading-snug group-hover:text-gold transition-colors">{p.title}</h2>
                  <p className="mt-3 text-bone/60 leading-7 line-clamp-3">{p.excerpt}</p>
                </Link>
              </article>
            ))}
          </div>
        )}
        {totalPages > 1 && (
          <nav className="mt-20 flex gap-4" aria-label="Pagination">
            {page > 1 && <Link className="btn" href={`/blogs?page=${page - 1}`} rel="prev">← Newer</Link>}
            {page < totalPages && <Link className="btn" href={`/blogs?page=${page + 1}`} rel="next">Older →</Link>}
          </nav>
        )}
      </section>
    </>
  );
}
