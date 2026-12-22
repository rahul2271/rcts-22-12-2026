import Link from "next/link";
import Scene from "./art/Scenes";
import StackCards from "./StackCards";
import { services } from "@/lib/services";
import { subsOf } from "@/lib/subServices";
import { themeStyle } from "@/lib/serviceThemes";

export default function ServiceStack() {
  return (
    <>
      {/* Phones: swipeable carousel */}
      <div className="-mx-5 md:hidden">
        <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none]">
          {services.map((s, i) => (
            <article key={s.slug} style={themeStyle(s.slug)} className="w-[84vw] shrink-0 snap-center rounded-3xl border border-line bg-ink p-5 shadow-[0_20px_50px_-30px_rgb(var(--accent)/.5)]">
              <Scene kind={s.slug} />
              <p className="mt-4 font-mono text-xs text-gold">0{i + 1} / 0{services.length}</p>
              <h3 className="mt-1 font-display text-2xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-6 text-bone/70">{s.short}</p>
              <ul className="mt-3 flex flex-wrap gap-1.5">{subsOf(s.slug).slice(0, 4).map((x) => <li key={x.slug}><Link href={`/services/${s.slug}/${x.slug}`} className="inline-block rounded-full border border-line px-2.5 py-1 text-[11px] text-bone/70">{x.title}</Link></li>)}</ul>
              <Link href={`/services/${s.slug}`} className="btn btn-solid mt-5 w-full justify-center">Explore {s.title} →</Link>
            </article>
          ))}
        </div>
        <p className="px-5 font-mono text-xs text-mute">Swipe to see all {services.length} services →</p>
      </div>
      {/* Desktop: stacking pages */}
      <div className="hidden md:block">
        <StackCards top={88} step={14}>
          {services.map((s, i) => (
            <article key={s.slug} style={themeStyle(s.slug)}>
              <div className="grid items-center gap-8 overflow-hidden rounded-3xl border border-line bg-ink p-10 shadow-[0_30px_80px_-40px_rgb(var(--accent)/.5)] md:grid-cols-12">
                <div className="md:col-span-6">
                  <div className="flex items-center gap-3"><span className="font-mono text-sm text-gold">0{i + 1} / 0{services.length}</span><i className="h-px flex-1 bg-gold/30" /></div>
                  <h3 className="mt-5 font-display text-5xl font-semibold leading-tight">{s.title}</h3>
                  <p className="mt-3 max-w-md leading-7 text-bone/70">{s.short}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">{subsOf(s.slug).map((x) => <li key={x.slug}><Link href={`/services/${s.slug}/${x.slug}`} className="inline-block rounded-full border border-line px-3 py-1.5 text-xs text-bone/70 transition-colors hover:border-gold hover:text-gold">{x.title}</Link></li>)}</ul>
                  <Link href={`/services/${s.slug}`} className="btn btn-solid mt-7">Explore {s.title} <span className="arr">→</span></Link>
                </div>
                <div className="md:col-span-6"><Scene kind={s.slug} /></div>
              </div>
            </article>
          ))}
        </StackCards>
      </div>
    </>
  );
}
