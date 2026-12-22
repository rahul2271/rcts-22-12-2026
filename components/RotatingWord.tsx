"use client";
import { useEffect, useState } from "react";
const words = ["Websites", "CRMs", "ERPs", "Funnels"];
/** Swaps the first word of the hero headline. All words share one grid cell so the layout never shifts. */
export default function RotatingWord() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI((x) => (x + 1) % words.length), 2400); return () => clearInterval(id);
  }, []);
  return (
    <span aria-hidden className="relative inline-grid overflow-hidden align-bottom">
      {words.map((w, k) => <span key={w} className={`text-gradient col-start-1 row-start-1 transition-all duration-500 ease-out ${k === i ? "translate-y-0 opacity-100" : "translate-y-[60%] opacity-0"}`}>{w}</span>)}
    </span>
  );
}
