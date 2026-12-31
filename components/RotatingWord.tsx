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
  // only the current word is real text; the others are CSS-generated sizers, so crawlers read one clean sentence
  return (
    <span className="relative inline-grid overflow-hidden align-bottom">
      {words.map((w) => <span key={w} aria-hidden data-w={w} className="invisible col-start-1 row-start-1 before:content-[attr(data-w)]" />)}
      <span key={i} className="fade-swap text-gradient col-start-1 row-start-1">{words[i]}</span>
    </span>
  );
}
