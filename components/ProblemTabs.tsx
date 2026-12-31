"use client";
import Link from "@/components/Link";
import { useState } from "react";
import { pillars } from "@/lib/pillars";

export default function ProblemTabs() {
  const [i, setI] = useState(0);
  const p = pillars[i];
  return (
    <div className="grid items-stretch gap-3 md:gap-6 md:grid-cols-12">
      <div className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-1 [scrollbar-width:none] md:mx-0 md:block md:space-y-3 md:overflow-visible md:px-0 md:col-span-6" role="tablist" aria-label="Common business problems">
        {pillars.map((x, k) => (
          <button key={x.n} role="tab" aria-selected={i === k} onClick={() => setI(k)} className={`block w-[74%] shrink-0 snap-start rounded-2xl border px-5 py-4 md:w-full md:px-6 md:py-6 text-left transition-colors ${i === k ? "border-bone bg-bone text-ink" : "border-line bg-ink hover:border-gold"}`}>
            <span className={`font-mono text-xs ${i === k ? "text-ink/60" : "text-gold"}`}>{x.n} · {x.badge}</span>
            <span className="mt-2 block font-display text-lg font-semibold leading-snug md:text-2xl">{x.quote}</span>
          </button>
        ))}
      </div>
      <div className="md:col-span-6">
        <div className="flex h-full flex-col justify-between rounded-2xl border border-line bg-ink p-5 shadow-[0_20px_60px_-35px_rgba(0,0,0,.3)] md:p-10">
          <div>
            <span className="inline-block rounded-full bg-bone px-3 py-1 font-mono text-[11px] text-ink">{p.badge}</span>
            <h3 className="mt-6 font-display text-2xl font-semibold leading-snug md:text-3xl">{p.title}</h3>
            <p className="mt-5 font-mono text-xs text-gold">// why it happens</p><p className="mt-2 leading-7 text-bone/70">{p.problem}</p>
            <p className="mt-5 font-mono text-xs text-gold">// how we fix it</p><p className="mt-2 leading-7 text-bone/70">{p.fix}</p>
          </div>
          <div className="mt-8 border-l-2 border-gold pl-4"><p className="font-mono text-[11px] text-mute">outcome</p><p className="mt-1 font-display text-xl font-semibold">{p.outcome}</p><Link href={`/services/${p.slug}`} className="mt-4 inline-block text-sm font-medium text-gold">Explore →</Link></div>
        </div>
      </div>
    </div>
  );
}
