"use client";
import MSwiper from "@/components/MSwiper";
import Link from "@/components/Link";
import { useEffect, useState } from "react";
import { readLead, type LeadMemo } from "@/lib/leadClient";
import { services } from "@/lib/services";
import { site, phoneDisplay } from "@/lib/site";

const common = ["Your current website address (if you have one)", "2 or 3 websites or brands you like, and why", "A rough budget range and your ideal deadline"];
const ready: Record<string, string[]> = {
  "web-development": ["Your logo and brand colours (if any)", "The pages you think you need", "Any content, photos or testimonials you already have"],
  "crm-erp-development": ["How your team handles leads or orders today", "The tools or spreadsheets you use now", "How many people will use the system"],
  "ui-ux-design": ["Screenshots of the current design", "Who your users are", "Brand guidelines, if you have them"],
  seo: ["Access to Google Search Console and Analytics (if set up)", "Your top 3 competitors", "The services or products that make you the most money"],
  "social-media-marketing": ["Links to your current social profiles", "Accounts you admire", "Photos, videos or stories we can use"],
  "video-production": ["Examples of videos you like", "Existing footage or raw files", "Where the videos will be posted"],
  "digital-marketing": ["Current ad account access (view only is fine)", "Your best-selling offer and its margin", "Past campaign results, good or bad"],
};
const guess = (m: LeadMemo | null) => services.find((s) => s.slug === (m?.slug || "").split("/")[0]);

export default function ThankYou() {
  const [m, setM] = useState<LeadMemo | null>(null); const [loaded, setLoaded] = useState(false);
  useEffect(() => { setM(readLead()); setLoaded(true); (window as any).dataLayer?.push({ event: "thank_you_view" }); }, []);
  if (!loaded) return <div className="min-h-[60vh]" />;
  const first = m?.name?.split(" ")[0] || "";
  const svc = guess(m);
  const how = m?.pref === "WhatsApp" ? `message you on WhatsApp${m.phone ? ` at ${m.phone}` : ""}` : m?.pref === "Phone call" ? `call you${m.phone ? ` on ${m.phone}` : ""}` : m?.pref === "Email" ? `email you${m.email ? ` at ${m.email}` : ""}` : m?.phone ? `call or message you on ${m.phone}` : m?.email ? `email you at ${m.email}` : "get in touch with you";
  const wa = site.whatsapp ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`Hi, I just sent a request on your website${first ? ` (${first})` : ""}.`)}` : "";
  const list = [...(svc ? ready[svc.slug] || [] : []), ...common];
  return (
    <>
      <section className="relative overflow-hidden"><div className="bg-grid pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px]" />
        <div className="container-x py-16 text-center md:py-24">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-gold text-3xl text-gold">✓</span>
          <h1 className="h-display mx-auto mt-6 max-w-3xl text-[clamp(2.2rem,5vw,4.4rem)]">{first ? `Thanks, ${first}.` : "Thanks."} <span className="text-gradient">We have got your request.</span></h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-bone/75">{m ? <>Our team will <b className="text-bone">{how}</b> within <b className="text-bone">one working day</b>{svc ? <> to talk about your {svc.title} project</> : null}.</> : <>If you just sent a form, we have it. Expect to hear from us within <b className="text-bone">one working day</b>.</>}</p>
          {(phoneDisplay || m?.pref === "Phone call") && <p className="mx-auto mt-4 max-w-xl rounded-2xl border border-line bg-coal px-5 py-4 text-sm leading-6"><b>Expect a call{phoneDisplay ? <> from {phoneDisplay}</> : null}.</b> Please pick up, or save the number so you do not miss us.</p>}
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {site.phone && <a href={`tel:${site.phone}`} className="btn btn-solid" onClick={() => (window as any).dataLayer?.push({ event: "call_click", where: "thank_you" })}>Call us now{phoneDisplay ? `: ${phoneDisplay}` : ""}</a>}
            {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className="btn" onClick={() => (window as any).dataLayer?.push({ event: "whatsapp_click", where: "thank_you" })}>Message on WhatsApp</a>}
            {site.booking && <a href={site.booking} target="_blank" rel="noopener noreferrer" className="btn">Pick a time instead ↗</a>}
            {!site.phone && !wa && !site.booking && <a href={`mailto:${site.email}`} className="btn btn-solid">Email {site.email}</a>}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-coal"><div className="container-x py-16 md:py-20">
        <p className="eyebrow mb-4">What happens next</p><h2 className="h-display mb-10 max-w-3xl text-3xl md:text-5xl">Three steps. <span className="text-gradient">No chasing.</span></h2>
        <MSwiper className="grid gap-4 md:grid-cols-3" label="What happens next" w="82%">{[["Today", "We review your request", "Someone on the team reads every detail you sent. If we are not the right fit, we tell you straight away."], ["Within 1 working day", "We reach out", "A short call or message to understand your goal, your timeline and your budget range."], ["After the call", "Fixed quote in writing", "You get scope, timeline and price in writing, so there are no surprises later."]].map(([when, t, d], i) => (
          <li key={t} className="rounded-3xl border border-line bg-ink p-7"><span className="font-mono text-xs text-gold">0{i + 1} · {when}</span><h3 className="mt-3 font-display text-2xl font-semibold">{t}</h3><p className="mt-3 leading-7 text-bone/70">{d}</p></li>))}</MSwiper>
      </div></section>

      <section className="container-x grid gap-10 py-16 md:grid-cols-12 md:py-24">
        <div className="md:col-span-6"><p className="eyebrow mb-4">Make the call faster</p><h2 className="h-display text-3xl md:text-4xl">Have these ready.</h2><p className="mt-4 leading-7 text-bone/65">Nothing is compulsory. But the more we know on the first call, the sooner you get a useful quote.</p>
          <ul className="mt-6 space-y-3">{list.map((l) => <li key={l} className="flex gap-3 rounded-xl border border-line p-4 leading-7"><span className="text-gold">☐</span>{l}</li>)}</ul></div>
        <div className="md:col-span-6"><p className="eyebrow mb-4">While you wait</p><h2 className="h-display text-3xl md:text-4xl">Useful in the meantime.</h2>
          <ul className="mt-6 space-y-3">
            {svc && <li><Link href={`/services/${svc.slug}#guide-h`} className="block rounded-2xl border border-line p-5 transition-colors hover:border-gold"><b className="font-display text-lg">Read the {svc.title} guide</b><span className="mt-1 block text-sm text-bone/65">What to know before we speak.</span></Link></li>}
            <li><Link href="/audit" className="block rounded-2xl border border-line p-5 transition-colors hover:border-gold"><b className="font-display text-lg">Run the free website check</b><span className="mt-1 block text-sm text-bone/65">See how your current site scores in 60 seconds.</span></Link></li>
            <li><Link href="/work" className="block rounded-2xl border border-line p-5 transition-colors hover:border-gold"><b className="font-display text-lg">See what we have built</b><span className="mt-1 block text-sm text-bone/65">VAIDYA ERP, TeleAlle, Simpbliss and more.</span></Link></li>
            <li><Link href="/faq" className="block rounded-2xl border border-line p-5 transition-colors hover:border-gold"><b className="font-display text-lg">Common questions</b><span className="mt-1 block text-sm text-bone/65">Pricing, timelines, support.</span></Link></li>
          </ul></div>
      </section>
      <section className="container-x pb-20 text-center text-sm text-mute">A confirmation may also be on its way to your inbox. Check spam if you do not see it. Straight talk, fixed quotes, founder-led.</section>
    </>
  );
}
