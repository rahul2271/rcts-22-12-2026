import MSwiper from "@/components/MSwiper";
import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import Words from "@/components/Words";
import Reveal from "@/components/Reveal";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/lib/projects";
import { breadcrumb } from "@/lib/schema";
import { abs } from "@/lib/site";

export const metadata: Metadata = {
  title: "Work: Products, CRMs and Brands We Have Built",
  description: "VAIDYA ERP, TeleAlle, Simpbliss and more: real products, healthcare CRMs and brand builds from the RC Tech Solutions team.",
  alternates: { canonical: "/work" },
};
export default function Work() {
  return (
    <>
      <JsonLd data={breadcrumb([{ name: "Home", path: "/" }, { name: "Work", path: "/work" }])} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ItemList", itemListElement: projects.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: abs(`/work/${p.slug}`), name: p.name })) }} />
      <section className="container-x py-24 md:py-32">
        <p className="eyebrow mb-6">Work</p>
        <Words as="h1" text="Things we have *actually* built." className="h-display max-w-4xl text-5xl md:text-7xl" />
        <MSwiper className="mt-20 grid gap-x-8 gap-y-20 md:grid-cols-2" label="Projects">
          {projects.map((p, i) => <Reveal key={p.slug} delay={(i % 2) * 120} className={i === 0 ? "md:col-span-2" : ""}><ProjectCard p={p} big={i === 0} /></Reveal>)}
        </MSwiper>
      </section>
    </>
  );
}
