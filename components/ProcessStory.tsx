"use client";
import MSwiper from "@/components/MSwiper";
import { useCallback, useRef, useState } from "react";
import { useScrollProgress } from "@/lib/hooks";

const steps = [
  { n: "01", t: "Talk", d: "A direct call. We ask what you actually want to achieve and tell you if we are the right team." },
  { n: "02", t: "Plan", d: "Scope, timeline and price, fixed and in writing. No surprises later." },
  { n: "03", t: "Build", d: "Design and development in focused sprints. You see progress, not excuses." },
  { n: "04", t: "Grow", d: "We launch, track and keep improving what moves your numbers." },
];
function Visual({ i, uid }: { i: number; uid: string }) {
  if (i === 0) return (<div className="space-y-3"><div className="ml-auto w-4/5 rounded-2xl rounded-br-sm bg-gold p-4 text-sm text-white">We need more enquiries from our website.</div><div className="w-4/5 rounded-2xl rounded-bl-sm border border-line bg-ink p-4 text-sm">Got it. What is the goal, and what does your budget look like?</div><div className="ml-auto w-3/5 rounded-2xl rounded-br-sm bg-gold p-4 text-sm text-white">Let’s talk tomorrow.</div><p className="pt-2 text-center font-mono text-xs text-gold">✓ call booked</p></div>);
  if (i === 1) return (<div className="rounded-2xl border border-line bg-ink p-6"><p className="font-display text-xl font-semibold">Project proposal</p>{["Scope of work", "Timeline", "Fixed price", "Deliverables"].map((r) => <p key={r} className="mt-3 flex items-center justify-between border-b border-line pb-2 text-sm">{r}<span className="font-mono text-xs text-gold">✓ agreed</span></p>)}<p className="mt-5 inline-block rotate-[-4deg] rounded border-2 border-gold px-3 py-1 font-mono text-xs text-gold">SIGNED</p></div>);
  if (i === 2) return (<div className="overflow-hidden rounded-2xl bg-[#0B1020] p-5 font-mono text-xs text-slate-300"><p className="text-slate-400">// sprint 2 of 4</p>{[["Design", "w-full"], ["Front-end", "w-4/5"], ["Back-end", "w-3/5"], ["SEO + schema", "w-2/5"]].map(([k, w]) => <div key={k} className="mt-3"><p className="mb-1">{k}</p><div className="h-2 rounded bg-white/10"><i className={`block h-2 rounded bg-gradient-to-r from-[rgb(var(--accent))] to-[rgb(var(--accent2))] ${w}`} /></div></div>)}<p className="mt-4 text-emerald-400">✓ preview ready for review</p></div>);
  return (<div className="rounded-2xl border border-line bg-ink p-6"><svg viewBox="0 0 300 120" className="w-full"><defs><linearGradient id={`ps-${uid}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="rgb(var(--accent))" stopOpacity=".3" /><stop offset="1" stopColor="rgb(var(--accent))" stopOpacity="0" /></linearGradient></defs><path d="M0 105 L50 95 L100 98 L150 70 L200 55 L250 32 L300 14 V120 H0Z" fill={`url(#ps-${uid})`} /><path d="M0 105 L50 95 L100 98 L150 70 L200 55 L250 32 L300 14" fill="none" stroke="rgb(var(--accent))" strokeWidth="3" strokeLinecap="round" /></svg><div className="mt-3 flex gap-2">{["Leads", "Rankings", "Revenue"].map((k) => <span key={k} className="rounded-full bg-gold/10 px-3 py-1 font-mono text-[11px] text-gold">▲ {k}</span>)}</div></div>);
}
export default function ProcessStory() {
  const ref = useRef<HTMLDivElement>(null); const [a, setA] = useState(0);
  const fn = useCallback((p: number) => setA(Math.min(3, Math.floor(p * 4))), []);
  useScrollProgress(ref, fn, "stick");
  return (
    <>
      <div className="md:hidden"><MSwiper label="Process steps">{steps.map((s, i) => <div key={s.n} className="rounded-3xl border border-line p-5"><span className="font-mono text-sm text-gold">{s.n}</span><h3 className="font-display text-2xl font-semibold">{s.t}</h3><p className="mb-5 mt-2 text-sm leading-6 text-bone/65">{s.d}</p><Visual i={i} uid={`m${i}`} /></div>)}</MSwiper></div>
      <div ref={ref} className="hidden md:block" style={{ height: "320vh" }}>
        <div className="sticky top-24 grid items-center gap-12 md:grid-cols-12" style={{ minHeight: "calc(100vh - 8rem)" }}>
          <div className="md:col-span-5">
            <ol>{steps.map((s, i) => (
              <li key={s.n} className={`border-l-2 py-4 pl-6 transition-all duration-500 ${i === a ? "border-gold opacity-100" : "border-line opacity-40"}`}>
                <span className="font-mono text-sm text-gold">{s.n}</span><h3 className="font-display text-4xl font-semibold">{s.t}</h3>
                <div className={`grid transition-all duration-500 ${i === a ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}><p className="overflow-hidden leading-7 text-bone/70">{s.d}</p></div>
              </li>))}</ol>
          </div>
          <div className="md:col-span-7"><div className="rounded-3xl bg-coal p-8"><div key={a} className="fade-swap"><Visual i={a} uid="d" /></div></div></div>
        </div>
      </div>
    </>
  );
}
