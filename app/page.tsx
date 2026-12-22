import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import Words from "@/components/Words";
import ScrollWords from "@/components/ScrollWords";
import ProblemTabs from "@/components/ProblemTabs";
import PillarStack from "@/components/PillarStack";
import IndustriesSection from "@/components/IndustriesSection";
import ServiceStack from "@/components/ServiceStack";
import { HeroCode, Terminal, HeroCanvas, CodeFloaters, ProcessStory } from "@/components/LazyHero";
import RotatingWord from "@/components/RotatingWord";
import Bento from "@/components/Bento";
import TechLogos from "@/components/TechLogos";
import ProjectCard from "@/components/ProjectCard";
import ImageReveal from "@/components/ImageReveal";
import Scene from "@/components/art/Scenes";
import { themeStyle } from "@/lib/serviceThemes";
import Magnetic from "@/components/Magnetic";
import Tilt from "@/components/Tilt";
import CountUp from "@/components/CountUp";
import { subServices } from "@/lib/subServices";
import ProcessTimeline from "@/components/ProcessTimeline";
import Compare from "@/components/Compare";
import Reviews from "@/components/Reviews";
import TrustBar from "@/components/TrustBar";
import Commitments from "@/components/Commitments";
import Engagement from "@/components/Engagement";
import FitFilter from "@/components/FitFilter";
import AuditBanner from "@/components/AuditBanner";
import LeadForm from "@/components/LeadForm";
import Faq from "@/components/Faq";
import { services, homeFaqs } from "@/lib/services";
import { projects } from "@/lib/projects";
import { departments, founder } from "@/lib/team";
import { trust } from "@/lib/pillars";
import { steps } from "@/lib/serviceExtras";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "RC Tech Solutions | Web, CRM, ERP & SEO Agency in Mohali" },
  description: "Developers, designers, SEO experts and marketers in one team. High-conversion websites, custom CRMs and ERPs from Mohali, India.",
  alternates: { canonical: "/" },
};
const leadServices = ["Website", "CRM / ERP", "SEO", "Design", "Marketing & Social", "Video"];
const callSteps = [["Within 1 working day", "We reply with a straight answer on whether we are the right fit."], ["After a short call", "You get a fixed quote and timeline in writing."], ["Once approved", "Design and development start. You see progress in sprints."]];

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="bg-grid pointer-events-none absolute inset-x-0 top-0 -z-10 h-[900px]" />
        <div className="absolute inset-x-0 top-0 -z-10 h-[900px]"><HeroCanvas /></div>
        <CodeFloaters />
        <div className="aurora pointer-events-none absolute -left-40 top-10 -z-10 h-[620px] w-[620px] rounded-full" style={{ background: "radial-gradient(circle, rgba(79,70,229,.22) 0%, transparent 68%)" }} />
        <div className="aurora-b pointer-events-none absolute -right-32 -top-10 -z-10 h-[580px] w-[580px] rounded-full" style={{ background: "radial-gradient(circle, rgba(6,182,212,.22) 0%, transparent 68%)" }} />
        <div className="container-x grid gap-10 pb-12 pt-10 sm:gap-12 md:pb-24 md:pt-24 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal><p className="glass mb-8 inline-flex items-center gap-3 rounded-full px-4 py-2 font-mono text-xs"><span className="h-2 w-2 rounded-full bg-emerald-500" />Next.js · NestJS · Shopify · WordPress</p></Reveal>
            <h1 className="h-display text-[clamp(2.4rem,5.6vw,5.4rem)]"><span className="sr-only">Websites, CRMs and ERPs that make money. Or we tell you why they won’t.</span><span aria-hidden="true"><RotatingWord /> that make money. Or we tell you why they won’t.</span></h1>
            <Reveal delay={600}>
              <p className="mt-8 max-w-xl text-lg leading-8 text-bone/70">Developers, designers, SEO experts and marketers in one team. We build high-conversion websites, CRMs and ERPs for businesses that want results, not a pretty brochure.</p>
              <ul className="mt-8 grid gap-3 text-sm sm:grid-cols-3">
                {["Fixed quote in writing", "Reply in 1 working day", "Founder-led team"].map((t) => <li key={t} className="flex gap-2"><span className="text-gold">✓</span>{t}</li>)}
              </ul>
              <div className="mt-10 flex flex-wrap gap-4"><Magnetic><Link href="/work" className="btn">See our work <span className="arr">→</span></Link></Magnetic><Magnetic>{site.booking ? <a href={site.booking} target="_blank" rel="noopener noreferrer" className="btn btn-solid">Book a call <span className="arr">↗</span></a> : <Link href="/audit" className="btn btn-solid">Free website check <span className="arr">→</span></Link>}</Magnetic></div>
            </Reveal>
          </div>
          <Reveal delay={400} className="lg:col-span-5">
            <div className="rounded-3xl border border-line bg-ink p-5 shadow-[0_30px_80px_-40px_rgba(0,0,0,.35)] sm:p-7 md:p-9">
              <p className="font-display text-3xl">Get a free strategy call</p>
              <p className="mb-7 mt-2 text-sm leading-6 text-bone/60">Tell us what you are building. Straight answer within one working day.</p>
              <LeadForm compact serviceOptions={leadServices} />
            </div>
          </Reveal>
        </div>
        <div className="container-x pb-16 md:pb-24">
          <p className="eyebrow mb-6">How we build</p>
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-6">
            <div className="lg:col-span-7"><HeroCode /></div>
            <div className="lg:col-span-5"><Terminal /></div>
          </div>
        </div>
        <div className="container-x pb-16 md:pb-24">
          <p className="eyebrow mb-6">What our team does all day</p>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[["web-development", "Developers ship fast sites"], ["ui-ux-design", "Designers shape the UX"], ["seo", "SEO experts win search"], ["digital-marketing", "Marketers chase leads"]].map(([k, t]) => (
              <div key={k} style={themeStyle(k)}><Scene kind={k} /><p className="mt-3 font-display text-lg font-semibold">{t}</p></div>
            ))}
          </div>
        </div>
      </section>

      <TechLogos />
      <TrustBar />

      <section className="border-b border-line">
        <div className="container-x"><div className="grid grid-cols-2 gap-px bg-line md:grid-cols-4">
          {[[services.length, "", "Services"], [subServices.length, "", "Specialisations"], [departments.length, "", "Departments, one lead"], [5, "+", "Years building for the web"]].map(([n, suf, l], i) => (
            <Reveal key={String(l)} delay={i * 80} className="bg-ink px-6 py-12"><p className="text-gradient font-display text-6xl font-semibold md:text-7xl"><CountUp to={n as number} suffix={suf as string} /></p><p className="mt-3 font-mono text-xs text-mute">{l as string}</p></Reveal>
          ))}
        </div></div>
      </section>

      <Bento />

      <section className="bg-coal">
        <div className="container-x py-28 md:py-40">
          <Words as="h2" text="Four problems every business has. *One* team that fixes all four." className="h-display mx-auto mb-16 max-w-4xl text-center text-3xl md:text-5xl" />
          <ProblemTabs />
        </div>
      </section>

      <section className="container-x py-28 md:py-40">
        <div className="mb-16 max-w-3xl"><p className="eyebrow mb-4">What we fix</p><Words as="h2" text="Four pillars. *Built* to work together." className="h-display text-4xl md:text-6xl" /></div>
        <PillarStack />
      </section>

      <div className="border-y border-line bg-bone py-10 text-ink"><div className="container-x flex flex-wrap items-center justify-center gap-x-8 gap-y-3 font-display text-3xl font-semibold md:text-5xl">{["No templates.", "No jargon.", "No lock-in.", "No fake reviews.", "No “page one in 30 days.”"].map((t) => <span key={t}>{t}</span>)}</div></div>

      <section className="border-t border-line">
        <div className="container-x py-28 md:py-40">
          <div className="mb-16 flex items-end justify-between">
            <div><p className="eyebrow mb-4">Selected work</p><Words as="h2" text="Built, shipped, *in use.*" className="h-display text-4xl md:text-6xl" /></div>
            <Link href="/work" className="hidden text-xs uppercase tracking-[0.2em] text-gold md:block">All work →</Link>
          </div>
          <div className="grid gap-x-8 gap-y-20 md:grid-cols-2">
            {projects.map((p, i) => <Reveal key={p.slug} delay={(i % 2) * 120} className={i === 0 ? "md:col-span-2" : ""}><Tilt max={3}><ProjectCard p={p} big={i === 0} /></Tilt></Reveal>)}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-coal">
        <div className="container-x py-28 md:py-40">
          <div className="mb-16 max-w-3xl"><p className="eyebrow mb-4">All services</p><Words as="h2" text={`${services.length} services. *One* team.`} className="h-display text-4xl md:text-6xl" /></div>
          <ServiceStack />
        </div>
      </section>

      <IndustriesSection />

      <Reviews />

      <section className="border-y border-line bg-coal">
        <div className="container-x py-28 md:py-44">
          <p className="eyebrow mb-10">The straight version</p>
          <ScrollWords className="h-display max-w-5xl text-[clamp(1.7rem,4vw,3.6rem)]" text="Most agencies sell you a dream. We sell you a result. Your website should earn its place on your balance sheet, and if it will not, we will say so before you pay us a rupee." />
        </div>
      </section>

      <section className="container-x py-28 md:py-40">
        <div className="mb-14 max-w-3xl"><p className="eyebrow mb-4">Why RC Tech</p><Words as="h2" text="Point solutions fix one problem. We fix *all* of them." className="h-display text-3xl md:text-5xl" /></div>
        <Reveal><Compare /></Reveal>
        <p className="mt-4 text-xs text-mute">General patterns across the market, not a dig at anyone.</p>
      </section>

      <Commitments />

      <section className="container-x pb-28 md:pb-40">
        <div className="mb-14 grid gap-8 md:grid-cols-12">
          <div className="md:col-span-7"><p className="eyebrow mb-4">Inside the studio</p><Words as="h2" text="Real people. Real work. *Real* deadlines." className="h-display text-4xl md:text-6xl" /></div>
          <Reveal className="md:col-span-4 md:col-start-9 md:self-end"><p className="leading-7 text-bone/65">Developers, designers, SEO experts and editors working as one team, from first call to launch and after.</p></Reveal>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-12 md:gap-6">
          <div className="col-span-2 md:col-span-5"><ImageReveal src="/images/studio-1.jpg" alt="Planning a project" className="aspect-[4/5] rounded-2xl overflow-hidden" sizes="600px" caption="Plan" /></div>
          <div className="col-span-1 md:col-span-4 md:mt-24"><ImageReveal src="/images/studio-2.jpg" alt="Designing and building" className="aspect-[4/5] rounded-2xl overflow-hidden" sizes="500px" caption="Build" /></div>
          <div className="col-span-1 md:col-span-3"><ImageReveal src="/images/studio-3.jpg" alt="Reviewing work together" className="aspect-[3/4] rounded-2xl overflow-hidden" sizes="400px" caption="Review" /></div>
        </div>
      </section>

      <section className="border-y border-line bg-coal">
        <div className="container-x py-24 md:py-32">
          <div className="mb-14 flex items-end justify-between"><div><p className="eyebrow mb-4">The team</p><Words as="h2" text="One founder. *Five* departments." className="h-display text-4xl md:text-6xl" /></div><Link href="/team" className="hidden text-xs uppercase tracking-[0.2em] text-gold md:block">Meet everyone →</Link></div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {departments.map((d, i) => (
              <Reveal key={d.slug} delay={i * 80}>
                <Link href={`/team#${d.slug}`} className="group block">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-ink"><Image src={`/team/${d.head.id}.jpg`} alt={d.head.role} fill sizes="(min-width:1024px) 20vw, 50vw" className="object-cover transition-transform duration-[1200ms] group-hover:scale-105" /></div>
                  <p className="mt-4 font-display text-xl group-hover:text-gold">{d.title}</p><p className="text-xs text-mute">{d.head.role}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-24 md:py-32">
        <p className="eyebrow mb-4">How we work</p>
        <Words as="h2" text="Four steps. *No* mystery." className="h-display mb-12 text-4xl md:text-6xl" />
        <ProcessStory />
      </section>

      <Engagement />
      <AuditBanner />

      <section className="border-t border-line bg-coal">
        <div className="container-x py-28 md:py-36">
          <div className="mb-14 max-w-3xl"><p className="eyebrow mb-4">Built properly</p><Words as="h2" text="The boring things that *protect* your business." className="h-display text-4xl md:text-5xl" /></div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {trust.map((t, i) => <Reveal key={t.t} delay={i * 80}><div className="h-full rounded-2xl border border-line bg-ink p-7"><span className="text-gold">0{i + 1}</span><h3 className="mt-5 font-display text-2xl">{t.t}</h3><p className="mt-3 text-sm leading-6 text-bone/65">{t.d}</p></div></Reveal>)}
          </div>
        </div>
      </section>

      <FitFilter />

      <Faq faqs={homeFaqs} />

      <section className="px-4 pb-6 md:px-6">
        <div className="on-dark mx-auto max-w-[1280px] overflow-hidden rounded-3xl bg-bone text-ink">
          <div className="grid gap-12 p-8 md:grid-cols-12 md:p-16">
            <div className="md:col-span-6">
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#A5B4FC]">Start with a conversation</p>
              <Words as="h2" text="Every week you wait, a competitor *ships.*" className="h-display mt-5 text-4xl text-ink md:text-6xl" />
              <p className="mt-6 max-w-md leading-7 text-ink/70">Tell us what you want to build. No pitch deck, no pressure, no sales script.</p>
              <ol className="mt-10 space-y-6">{callSteps.map(([a, b], i) => <li key={a} className="flex gap-5 border-t border-ink/15 pt-5"><span className="font-display text-2xl text-[#A5B4FC]">0{i + 1}</span><span><span className="block font-display text-xl">{a}</span><span className="text-sm text-ink/65">{b}</span></span></li>)}</ol>
            </div>
            <div className="rounded-2xl bg-ink p-7 text-bone md:col-span-6 md:p-10"><LeadForm compact serviceOptions={leadServices} /></div>
          </div>
        </div>
      </section>
    </>
  );
}
