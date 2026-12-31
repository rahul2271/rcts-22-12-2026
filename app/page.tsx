import Marquee from "@/components/Marquee";
import MSwiper from "@/components/MSwiper";
import type { Metadata } from "next";
import Link from "@/components/Link";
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
import Scene from "@/components/art/LazyScene";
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
  title: { absolute: "Web Designing & Development Company in Mohali | RC Tech" },
  description: "Web designing and development company in Mohali for Chandigarh, India and overseas. Websites, CRMs, ERPs and SEO. Free strategy call.",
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
            <Reveal><p className="glass mb-5 md:mb-8 inline-flex items-center gap-3 rounded-full px-4 py-2 font-mono text-xs"><span className="h-2 w-2 rounded-full bg-emerald-500" />Next.js · NestJS · Shopify · WordPress</p></Reveal>
            <h1 className="h-display text-[clamp(2.4rem,5.6vw,5.4rem)]"><RotatingWord /> that bring you business. Built in Mohali.</h1>
            <Reveal delay={600}>
              <p className="mt-5 max-w-xl text-base leading-7 md:mt-8 md:text-lg md:leading-8 text-bone/70">Website design, development and SEO for businesses in Mohali, Chandigarh, across India, the USA, Canada and the UK. One team, one written quote, and straight advice before you spend.</p>
              <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-[13px] sm:mt-8 sm:grid sm:grid-cols-3 sm:gap-3 sm:text-sm">
                {["Fixed quote in writing", "Reply in 1 working day", "Founder-led team"].map((t) => <li key={t} className="flex gap-2"><span className="text-gold">✓</span>{t}</li>)}
              </ul>
              <div className="mt-7 flex flex-wrap gap-3 md:mt-10 md:gap-4"><Magnetic><Link href="/work" className="btn">See our work <span className="arr">→</span></Link></Magnetic><Magnetic><Link href="/book" className="btn btn-book">Book a free call <span className="arr">→</span></Link></Magnetic></div>
            </Reveal>
          </div>
          <Reveal delay={400} className="lg:col-span-5">
            <div className="rounded-3xl border border-line bg-ink p-4 shadow-[0_30px_80px_-40px_rgba(0,0,0,.35)] sm:p-7 md:p-9">
              <p className="font-display text-2xl md:text-3xl">Get your free strategy call</p>
              <p className="mb-3 mt-1 text-sm leading-5 text-bone/60 md:mb-5">Tell us what you are building. Straight answer within one working day.</p>
              <LeadForm compact serviceOptions={leadServices} />
            </div>
          </Reveal>
        </div>
        <div className="container-x pb-16 md:pb-24">
  <p className="eyebrow mb-6">How we build</p>
  <div className="grid gap-6 md:hidden">
    <HeroCode />
    <Terminal />
  </div>
  <div className="hidden md:block">
    <MSwiper className="grid gap-8 lg:grid-cols-12 lg:gap-6" label="How we build" w="92%">
      <div className="lg:col-span-7"><HeroCode /></div>
      <div className="lg:col-span-5"><Terminal /></div>
    </MSwiper>
  </div>
</div>
        <div className="container-x pb-16 md:pb-24">
          <p className="eyebrow mb-6">What our team does all day</p>
          <MSwiper className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4" label="What our team does" w="72%">
            {[["web-development", "Developers ship fast sites"], ["ui-ux-design", "Designers shape the UX"], ["seo", "SEO experts win search"], ["digital-marketing", "Marketers chase leads"]].map(([k, t]) => (
              <div key={k} style={themeStyle(k)}><Scene kind={k} /><p className="mt-3 font-display text-lg font-semibold">{t}</p></div>
            ))}
          </MSwiper>
        </div>
      </section>

      <div className="overflow-hidden border-t border-line bg-ink py-3 md:hidden">
        <Marquee speed={28}>{services.map((s) => <Link key={s.slug} href={`/services/${s.slug}`} className="whitespace-nowrap rounded-full border border-line px-4 py-2 font-mono text-xs">{s.title}</Link>)}</Marquee>
      </div>
      <TechLogos />
      <TrustBar />

      <section className="border-b border-line">
        <div className="container-x"><div className="grid grid-cols-2 gap-px bg-line md:grid-cols-4">
          {[[services.length, "", "Services"], [subServices.length, "", "Specialisations"], [departments.length, "", "Departments, one lead"], [5, "+", "Years building for the web"]].map(([n, suf, l], i) => (
            <Reveal key={String(l)} delay={i * 80} className="bg-ink px-4 py-6 md:px-6 md:py-12"><p className="text-gradient font-display text-4xl font-semibold md:text-7xl"><CountUp to={n as number} suffix={suf as string} /></p><p className="mt-3 font-mono text-xs text-mute">{l as string}</p></Reveal>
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

      <section className="relative overflow-hidden border-y border-white/10 bg-[#050816] py-12 text-white md:py-16">
  <div className="container-x">
    {/* Warm, human lead-in */}
    <div className="mb-8 flex flex-col items-start justify-between gap-3 sm:mb-10 md:flex-row md:items-end">
      <div>
        <p className="mb-2 inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-white/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-indigo-200">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          How we actually work
        </p>
        <h2 className="font-display text-2xl font-semibold tracking-tight text-white md:text-3xl">
          Built by people who pick up the phone.
        </h2>
      </div>
      <p className="max-w-sm text-xs leading-relaxed text-slate-300 md:text-right md:text-[13px]">
        No bloated retainers or mystery deliverables — just clear engineering,
        honest numbers, and a team invested in your outcome.
      </p>
    </div>

    {/* 5 Interactive Trust Cards with explicit dark text on white surfaces */}
    <MSwiper className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4" label="How we actually work" w="74%" dark>
      {[
        {
          title: "Custom-built",
          desc: "Engineered from scratch in Next.js & Shopify — never recycled templates.",
          tag: "01",
          color: "bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white",
          borderHover: "hover:border-indigo-300",
          icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
              <polyline points="16 18 22 12 16 6" />
              <polyline points="8 6 2 12 8 18" />
            </svg>
          ),
        },
        {
          title: "Fixed in writing",
          desc: "Clear scope, realistic timeline, and exact quote before we write code.",
          tag: "02",
          color: "bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white",
          borderHover: "hover:border-emerald-300",
          icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
              <path d="M9 11l3 3L22 4" />
              <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
            </svg>
          ),
        },
        {
          title: "100% yours",
          desc: "Full code, domain, and ad account ownership from day one.",
          tag: "03",
          color: "bg-violet-50 text-violet-600 group-hover:bg-violet-600 group-hover:text-white",
          borderHover: "hover:border-violet-300",
          icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 9.9-1" />
            </svg>
          ),
        },
        {
          title: "Direct team",
          desc: "Talk straight with builders & strategists — zero account managers.",
          tag: "04",
          color: "bg-amber-50 text-amber-600 group-hover:bg-amber-500 group-hover:text-white",
          borderHover: "hover:border-amber-300",
          icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
          ),
        },
        {
          title: "Real outcomes",
          desc: "Measured in enquiries and revenue, never fake ranking promises.",
          tag: "05",
          color: "bg-rose-50 text-rose-600 group-hover:bg-rose-600 group-hover:text-white",
          borderHover: "hover:border-rose-300",
          icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
              <path d="M3 3v18h18" />
              <path d="m19 9-5 5-4-4-3 3" />
            </svg>
          ),
        },
      ].map((item, i) => (
        <div
          key={item.title}
          className={`group relative flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 text-slate-900 shadow-[0_2px_12px_-6px_rgba(15,23,42,0.18)] transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_18px_36px_-16px_rgba(0,0,0,0.45)] ${
            item.borderHover
          } ${i === 4 ? "sm:col-span-2 lg:col-span-1" : ""}`}
        >
          <div className="mb-4 flex items-center justify-between">
            <span
              className={`flex h-10 w-10 items-center justify-center rounded-xl transition-all duration-300 group-hover:scale-105 ${item.color}`}
            >
              {item.icon}
            </span>
            <span className="font-mono text-[10px] font-medium text-slate-400 transition-colors group-hover:text-slate-700">
              {item.tag}
            </span>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold tracking-tight text-slate-900">
              {item.title}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600 md:text-[13px]">
              {item.desc}
            </p>
          </div>
        </div>
      ))}
    </MSwiper>

    {/* Subtle human connection footer strip */}
    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-5 text-xs text-slate-300">
      <div className="flex items-center gap-2.5">
        <div className="flex -space-x-2">
          {[
            { src: "/team/himanshu.jpg", alt: "Himanshu Shukla" },
            { src: "/team/sukhpreet.jpg", alt: "Sukhpreet Singh" },
            { src: "/team/navdeep.jpg", alt: "Navdeep Singh" },
          ].map((member) => (
            <Image
              key={member.alt}
              src={member.src}
              alt={member.alt}
              width={28}
              height={28}
              className="h-7 w-7 rounded-full border-2 border-[#050816] object-cover object-top"
            />
          ))}
        </div>
        <span>
          <strong className="font-medium text-white">Real team in Mohali</strong>{" "}
          · replies typically within 1 working day.
        </span>
      </div>

      <a
        href="/start"
        className="inline-flex items-center gap-1.5 font-medium text-indigo-300 transition hover:gap-2.5 hover:text-white"
      >
        Start a straight conversation
        <span aria-hidden="true">→</span>
      </a>
    </div>
  </div>
</section>

      <section className="border-t border-line">
        <div className="container-x py-28 md:py-40">
          <div className="mb-16 flex items-end justify-between">
            <div><p className="eyebrow mb-4">Selected work</p><Words as="h2" text="Built, shipped, *in use.*" className="h-display text-4xl md:text-6xl" /></div>
            <Link href="/work" className="shrink-0 text-xs uppercase tracking-[0.2em] text-gold">All work →</Link>
          </div>
          <MSwiper className="grid gap-x-8 gap-y-20 md:grid-cols-2" label="Selected work">
            {projects.map((p, i) => <Reveal key={p.slug} delay={(i % 2) * 120} className={i === 0 ? "md:col-span-2" : ""}><Tilt max={3}><ProjectCard p={p} big={i === 0} /></Tilt></Reveal>)}
          </MSwiper>
        </div>
      </section>

      <section className="border-t border-line bg-coal">
        <div className="container-x py-28 md:py-40">
          <div className="mb-16 max-w-3xl"><p className="eyebrow mb-4">All services</p><Words as="h2" text="Website design, development and marketing. *One* team." className="h-display text-4xl md:text-6xl" /></div>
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
        <MSwiper className="grid grid-cols-2 gap-4 md:grid-cols-12 md:gap-6" label="Inside the studio" w="78%">
          <div className="col-span-2 md:col-span-5"><ImageReveal src="/images/studio-1.jpg" alt="Planning a project" className="aspect-[4/5] rounded-2xl overflow-hidden" sizes="600px" caption="Plan" /></div>
          <div className="col-span-1 md:col-span-4 md:mt-24"><ImageReveal src="/images/studio-2.jpg" alt="Designing and building" className="aspect-[4/5] rounded-2xl overflow-hidden" sizes="500px" caption="Build" /></div>
          <div className="col-span-1 md:col-span-3"><ImageReveal src="/images/studio-3.jpg" alt="Reviewing work together" className="aspect-[3/4] rounded-2xl overflow-hidden" sizes="400px" caption="Review" /></div>
        </MSwiper>
      </section>

      <section className="border-y border-line bg-coal">
        <div className="container-x py-24 md:py-32">
          <div className="mb-14 flex items-end justify-between"><div><p className="eyebrow mb-4">The team</p><Words as="h2" text="One founder. *Five* departments." className="h-display text-4xl md:text-6xl" /></div><Link href="/team" className="hidden text-xs uppercase tracking-[0.2em] text-gold md:block">Meet everyone →</Link></div>
          <MSwiper className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5" label="Departments" w="62%">
            {departments.map((d, i) => (
              <Reveal key={d.slug} delay={i * 80}>
                <Link href={`/team#${d.slug}`} className="group block">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-ink"><Image src={`/team/${d.head.id}.jpg`} alt={d.head.role} fill sizes="(min-width:1024px) 20vw, 50vw" className="object-cover transition-transform duration-[1200ms] group-hover:scale-105" /></div>
                  <p className="mt-4 font-display text-xl group-hover:text-gold">{d.title}</p><p className="text-xs text-mute">{d.head.role}</p>
                </Link>
              </Reveal>
            ))}
          </MSwiper>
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
          <MSwiper className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" label="Built properly" w="78%">
            {trust.map((t, i) => <Reveal key={t.t} delay={i * 80}><div className="h-full rounded-2xl border border-line bg-ink p-7"><span className="text-gold">0{i + 1}</span><h3 className="mt-5 font-display text-2xl">{t.t}</h3><p className="mt-3 text-sm leading-6 text-bone/65">{t.d}</p></div></Reveal>)}
          </MSwiper>
        </div>
      </section>

      <FitFilter />

      <Faq faqs={homeFaqs} />

      <section className="px-4 pb-6 md:px-6">
        <div className="on-dark mx-auto max-w-[1280px] overflow-hidden rounded-3xl bg-bone text-ink">
          <div className="grid grid-cols-1 gap-8 p-5 md:grid-cols-12 md:gap-12 md:p-16">
            <div className="md:col-span-6">
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#A5B4FC]">Start with a conversation</p>
              <Words as="h2" text="Every week you wait, a competitor *ships.*" className="h-display mt-5 text-4xl text-ink md:text-6xl" />
              <p className="mt-6 max-w-md leading-7 text-ink/70">Tell us what you want to build. No pitch deck, no pressure, no sales script.</p>
              <ol className="mt-6 space-y-3 md:mt-10 md:space-y-6">{callSteps.map(([a, b], i) => <li key={a} className="flex gap-5 border-t border-ink/15 pt-5"><span className="font-display text-2xl text-[#A5B4FC]">0{i + 1}</span><span><span className="block font-display text-xl">{a}</span><span className="text-sm text-ink/65">{b}</span></span></li>)}</ol>
            </div>
            <div className="rounded-2xl bg-ink p-4 text-bone md:col-span-6 md:p-10"><LeadForm compact serviceOptions={leadServices} /></div>
          </div>
        </div>
      </section>
    </>
  );
}
