import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import Link from "@/components/Link";
import { faqSchema, breadcrumb } from "@/lib/schema";

export const metadata: Metadata = { title: "FAQ: Websites, CRM, SEO and Working With Us", description: "Straight answers to common questions about working with RC Tech Solutions: websites, CRM and ERP, SEO, marketing, timelines, pricing and support.", alternates: { canonical: "/faq" } };
const groups: { id: string; title: string; qs: { q: string; a: string }[] }[] = [
  { id: "general", title: "Working with us", qs: [
    { q: "What does RC Tech Solutions do?", a: "We are a Mohali-based team of developers, designers, SEO experts, video editors and marketers. We build websites, custom CRMs and ERPs, and run SEO, social and paid marketing." },
    { q: "Who will I actually talk to?", a: "A named project lead and the founder, Rahul Chauhan, who leads engineering. There is no account-manager relay." },
    { q: "Do you work with clients outside Punjab and India?", a: "Yes. Most work is remote through video calls and shared project tools. If you are in the Mohali–Chandigarh area we are happy to meet in person." },
    { q: "How soon will I hear back after an enquiry?", a: "Within one working day, with a straight answer on whether we are a fit." },
    { q: "Will you tell me if my idea will not work?", a: "Yes. Saying no early is cheaper for everyone than building the wrong thing." } ] },
  { id: "websites", title: "Websites and development", qs: [
    { q: "How long does a business website take?", a: "A focused marketing website usually takes three to six weeks. Larger builds with custom features take longer. Your proposal states the timeline in writing." },
    { q: "Why do you build in Next.js instead of using WordPress or Wix?", a: "Next.js gives better speed, security and SEO control. We still use headless WordPress for blogs when your team wants an easy editor." },
    { q: "Will my website rank on Google?", a: "We build technical SEO, schema and speed into every site. Rankings also depend on content and competition, and we tell you honestly what to expect." },
    { q: "Do I own the website and code?", a: "Yes. Code, designs and content are handed over with documentation." },
    { q: "Can you redesign my site without losing my rankings?", a: "Yes. We map every existing URL, set 301 redirects and monitor after launch." } ] },
  { id: "software", title: "CRM, ERP and custom software", qs: [
    { q: "When is custom software better than Zoho or HubSpot?", a: "When your process is specific, when per-user pricing hurts your margin, or when you want to own the product. If an existing tool fits, we will say so." },
    { q: "Have you built healthcare software before?", a: "Yes. We built VAIDYA ERP, a clinic management SaaS for Ayurveda, and TeleAlle, a telecalling CRM for hospital teams." },
    { q: "How do you handle data protection?", a: "We build role-based access, audit logs and consent and data-request workflows with India’s DPDP Act 2023 in mind. Your legal team should still review your policies." },
    { q: "Can we launch in phases?", a: "Yes, and we recommend it. Start with the module that hurts most and add from there." } ] },
  { id: "marketing", title: "SEO and marketing", qs: [
    { q: "How long does SEO take?", a: "Technical fixes can show movement in weeks. Competitive terms usually take four to six months. Nobody honest promises page one in 30 days." },
    { q: "Do you guarantee rankings or leads?", a: "No. We guarantee the work, the transparency and the reporting." },
    { q: "Do I keep control of my ad accounts?", a: "Yes. Ad accounts stay in your name and you pay the platforms directly." },
    { q: "Which social platforms should I be on?", a: "Where your buyers are. B2B usually means LinkedIn first. Consumer brands lean on Instagram." } ] },
  { id: "support", title: "Pricing and support", qs: [
    { q: "How do you price projects?", a: "Fixed quotes in writing after a short call. See our pricing page for what drives cost." },
    { q: "Do you offer support after launch?", a: "Yes. Maintenance, security updates, performance monitoring and ongoing growth work are available." },
    { q: "What if I want changes during the project?", a: "We handle them through a change request that states the cost and timeline impact. You decide." } ] },
];
export default function Faq() {
  const all = groups.flatMap((g) => g.qs);
  return (
    <>
      <JsonLd data={breadcrumb([{ name: "Home", path: "/" }, { name: "FAQ", path: "/faq" }])} />
      <JsonLd data={faqSchema(all)} />
      <PageHero eyebrow="FAQ" title="Straight answers, *no* fluff." lead="The questions we hear most, answered honestly. Cannot find yours? Ask us." />
      <div className="container-x grid gap-12 pb-20 md:grid-cols-12 md:pb-28">
        <nav aria-label="FAQ topics" className="md:col-span-3 md:sticky md:top-28 md:self-start"><ul className="flex gap-2 overflow-x-auto md:flex-col md:gap-1">{groups.map((g) => <li key={g.id} className="shrink-0"><a href={`#${g.id}`} className="block rounded-lg px-3 py-2 text-sm text-bone/70 hover:bg-coal hover:text-gold">{g.title}</a></li>)}</ul></nav>
        <div className="space-y-14 md:col-span-9">{groups.map((g) => (
          <section key={g.id} id={g.id} className="scroll-mt-28"><h2 className="font-display text-3xl font-semibold">{g.title}</h2>
            <div className="mt-6 border-t border-line">{g.qs.map((x) => <details key={x.q} className="group border-b border-line py-5"><summary className="flex items-start justify-between gap-6 text-lg font-medium"><h3 className="text-lg font-medium">{x.q}</h3><span className="plus text-2xl leading-none text-gold transition-transform">+</span></summary><p className="mt-3 max-w-2xl leading-7 text-bone/70">{x.a}</p></details>)}</div></section>))}
          <div className="rounded-3xl bg-coal p-8"><p className="font-display text-2xl font-semibold">Still have a question?</p><p className="mt-2 text-bone/65">Ask us directly. You get a straight answer within one working day.</p><Link href="/start" className="btn btn-solid mt-5">Ask a question <span className="arr">→</span></Link></div>
        </div>
      </div>
    </>
  );
}
