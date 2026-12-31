"use client";
import MSwiper from "./MSwiper";
import React, { useCallback, useRef } from "react";
import { useScrollProgress } from "@/lib/hooks";

/** Cards pin to the top and the next one slides over, like pages stacking. Earlier cards shrink and dim. Desktop only (md+). Plain scroll handler, no animation library. */
export default function StackCards({ children, top = 96, step = 18, label = "Cards" }: { children: React.ReactNode; top?: number; step?: number; label?: string }) {
  const wrap = useRef<HTMLDivElement>(null); const items = React.Children.toArray(children); const n = items.length;
  const fn = useCallback((p: number) => {
    const desktop = window.matchMedia("(min-width: 768px)").matches, reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    wrap.current?.querySelectorAll<HTMLElement>("[data-card]").forEach((c, i) => {
      const dim = c.querySelector<HTMLElement>("[data-dim]");
      if (!desktop || reduce) { c.style.transform = ""; if (dim) dim.style.opacity = "0"; return; }
      const t = Math.min(1, Math.max(0, (p - i / n) / (1 - i / n))), target = 1 - (n - 1 - i) * 0.045;
      c.style.transform = `scale(${1 + (target - 1) * t})`;
      if (dim) dim.style.opacity = String((i === n - 1 ? 0 : 0.22) * Math.min(1, Math.max(0, (p - i / n) / (1 / n))));
    });
  }, [n]);
  useScrollProgress(wrap, fn, "stick");
  return (
    <MSwiper trackRef={wrap} label={label}>
      {items.map((c, i) => (
        <div key={i} className="md:sticky" style={{ top: top + i * step, marginBottom: i === n - 1 ? 0 : "9vh" }}>
          <div data-card className="relative" style={{ transformOrigin: "top center" }}>{c}{i !== n - 1 && <div data-dim aria-hidden className="pointer-events-none absolute inset-0 rounded-3xl bg-bone" style={{ opacity: 0 }} />}</div>
        </div>
      ))}
    </MSwiper>
  );
}
