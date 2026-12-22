"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
export default function ExitIntent() {
  const [open, setOpen] = useState(false); const armed = useRef(false);
  useEffect(() => {
    if (window.matchMedia("(pointer:coarse)").matches || sessionStorage.getItem("rc_exit")) return;
    const t = setTimeout(() => (armed.current = true), 12000);
    const leave = (e: MouseEvent) => { if (armed.current && e.clientY <= 0 && !location.pathname.startsWith("/audit") && !location.pathname.startsWith("/start")) { sessionStorage.setItem("rc_exit", "1"); setOpen(true); } };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mouseout", leave); document.addEventListener("keydown", esc);
    return () => { clearTimeout(t); document.removeEventListener("mouseout", leave); document.removeEventListener("keydown", esc); };
  }, []);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-bone/50 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="exit-h" onClick={() => setOpen(false)}>
      <div className="relative w-full max-w-lg rounded-3xl bg-ink p-8 shadow-2xl md:p-12" onClick={(e) => e.stopPropagation()}>
        <button onClick={() => setOpen(false)} aria-label="Close" className="absolute right-5 top-5 text-2xl leading-none text-mute hover:text-bone">×</button>
        <p className="eyebrow">Before you go</p>
        <h2 id="exit-h" className="mt-4 font-display text-4xl leading-tight">See how your website <span className="text-gradient">really</span> scores.</h2>
        <p className="mt-4 leading-7 text-bone/65">A free 60-second check of the basics that cost businesses traffic and enquiries. No signup to see your score.</p>
        <div className="mt-8 flex flex-wrap gap-3"><Link href="/audit" onClick={() => setOpen(false)} className="btn btn-solid">Check my site <span className="arr">→</span></Link><button onClick={() => setOpen(false)} className="btn">No thanks</button></div>
      </div>
    </div>
  );
}
