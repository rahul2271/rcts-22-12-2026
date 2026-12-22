"use client";
import { useEffect, useRef, useState } from "react";
import { useOnceInView } from "@/lib/hooks";
import WindowFrame from "./WindowFrame";
const lines: [string, string][] = [
  ["$ git push origin main", "text-slate-200"], ["▲ Building rctechsolutions.com", "text-slate-400"], ["✓ Compiled successfully", "text-emerald-400"],
  ["✓ Images optimised, types checked", "text-emerald-400"], ["✓ Static pages generated", "text-emerald-400"], ["✓ Schema, sitemap and meta validated", "text-emerald-400"], ["● Deployed to production", "text-indigo-300"],
];
export default function Terminal() {
  const ref = useRef<HTMLDivElement>(null); const inView = useOnceInView(ref, 0.3); const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setN(lines.length); return; }
    const id = setInterval(() => setN((x) => (x >= lines.length ? x : x + 1)), 600); return () => clearInterval(id);
  }, [inView]);
  return (
    <div ref={ref}><WindowFrame title="~/rc-tech-solutions — deploy" dark>
      <div role="img" className="min-h-[250px] space-y-1.5 p-4 font-mono text-[12px] leading-6 sm:p-5 sm:text-[13px]" aria-label="Example deploy log">
        {lines.slice(0, n).map(([t, c]) => <p key={t} className={c}>{t}</p>)}
        <p className="text-slate-300">{n >= lines.length ? "" : "> "}<span className="inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-indigo-300" /></p>
      </div>
    </WindowFrame></div>
  );
}
