"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const Scene = dynamic(() => import("./Scenes"), { ssr: false });

/** Decorative SVG art: not in the HTML, drawn when it is about to be seen. The box keeps its size, so nothing shifts. */
export default function LazyScene({ kind, className = "" }: { kind: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShow(true); io.disconnect(); } }, { rootMargin: "300px" });
    io.observe(el); return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`aspect-[640/460] w-full ${className}`}>{show && <Scene kind={kind} />}</div>;
}
