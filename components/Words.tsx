"use client";
import React, { useEffect, useRef, useState } from "react";
type Props = { text: string; as?: "h1" | "h2" | "h3" | "p" | "div"; className?: string; delay?: number; stagger?: number };
/** Masked word-by-word heading reveal. *asterisks* = accent gradient. Visible in server HTML; only headings below the fold animate in. */
export default function Words({ text, as = "div", className = "", delay = 0, stagger = 0.04 }: Props) {
  const ref = useRef<HTMLElement>(null); const [mode, setMode] = useState<"idle" | "armed" | "shown">("idle");
  const words: { w: string; accent: boolean }[] = [];
  text.split("*").forEach((seg, i) => seg.split(" ").filter(Boolean).forEach((w) => words.push({ w, accent: i % 2 === 1 })));
  useEffect(() => {
    const el = ref.current; if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect(); if (r.top < window.innerHeight * 0.92 && r.bottom > 0) return;
    setMode("armed");
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setMode("shown"); io.disconnect(); } }, { threshold: 0.2 });
    io.observe(el); return () => io.disconnect();
  }, []);
  const T = as as any;
  return (
    <T ref={ref} className={className}>
      {words.map((x, i) => (
        <React.Fragment key={i}>
          <span className="inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] align-bottom">
            <span className={`inline-block ${x.accent ? "text-gradient" : ""}`} style={mode === "idle" ? undefined : { transform: mode === "armed" ? "translateY(115%)" : "none", transition: mode === "shown" ? `transform .9s cubic-bezier(.2,.7,.1,1) ${delay + i * stagger}s` : "none" }}>{x.w}</span>
          </span>{i < words.length - 1 ? " " : null}
        </React.Fragment>
      ))}
    </T>
  );
}
