import Link from "@/components/Link";
import Scene from "./art/LazyScene";
import StackCards from "./StackCards";
import { pillars } from "@/lib/pillars";
import { themeStyle } from "@/lib/serviceThemes";

export default function PillarStack() {
  return (
    <StackCards label="Four pillars">
      {pillars.map((p, i) => (
        <article key={p.n} style={themeStyle(p.slug)} className="h-full">
          <div className="grid h-full content-start items-center gap-5 md:gap-8 rounded-3xl border border-line bg-ink p-5 sm:p-8 shadow-[0_30px_80px_-40px_rgb(var(--accent)/.45)] md:grid-cols-12 md:p-12 max-md:p-5">
            <div className={`md:col-span-6 ${i % 2 ? "md:order-2" : ""}`}>
              <div className="flex items-center gap-4"><span className="font-display text-4xl font-semibold text-gold/85 md:text-7xl">{p.n}</span><span className="rounded-full bg-gold px-4 py-1.5 font-mono text-xs text-white">{p.badge}</span></div>
              <h3 className="mt-4 font-display text-2xl font-semibold leading-tight md:text-4xl">{p.title}</h3>
              <p className="mt-4 text-sm text-bone/70"><span className="font-mono text-xs text-gold">// the problem </span>{p.problem}</p>
              <p className="mt-6 font-mono text-xs text-mute">// what we do</p>
              <ul className="mt-3 space-y-2">{p.what.map((w) => <li key={w} className="flex gap-3 leading-7 text-bone/80"><span className="text-gold">✓</span>{w}</li>)}</ul>
              <div className="mt-6 border-l-2 border-gold pl-4"><p className="font-mono text-[11px] text-mute">outcome</p><p className="mt-1 font-display text-xl font-semibold">{p.outcome}</p></div>
              <Link href={`/services/${p.slug}`} className="btn btn-solid mt-7">Explore {p.badge.toLowerCase()} <span className="arr">→</span></Link>
            </div>
            <div className={`md:col-span-6 ${i % 2 ? "md:order-1" : ""} max-md:hidden`}><Scene kind={p.slug} /></div>
          </div>
        </article>
      ))}
    </StackCards>
  );
}
