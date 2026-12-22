"use client";
import { useEffect, useRef } from "react";
export default function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    const run = () => { raf = 0; const h = document.documentElement.scrollHeight - innerHeight; if (ref.current) ref.current.style.transform = `scaleX(${h > 0 ? Math.min(1, scrollY / h) : 0})`; };
    const on = () => { if (!raf) raf = requestAnimationFrame(run); };
    run(); addEventListener("scroll", on, { passive: true }); return () => { removeEventListener("scroll", on); if (raf) cancelAnimationFrame(raf); };
  }, []);
  return <div ref={ref} aria-hidden className="fixed left-0 right-0 top-0 z-[60] h-[3px] origin-left bg-gold" style={{ transform: "scaleX(0)" }} />;
}
