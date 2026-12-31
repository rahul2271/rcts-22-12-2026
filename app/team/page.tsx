import MSwiper from "@/components/MSwiper";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "@/components/Link";
import JsonLd from "@/components/JsonLd";
import Words from "@/components/Words";
import Reveal from "@/components/Reveal";
import ImageReveal from "@/components/ImageReveal";
import OrgChart from "@/components/OrgChart";
import { departments, founder, type Member } from "@/lib/team";
import { breadcrumb } from "@/lib/schema";
import { abs, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Team: The People Behind RC Tech Solutions",
  description: "Meet the RC Tech Solutions team: engineering, design, SEO and content, social and marketing, and video, all led by founder Rahul Chauhan.",
  alternates: { canonical: "/team" },
};

function Person({ m, big = false }: { m: Member; big?: boolean }) {
  return (
    <div className="group">
      <div className={`relative overflow-hidden bg-coal ${big ? "aspect-[4/5]" : "aspect-[4/5]"}`}>
        <Image src={`/team/${m.id}.jpg`} alt={m.name ? `${m.name}, ${m.role}` : m.role} fill sizes="(min-width:1024px) 22vw, 50vw" className="object-cover transition-transform duration-[1200ms] group-hover:scale-105" />
      </div>
      <p className="mt-4 font-display text-xl">{m.name || m.role}</p>
      {m.name && <p className="text-sm text-mute">{m.role}</p>}
      {m.note && <p className="mt-1 text-xs text-gold">{m.note}</p>}
    </div>
  );
}

export default function Team() {
  return (
    <>
      <JsonLd data={breadcrumb([{ name: "Home", path: "/" }, { name: "Team", path: "/team" }])} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "AboutPage", name: "RC Tech Solutions team", url: abs("/team"), about: { "@id": abs("/#org") } }} />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Person", "@id": abs("/about#rahul"), name: founder.name, jobTitle: founder.role,
        worksFor: { "@id": abs("/#org") }, image: abs(`/team/${founder.id}.jpg`), sameAs: [founder.linkedin],
      }} />

      <section className="container-x pb-12 pt-24 md:pt-32">
        <p className="eyebrow mb-6">Team</p>
        <Words as="h1" text="The people behind the *work.*" className="h-display max-w-5xl text-[clamp(2.4rem,6vw,5.6rem)]" />
        <Reveal delay={500}><p className="mt-8 max-w-xl text-lg leading-8 text-bone/70">Developers, designers, SEO experts, marketers and editors. One founder, five departments, one standard.</p></Reveal>
      </section>
      <div className="container-x"><ImageReveal src="/images/teamgroup.jpg" alt="The RC Tech Solutions team" className="aspect-[21/9]" priority sizes="1280px" /></div>

      <section className="container-x grid items-center gap-12 py-28 md:grid-cols-12 md:py-40">
        <div className="md:col-span-5"><ImageReveal src={`/team/${founder.id}.jpg`} alt={`${founder.name}, ${founder.role}`} className="aspect-[4/5]" sizes="520px" /></div>
        <div className="md:col-span-6 md:col-start-7">
          <p className="eyebrow mb-4">{founder.role}</p>
          <Words as="h2" text={founder.name} className="h-display text-5xl md:text-6xl" />
          <div className="mt-8 space-y-5 text-lg leading-8 text-bone/70">{founder.bio.map((b) => <Reveal key={b}><p>{b}</p></Reveal>)}</div>
          <a href={founder.linkedin} target="_blank" rel="noopener noreferrer" className="btn mt-10">LinkedIn <span className="arr">↗</span></a>
        </div>
      </section>

      <section className="border-y border-line bg-coal">
        <div className="container-x py-24 md:py-32">
          <p className="eyebrow mb-4">How we are organised</p>
          <Words as="h2" text="One lead per *discipline.* One founder over all of it." className="h-display mb-20 max-w-4xl text-4xl md:text-5xl" />
          <OrgChart />
        </div>
      </section>

      {departments.map((d, i) => (
        <section key={d.slug} id={d.slug} className="container-x scroll-mt-24 border-b border-line py-24 md:py-32">
          <div className="grid gap-12 md:grid-cols-12">
            <div className="md:col-span-4 md:sticky md:top-28 md:self-start">
              <p className="eyebrow mb-4">0{i + 1}</p>
              <Words as="h2" text={d.title} className="h-display text-4xl md:text-5xl" />
              <p className="mt-6 max-w-sm leading-7 text-bone/65">{d.summary}</p>
            </div>
            <div className="md:col-span-8">
              <p className="mb-5 text-[10px] uppercase tracking-[0.25em] text-mute">Lead</p>
              <div className="grid gap-6 sm:grid-cols-3 max-md:max-w-[45%]"><Reveal><Person m={d.head} big /></Reveal></div>
              <p className="mb-5 mt-14 text-[10px] uppercase tracking-[0.25em] text-mute">Team</p>
              <MSwiper className="grid grid-cols-2 gap-6 sm:grid-cols-3" label="Team members" w="62%">{d.members.map((m, j) => <Reveal key={m.id} delay={j * 100}><Person m={m} /></Reveal>)}</MSwiper>
            </div>
          </div>
        </section>
      ))}

      <section className="container-x py-28 md:py-40">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-7"><p className="eyebrow mb-4">Work with us</p><Words as="h2" text="Good at what you do? *Say hello.*" className="h-display text-4xl md:text-6xl" />
            <p className="mt-8 max-w-lg text-lg leading-8 text-bone/70">We are always interested in strong developers, designers, SEO specialists and editors. Send your work, not just a CV.</p></div>
          <div className="flex flex-wrap items-end gap-4 md:col-span-5 md:justify-end">
            <a href={`mailto:${site.email}?subject=Joining%20RC%20Tech%20Solutions`} className="btn btn-solid">Email us <span className="arr">→</span></a>
            <Link href="/contact" className="btn">Start a project</Link>
          </div>
        </div>
      </section>
    </>
  );
}
