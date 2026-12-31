import type { MetadataRoute } from "next";
import { services } from "@/lib/services";
import { getAllSlugs } from "@/lib/wp";
import { projects } from "@/lib/projects";
import { industries } from "@/lib/industries";
import { subServices } from "@/lib/subServices";
import { locations } from "@/lib/locations";
import { abs } from "@/lib/site";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const posts = await getAllSlugs();
  return [
    { url: abs("/"), lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: abs("/services"), lastModified: now, priority: 0.9 },
    ...services.map((s) => ({ url: abs(`/services/${s.slug}`), lastModified: now, priority: 0.8 })),
    ...subServices.map((s) => ({ url: abs(`/services/${s.service}/${s.slug}`), lastModified: now, priority: 0.7 })),
    { url: abs("/industries"), lastModified: now, priority: 0.8 },
    ...industries.map((i) => ({ url: abs(`/industries/${i.slug}`), lastModified: now, priority: 0.7 })),
    { url: abs("/work"), lastModified: now, priority: 0.8 },
    ...projects.map((p) => ({ url: abs(`/work/${p.slug}`), lastModified: now, priority: 0.7 })),
    { url: abs("/audit"), lastModified: now, priority: 0.8 },
    { url: abs("/start"), lastModified: now, priority: 0.7 },
    { url: abs("/team"), lastModified: now, priority: 0.7 },
    ...["/process", "/pricing", "/faq", "/careers", "/resources", "/locations/mohali-chandigarh", "/privacy-policy", "/terms"].map((u) => ({ url: abs(u), lastModified: now, priority: u.startsWith("/p") && u !== "/process" && u !== "/pricing" ? 0.3 : 0.6 })),
    ...locations.map((l) => ({ url: abs(`/locations/${l.slug}`), lastModified: now, priority: 0.7 })),
    { url: abs("/estimate"), lastModified: now, priority: 0.8 },
    { url: abs("/book"), lastModified: now, priority: 0.7 },
    { url: abs("/about"), lastModified: now, priority: 0.6 },
    { url: abs("/contact"), lastModified: now, priority: 0.6 },
    { url: abs("/blogs"), lastModified: now, changeFrequency: "daily", priority: 0.7 },
    ...posts.map((p) => ({ url: abs(`/blogs/${p.slug}`), lastModified: new Date(p.modified), priority: 0.6 })),
  ];
}
