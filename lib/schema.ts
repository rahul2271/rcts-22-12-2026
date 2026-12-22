import { site, abs } from "./site";
import type { FAQ } from "./services";

export const faqSchema = (faqs: FAQ[]) => ({
  "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});
export const breadcrumb = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org", "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: abs(it.path) })),
});
export const orgGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService"], "@id": abs("/#org"), name: site.name, url: site.url,
      logo: abs("/icon.svg"), image: abs("/opengraph-image"), description: site.description, email: site.email,
      areaServed: ["IN", "Worldwide"], founder: { "@id": abs("/about#rahul") },
      address: { "@type": "PostalAddress", addressLocality: site.address.locality, addressRegion: site.address.region, addressCountry: site.address.country },
      sameAs: Object.values(site.social),
      knowsAbout: ["Web development", "Next.js", "CRM development", "ERP development", "SEO", "UI/UX design", "Digital marketing"],
    },
    { "@type": "WebSite", "@id": abs("/#website"), url: site.url, name: site.name, publisher: { "@id": abs("/#org") }, inLanguage: "en-IN" },
  ],
};
