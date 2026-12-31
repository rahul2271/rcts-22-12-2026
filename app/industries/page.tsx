import MSwiper from "@/components/MSwiper";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "@/components/Link";
import JsonLd from "@/components/JsonLd";
import Words from "@/components/Words";
import Reveal from "@/components/Reveal";
import { industries } from "@/lib/industries";
import { breadcrumb } from "@/lib/schema";
import { abs } from "@/lib/site";

export const metadata: Metadata = {
  title: "Industries We Serve: Healthcare, D2C, SaaS",
  description: "Websites, CRMs, SEO and marketing built for your industry: healthcare, wellness, e-commerce, real estate, education, SaaS, professional services and trades.",
  alternates: { canonical: "/industries" },
};
export default function Industries() {
  return (
    <>
      <JsonLd data={breadcrumb([{ name: "Home", path: "/" }, { name: "Industries", path: "/industries" }])} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ItemList", itemListElement: industries.map((x, i) => ({ "@type": "ListItem", position: i + 1, url: abs(`/industries/${x.slug}`), name: x.title })) }} />
      <section className="container-x py-20 md:py-32">
        <p className="eyebrow mb-6">Industries we serve</p>
        <Words as="h1" text="Built for *your* market." className="h-display max-w-4xl text-[clamp(2.4rem,6vw,5.4rem)]" />
        <p className="mt-6 max-w-xl text-lg leading-8 text-bone/70">Every industry has its own buyers, workflows and traps. Find yours.</p>
        <MSwiper className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" label="Industries" w="82%">
          {industries.map((x, i) => (
            <Reveal key={x.slug} delay={(i % 3) * 80}>
              <Link href={`/industries/${x.slug}`} style={{ ["--accent" as any]: x.theme.a, ["--accent2" as any]: x.theme.b }} className="group block overflow-hidden rounded-3xl border border-line bg-ink transition-shadow hover:shadow-[0_30px_70px_-40px_rgb(var(--accent)/.7)]">
                <div className="relative aspect-[16/10] bg-coal"><Image src={`/industries/${x.slug}.jpg`} alt={`${x.title} industry`} fill sizes="(min-width:1024px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" /></div>
                <div className="p-6"><h2 className="font-display text-2xl font-semibold group-hover:text-gold">{x.title}</h2><p className="mt-2 text-sm leading-6 text-bone/65">{x.short}</p><span className="mt-4 inline-block font-mono text-xs text-gold">View details →</span></div>
              </Link>
            </Reveal>
          ))}
        </MSwiper>
      </section>
    </>
  );
}
