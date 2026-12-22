const WP = (process.env.WP_URL || "https://cms.rctechsolutions.com").replace(/\/$/, "");

export type Post = {
  id: number; slug: string; date: string; modified: string; title: string;
  excerpt: string; content: string; image?: string; imageAlt?: string; author: string; category?: string;
};
const strip = (h: string) => h.replace(/<[^>]*>/g, "").replace(/&#8217;/g, "’").replace(/&#8211;/g, "–").replace(/&amp;/g, "&").trim();

function map(p: any): Post {
  const m = p._embedded?.["wp:featuredmedia"]?.[0];
  return {
    id: p.id, slug: p.slug, date: p.date_gmt + "Z", modified: p.modified_gmt + "Z",
    title: strip(p.title?.rendered || ""), excerpt: strip(p.excerpt?.rendered || ""),
    content: p.content?.rendered || "", image: m?.source_url, imageAlt: m?.alt_text || strip(p.title?.rendered || ""),
    author: p._embedded?.author?.[0]?.name || "RC Tech Solutions",
    category: p._embedded?.["wp:term"]?.[0]?.[0]?.name,
  };
}
async function wp(path: string) {
  try {
    const r = await fetch(`${WP}/wp-json/wp/v2/${path}`, { next: { revalidate: 300, tags: ["posts"] } });
    if (!r.ok) return null;
    return r;
  } catch { return null; }
}
export async function getPosts(page = 1, perPage = 9) {
  const r = await wp(`posts?_embed&per_page=${perPage}&page=${page}`);
  if (!r) return { posts: [] as Post[], totalPages: 0 };
  return { posts: (await r.json()).map(map) as Post[], totalPages: Number(r.headers.get("X-WP-TotalPages") || 1) };
}
export async function getPost(slug: string) {
  const r = await wp(`posts?_embed&slug=${encodeURIComponent(slug)}`);
  if (!r) return null;
  const j = await r.json();
  return j[0] ? map(j[0]) : null;
}
export async function getAllSlugs() {
  const out: { slug: string; modified: string }[] = [];
  for (let page = 1; page <= 10; page++) {
    const r = await wp(`posts?per_page=100&page=${page}&_fields=slug,modified_gmt`);
    if (!r) break;
    const j = await r.json();
    out.push(...j.map((p: any) => ({ slug: p.slug, modified: p.modified_gmt + "Z" })));
    if (page >= Number(r.headers.get("X-WP-TotalPages") || 1)) break;
  }
  return out;
}
export const readTime = (html: string) => Math.max(1, Math.round(strip(html).split(/\s+/).length / 220));
