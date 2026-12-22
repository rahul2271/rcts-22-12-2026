import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import Words from "@/components/Words";
import Link from "next/link";
import Image from "next/image";
import { breadcrumb } from "@/lib/schema";
import { abs, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About: The Team Behind RC Tech Solutions",
  description: "Founded by full-stack developer Rahul Chauhan, RC Tech Solutions is a Mohali team of developers, designers, SEO experts and marketers.",
  alternates: { canonical: "/about" },
};
const team = [
  ["Developers", "Next.js, Node, WordPress and custom systems. Clean code that scales."],
  ["UI/UX Designers", "Premium interfaces that guide people to act."],
  ["SEO Experts", "Technical and content SEO tied to revenue."],
  ["Video Editors", "Short-form and brand video that holds attention."],
  ["Social Media Managers", "Strategy and content that build authority."],
  ["Marketers", "Campaigns tracked to leads and sales."],
];
export default function About() {
  return (
    <>
      <JsonLd data={breadcrumb([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Person", "@id": abs("/about#rahul"), name: site.founder.name,
        jobTitle: site.founder.title, worksFor: { "@id": abs("/#org") }, url: abs("/about"),
        sameAs: [site.social.linkedin], knowsAbout: ["Full-stack development", "Next.js", "CRM and ERP development", "SEO"],
        address: { "@type": "PostalAddress", addressLocality: "Mohali", addressRegion: "Punjab", addressCountry: "IN" },
      }} />
      <section className="container-x py-24 md:py-36">
        <p className="eyebrow mb-6">About</p>
        <Words as="h1" text="A developer started this. *It shows.*" className="h-display text-5xl md:text-7xl max-w-5xl" />
        <div className="mt-14 grid gap-10 md:grid-cols-12">
          <div className="md:col-span-7 space-y-6 text-lg leading-8 text-bone/70">
            <p>RC Tech Solutions was founded by {site.founder.name}, a full-stack developer with 5+ years of experience building high-conversion websites, CRMs and ERPs.</p>
            <p>He saw the same problem again and again: agencies that sell big promises and ship average work. So he built a team that does it differently. Everyone, from developers to SEO experts to video editors, works under one roof and one standard.</p>
            <p>We are not the biggest agency. We are the one that tells you the truth and delivers what we say.</p>
          </div>
          <aside className="md:col-span-5 border border-line p-8 self-start">
            <div className="relative mb-6 aspect-[4/5] overflow-hidden"><Image src="/team/rahul.jpg" alt={site.founder.name} fill sizes="480px" className="object-cover" /></div>
            <p className="font-display text-3xl ">{site.founder.name}</p>
            <p className="eyebrow mt-2">{site.founder.title}</p>
            <a href={site.social.linkedin} target="_blank" rel="noopener noreferrer" className="mt-6 inline-block text-sm text-gold border-b border-gold">LinkedIn →</a>
          </aside>
        </div>
      </section>
      <section className="border-t border-line bg-coal">
        <div className="container-x py-24">
          <h2 className="h-display text-4xl md:text-6xl mb-14">The team.</h2>
          <div className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
            {team.map(([t, d]) => <div key={t} className="bg-coal p-8"><h3 className="font-display text-2xl  text-gold">{t}</h3><p className="mt-3 text-bone/60 leading-7">{d}</p></div>)}
          </div>
          <div className="mt-14 flex flex-wrap gap-4"><Link href="/team" className="btn">Meet the team →</Link><Link href="/contact" className="btn btn-solid">Work with us →</Link></div>
        </div>
      </section>
    </>
  );
}
