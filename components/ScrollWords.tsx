"use client";
import { useCallback, useRef } from "react";
import { useScrollProgress } from "@/lib/hooks";
export default function ScrollWords({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null); const words = text.split(" ");
  const fn = useCallback((p: number) => { const n = words.length; ref.current?.querySelectorAll<HTMLElement>("[data-w]").forEach((s, i) => { s.style.opacity = String(0.62 + 0.38 * Math.min(1, Math.max(0, (p - i / n) / (1.5 / n)))); }); }, [words.length]);
  useScrollProgress(ref, fn, "pass");
  return <p ref={ref} className={className}>{words.map((w, i) => <span key={i} data-w className="mr-[0.24em] inline-block">{w}</span>)}</p>;
}
