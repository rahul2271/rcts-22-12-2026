"use client";
import { useEffect, useRef } from "react";
/** Fade-up on scroll. Content is visible in the server HTML; only below-the-fold blocks are hidden after hydration, so LCP and no-JS stay clean. */
export default function Reveal({ children, className = "", delay = 0, y = 26 }: { children: React.ReactNode; className?: string; delay?: number; y?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect(); if (r.top < window.innerHeight * 0.92 && r.bottom > 0) return;
    el.style.opacity = "0"; el.style.transform = `translateY(${y}px)`;
    el.style.transition = `opacity .8s cubic-bezier(.2,.7,.1,1) ${delay}ms, transform .8s cubic-bezier(.2,.7,.1,1) ${delay}ms`;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.style.opacity = "1"; el.style.transform = "none"; io.disconnect(); } }, { threshold: 0.1 });
    io.observe(el); return () => io.disconnect();
  }, [delay, y]);
  return <div ref={ref} className={className}>{children}</div>;
}
