"use client";
import { useEffect, useRef } from "react";
export default function HeroCanvas({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (window.innerWidth < 768 || (navigator.hardwareConcurrency || 8) < 4) return;
    const c = ref.current!, ctx = c.getContext("2d")!; const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, raf = 0, vis = true; const dpr = Math.min(2, window.devicePixelRatio || 1); const mouse = { x: -999, y: -999 };
    type P = { x: number; y: number; vx: number; vy: number }; let pts: P[] = [];
    const size = () => { const r = c.getBoundingClientRect(); w = r.width; h = r.height; c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); const n = Math.round(Math.min(80, (w * h) / (w < 700 ? 22000 : 16000))); pts = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3 })); };
    const rgb = () => getComputedStyle(document.documentElement).getPropertyValue("--accent").trim().replace(/\s+/g, ",") || "79,70,229";
    const draw = () => {
      const a = rgb(); ctx.clearRect(0, 0, w, h);
      for (const p of pts) { if (!reduce) { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > w) p.vx *= -1; if (p.y < 0 || p.y > h) p.vy *= -1; } }
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        for (let j = i + 1; j < pts.length; j++) { const q = pts[j], d = Math.hypot(p.x - q.x, p.y - q.y); if (d < 120) { ctx.strokeStyle = `rgba(${a},${0.15 * (1 - d / 120)})`; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke(); } }
        const dm = Math.hypot(p.x - mouse.x, p.y - mouse.y); if (dm < 160) { ctx.strokeStyle = `rgba(6,182,212,${0.4 * (1 - dm / 160)})`; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); }
        ctx.fillStyle = `rgba(${a},.5)`; ctx.beginPath(); ctx.arc(p.x, p.y, 1.5, 0, 6.283); ctx.fill();
      }
    };
    const loop = () => { if (vis) draw(); raf = requestAnimationFrame(loop); };
    const mv = (e: MouseEvent) => { const r = c.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; };
    size(); if (reduce) draw(); else raf = requestAnimationFrame(loop);
    const io = new IntersectionObserver(([e]) => (vis = e.isIntersecting)); io.observe(c);
    window.addEventListener("resize", size); window.addEventListener("mousemove", mv);
    return () => { cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener("resize", size); window.removeEventListener("mousemove", mv); };
  }, []);
  return <canvas ref={ref} aria-hidden className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
}
