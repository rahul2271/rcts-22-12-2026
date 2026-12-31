"use client";
import { useRef } from "react";
/** Card with a soft light that follows the cursor. */
export default function SpotlightCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div ref={ref} onMouseMove={(e) => { const r = ref.current!.getBoundingClientRect(); ref.current!.style.setProperty("--mx", `${e.clientX - r.left}px`); ref.current!.style.setProperty("--my", `${e.clientY - r.top}px`); }}
      className={`group relative overflow-hidden rounded-3xl border border-line bg-ink transition-shadow duration-300 hover:shadow-[0_30px_70px_-40px_rgb(var(--accent)/.6)] ${className}`}>
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: "radial-gradient(420px circle at var(--mx,50%) var(--my,50%), rgb(var(--accent)/.13), transparent 60%)" }} />
      <div className="relative h-full">{children}</div>
    </div>
  );
}
