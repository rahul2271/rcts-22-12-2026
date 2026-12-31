"use client";
import Image from "next/image";
import Link from "@/components/Link";
import { useState } from "react";

export type IndItem = { slug: string; title: string; short: string; desc: string; a: string; b: string; links: { href: string; title: string }[] };
export default function IndustriesShowcase({ items }: { items: IndItem[] }) {
  const [i, setI] = useState(0); const it = items[i];
  return (
    <div className="grid gap-6 lg:grid-cols-12" style={{ ["--accent" as any]: it.a, ["--accent2" as any]: it.b }}>
      <div className="-mx-5 flex snap-x scroll-pl-5 gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] lg:col-span-4 lg:mx-0 lg:flex-col lg:gap-2 lg:overflow-visible lg:px-0 lg:pb-0" role="tablist" aria-label="Industries">
        {items.map((x, k) => (
          <button key={x.slug} role="tab" aria-selected={i === k} onClick={() => setI(k)} onMouseEnter={() => window.matchMedia("(hover:hover)").matches && setI(k)}
            className={`group flex shrink-0 snap-start items-center gap-3 rounded-2xl border p-2.5 pr-5 text-left transition-colors lg:w-full ${i === k ? "border-gold bg-gold/5" : "border-line bg-ink hover:border-gold/50"}`}>
            <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-coal"><Image src={`/industries/${x.slug}.jpg`} alt={x.title} fill sizes="48px" className="object-cover" /></span>
            <span className="min-w-0"><span className={`block whitespace-nowrap font-display text-base font-semibold lg:whitespace-normal ${i === k ? "text-gold" : ""}`}>{x.title}</span><span className="hidden text-xs text-mute lg:block">{x.short}</span></span>
            <span className={`ml-auto hidden text-gold transition-transform lg:block ${i === k ? "translate-x-0.5" : "opacity-0"}`}>→</span>
          </button>
        ))}
      </div>
      <div className="lg:col-span-8">
        <article key={it.slug} className="fade-swap overflow-hidden rounded-3xl border border-line bg-ink shadow-[0_30px_80px_-45px_rgb(var(--accent)/.6)]">
            <div className="relative aspect-[16/8] bg-coal">
              <Image src={`/industries/${it.slug}.jpg`} alt={`${it.title} industry`} fill sizes="(min-width:1024px) 60vw, 100vw" className="object-cover" priority={i === 0} />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1020]/70 via-transparent to-transparent" />
              <span className="absolute bottom-4 left-5 rounded-full bg-white/90 px-4 py-1.5 font-mono text-xs text-[#0B1020]">0{i + 1} / 0{items.length}</span>
            </div>
            <div className="p-5 md:p-9">
              <h3 className="font-display text-3xl font-semibold md:text-4xl">{it.title}</h3>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-bone/70 md:mt-4 md:text-base md:leading-7">{it.desc}</p>
              <p className="mt-6 font-mono text-xs text-mute">// what we do for you</p>
              <ul className="mt-3 flex flex-wrap gap-2">{it.links.map((l) => <li key={l.href}><Link href={l.href} className="inline-block rounded-full border border-line px-3 py-1.5 text-xs text-bone/75 transition-colors hover:border-gold hover:text-gold">{l.title}</Link></li>)}</ul>
              <Link href={`/industries/${it.slug}`} className="btn btn-solid mt-7">View details <span className="arr">→</span></Link>
            </div>
        </article>
      </div>
    </div>
  );
}
