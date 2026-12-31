import MSwiper from "@/components/MSwiper";
import type { Metadata } from "next";
import Link from "@/components/Link";
import JsonLd from "@/components/JsonLd";
import Words from "@/components/Words";
import { subsOf } from "@/lib/subServices";
import Scene from "@/components/art/LazyScene";
import { themeStyle } from "@/lib/serviceThemes";
import { services } from "@/lib/services";
import { breadcrumb } from "@/lib/schema";
import { abs } from "@/lib/site";

export const metadata: Metadata = {
  title: "Digital Services: Web, CRM, SEO & Marketing",
  description: "Web development, custom CRM and ERP, UI/UX design, SEO, video, social media and digital marketing from one accountable team in Mohali, India.",
  alternates: { canonical: "/services" },
};

export default function Services() {
  return (
    <>
      <JsonLd data={breadcrumb([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }])} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ItemList", itemListElement: services.map((s, i) => ({ "@type": "ListItem", position: i + 1, url: abs(`/services/${s.slug}`), name: s.title })) }} />
      <section className="container-x py-24 md:py-32">
        <p className="eyebrow mb-6">Services</p>
        <Words as="h1" text="Everything you *need.* Nothing you don’t." className="h-display text-5xl md:text-7xl max-w-4xl" />
        <MSwiper className="mswipe-box mt-20 grid gap-px bg-line md:grid-cols-2" label="Services">
          {services.map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`} style={themeStyle(s.slug)} className="group bg-ink p-8 hover:bg-coal transition-colors">
              <Scene kind={s.slug} className="mb-6" />
              <h2 className="font-display text-3xl  group-hover:text-gold transition-colors">{s.title}</h2>
              <p className="mt-4 text-bone/60 leading-7">{s.short}</p>
              <p className="mt-6 flex flex-wrap gap-2">{subsOf(s.slug).slice(0, 4).map((x) => <span key={x.slug} className="rounded-full border border-line px-3 py-1 text-xs text-mute">{x.title}</span>)}</p><span className="mt-8 inline-block font-mono text-xs text-gold">Explore {subsOf(s.slug).length} services →</span>
            </Link>
          ))}
        </MSwiper>
      </section>
    </>
  );
}
