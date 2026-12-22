"use client";
import { useEffect, useRef, useState } from "react";
import { useOnceInView } from "@/lib/hooks";

type Tok = [string, string];
const K = "text-[#C792EA]", S = "text-[#C3E88D]", F = "text-[#82AAFF]", T = "text-[#FFCB6B]", C = "text-[#637777]", P = "text-[#D6DEEB]", X = "text-[#F07178]", N = "text-[#F78C6C]";
const code: Tok[][] = [
  [[K, "import"], [P, " { "], [T, "LeadForm"], [P, " } "], [K, "from"], [S, ' "@/components"'], [P, ";"]],
  [],
  [[C, "// Built to convert. Not to decorate."]],
  [[K, "export default async function"], [F, " Page"], [P, "() {"]],
  [[K, "  const"], [P, " leads = "], [K, "await"], [F, " getLeads"], [P, "({ source: "], [S, '"website"'], [P, " });"]],
  [[K, "  return"], [P, " ("]],
  [[P, "    <"], [X, "Hero"], [N, " headline"], [P, "="], [S, '"Websites that make money."'], [P, " />"]],
  [[P, "    <"], [X, "LeadForm"], [N, " captcha"], [N, " crm"], [P, "="], [S, '"synced"'], [P, " />"]],
  [[P, "  );"]],
  [[P, "}"]],
];
const total = code.reduce((a, l) => a + l.reduce((b, [, t]) => b + t.length, 0) + 1, 0);

function Chip({ children, className, delay = 0 }: { children: React.ReactNode; className: string; delay?: number }) {
  return <div aria-hidden className={`float-chip absolute rounded-xl border border-line bg-white px-3 py-2 font-mono text-[11px] shadow-lg ${className}`} style={{ animationDelay: `${delay}s` }}>{children}</div>;
}

export default function HeroCode() {
  const ref = useRef<HTMLDivElement>(null); const inView = useOnceInView(ref, 0.3); const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setN(total); return; }
    const id = setInterval(() => setN((x) => (x >= total ? x : x + 3)), 30); return () => clearInterval(id);
  }, [inView]);
  let left = n;
  return (
    <div ref={ref} className="relative">
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0B1020] text-slate-200 shadow-[0_40px_90px_-40px_rgb(var(--accent)/.6)]">
        <div className="flex items-center gap-2 border-b border-white/10 bg-[#0E1530] px-4 py-3"><span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" /><span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" /><span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
          <span className="ml-3 truncate font-mono text-[11px] text-slate-400">app/page.tsx — rc-tech-solutions</span></div>
        <div className="flex border-b border-white/10 bg-[#0C1229] font-mono text-[11px]"><span className="border-t-2 border-t-[rgb(var(--accent))] bg-[#0B1020] px-4 py-2 text-white">page.tsx</span><span className="hidden px-4 py-2 text-slate-400 sm:block">Hero.tsx</span><span className="hidden px-4 py-2 text-slate-400 sm:block">schema.ts</span></div>
        <pre role="img" className="min-h-[300px] overflow-hidden p-4 font-mono text-[11.5px] leading-6 sm:min-h-[260px] sm:p-5 sm:text-[13px]" aria-label="Example Next.js code">
          {code.map((line, i) => {
            const len = line.reduce((b, [, t]) => b + t.length, 0) + 1; const show = Math.max(0, Math.min(len, left)); left -= len; if (show <= 0) return null;
            let rem = show;
            return <div key={i} className="flex"><span className="w-7 shrink-0 select-none pr-3 text-right text-slate-400">{i + 1}</span><span className="min-w-0 whitespace-pre-wrap break-words">{line.map(([c, t], j) => { const part = t.slice(0, Math.max(0, rem)); rem -= t.length; return part ? <span key={j} className={c}>{part}</span> : null; })}{i === code.length - 1 || show < len ? <span className="inline-block h-4 w-[7px] translate-y-0.5 animate-pulse bg-indigo-300" /> : null}</span></div>;
          })}
        </pre>
        <div className="flex justify-between bg-[rgb(var(--accent))] px-4 py-1 font-mono text-[11px] text-white"><span>⑂ main</span><span>TypeScript · Next.js 15</span></div>
      </div>
      <Chip className="-right-2 -top-4 text-emerald-800 sm:-right-5" delay={0}>✓ Build passed</Chip>
      <Chip className="-bottom-4 -left-2 text-gold sm:-left-6" delay={0.8}>{"</>"} Schema valid</Chip>
      <Chip className="-bottom-5 right-6 hidden text-slate-700 sm:block" delay={1.6}>● Deployed</Chip>
    </div>
  );
}
