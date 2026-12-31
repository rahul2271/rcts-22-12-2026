"use client";
import { useEffect, useState } from "react";
export default function FloatingCta({ label }: { label: string }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    let past = false, inForm = false;
    const upd = () => setShow(past && !inForm);
    const onScroll = () => { past = window.scrollY > 600; upd(); };
    const el = document.getElementById("enquire");
    const io = new IntersectionObserver(([e]) => { inForm = e.isIntersecting; upd(); }, { threshold: 0.15 });
    if (el) io.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { io.disconnect(); window.removeEventListener("scroll", onScroll); };
  }, []);
  return (
    <a href="#enquire" className={`btn btn-solid max-md:hidden fixed bottom-6 right-6 z-50 shadow-2xl transition-all duration-500 ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"}`}>{label} <span className="arr">→</span></a>
  );
}
