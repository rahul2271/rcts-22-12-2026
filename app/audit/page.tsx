import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import Words from "@/components/Words";
import Reveal from "@/components/Reveal";
import AuditTool from "@/components/AuditTool";
import { breadcrumb } from "@/lib/schema";
import { abs } from "@/lib/site";

export const metadata: Metadata = {
  title: "Free Website & SEO Check: See How Your Site Scores",
  description: "Free 60-second website check from RC Tech Solutions: HTTPS, speed, title, meta, schema, mobile, social tags and more. See what is holding your site back.",
  alternates: { canonical: "/audit" },
};
const looks = ["HTTPS and indexing", "Title, meta description and H1", "Schema / structured data", "Mobile and social tags", "Image alt text and content depth", "Server response time"];
export default function Audit() {
  return (
    <>
      <JsonLd data={breadcrumb([{ name: "Home", path: "/" }, { name: "Free audit", path: "/audit" }])} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebApplication", name: "RC Tech Solutions Website Check", url: abs("/audit"), applicationCategory: "BusinessApplication", offers: { "@type": "Offer", price: "0", priceCurrency: "INR" }, provider: { "@id": abs("/#org") } }} />
      <section className="container-x py-24 md:py-32">
        <p className="eyebrow mb-6">Free tool</p>
        <Words as="h1" text="How does your website *really* score?" className="h-display max-w-4xl text-[clamp(2.4rem,5.6vw,5.4rem)]" />
        <Reveal delay={500}><p className="mt-8 max-w-xl text-lg leading-8 text-bone/70">Paste your address. In a few seconds you get a straight read on the basics Google and your customers notice first.</p></Reveal>
        <div className="mt-14 max-w-4xl"><AuditTool /></div>
        <div className="mt-24 border-t border-line pt-10"><p className="eyebrow mb-5">What we check</p><ul className="grid gap-3 text-bone/75 sm:grid-cols-2 md:grid-cols-3">{looks.map((l) => <li key={l} className="flex gap-3"><span className="text-gold">✓</span>{l}</li>)}</ul>
          <p className="mt-8 max-w-2xl text-sm leading-6 text-mute">This is a quick on-page check of your public homepage. It does not measure Core Web Vitals or replace a full technical audit. We never store your site content.</p></div>
      </section>
    </>
  );
}
