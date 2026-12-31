"use client";
import { RefObject, useEffect, useState } from "react";
/** true once the element has entered the viewport (never goes back). */
export function useOnceInView(ref: RefObject<Element | null>, threshold = 0.3) {
  const [v, setV] = useState(false);
  useEffect(() => { const el = ref.current; if (!el) return; const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setV(true); io.disconnect(); } }, { threshold }); io.observe(el); return () => io.disconnect(); }, [ref, threshold]);
  return v;
}
/** runs fn(progress 0..1) on scroll for the element, throttled with rAF. progress = how far the element has travelled through the viewport window. */
export function useScrollProgress(ref: RefObject<HTMLElement | null>, fn: (p: number, rect: DOMRect) => void, mode: "stick" | "pass" = "stick") {
  useEffect(() => {
    const el = ref.current; if (!el) return; let raf = 0;
    const run = () => { raf = 0; const r = el.getBoundingClientRect(), vh = window.innerHeight; const p = mode === "stick" ? (r.height - vh > 0 ? -r.top / (r.height - vh) : 0) : (vh * 0.8 - r.top) / (r.height + vh * 0.35); fn(Math.min(1, Math.max(0, p)), r); };
    const on = () => { if (!raf) raf = requestAnimationFrame(run); };
    run(); window.addEventListener("scroll", on, { passive: true }); window.addEventListener("resize", on);
    return () => { if (raf) cancelAnimationFrame(raf); window.removeEventListener("scroll", on); window.removeEventListener("resize", on); };
  }, [ref, fn, mode]);
}
