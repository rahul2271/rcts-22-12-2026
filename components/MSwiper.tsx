"use client";
import { useCallback, useEffect, useRef, useState, type ReactNode, type Ref } from "react";

type Props = {
  children: ReactNode;
  /** Layout classes for tablet/desktop (md+). Below md the same element becomes a swiper. */
  className?: string;
  /** Slide width on phones. */
  w?: string;
  label?: string;
  trackRef?: Ref<HTMLDivElement>;
  dark?: boolean;
};

/** Phone-only swiper (native scroll-snap, no library) with arrows and progress. One DOM tree, so no duplicate content for SEO. */
export default function MSwiper({ children, className = "", w = "86%", label = "Cards", trackRef, dark = false }: Props) {
  const track = useRef<HTMLDivElement | null>(null);
  const [s, setS] = useState({ i: 0, n: 0, start: true, end: false });

  const setRefs = useCallback((el: HTMLDivElement | null) => {
    track.current = el;
    if (typeof trackRef === "function") trackRef(el);
    else if (trackRef) (trackRef as { current: HTMLDivElement | null }).current = el;
  }, [trackRef]);

  const measure = useCallback(() => {
    const el = track.current; if (!el) return;
    const kids = Array.from(el.children) as HTMLElement[]; if (!kids.length) return;
    const step = kids.length > 1 ? kids[1].offsetLeft - kids[0].offsetLeft : el.clientWidth;
    const end = el.scrollLeft >= el.scrollWidth - el.clientWidth - 4;
    const i = end ? kids.length - 1 : Math.min(kids.length - 1, Math.max(0, Math.round(el.scrollLeft / (step || 1))));
    setS({ i, n: kids.length, start: el.scrollLeft <= 4, end });
  }, []);

  useEffect(() => {
    const el = track.current; if (!el) return;
    measure();
    el.addEventListener("scroll", measure, { passive: true });
    const ro = new ResizeObserver(measure); ro.observe(el);
    return () => { el.removeEventListener("scroll", measure); ro.disconnect(); };
  }, [measure, children]);

  const go = (d: number) => {
    const el = track.current; const first = el?.firstElementChild as HTMLElement | null; if (!el || !first) return;
    el.scrollBy({ left: d * (first.offsetWidth + 14), behavior: "smooth" });
  };
  const btn = `flex h-10 w-10 items-center justify-center rounded-full border transition-opacity disabled:opacity-30 ${dark ? "border-white/25 text-white" : "border-line bg-ink text-bone"}`;

  // grid placement must sit on the outer element, which is the real grid child
  const placement = className.split(" ").filter((c) => /(^|:)col-(span|start)-/.test(c)).join(" ");

  return (
    <div className={`min-w-0 ${placement}`}>
      <div ref={setRefs} className={`mswipe ${className}`} style={{ ["--w" as string]: w }} role="group" aria-label={label} data-lenis-prevent-horizontal>
        {children}
      </div>
      {s.n > 1 && (
        <div className="mt-3 flex items-center gap-3 md:hidden">
          <span className={`font-mono text-xs tabular-nums ${dark ? "text-slate-300" : "text-mute"}`}>{s.i + 1}/{s.n}</span>
          <span className={`h-1 flex-1 overflow-hidden rounded-full ${dark ? "bg-white/15" : "bg-line"}`} aria-hidden>
            <i className="block h-full rounded-full bg-gold transition-all duration-300" style={{ width: `${((s.i + 1) / s.n) * 100}%` }} />
          </span>
          <button type="button" className={btn} onClick={() => go(-1)} disabled={s.start} aria-label={`Previous: ${label}`}>←</button>
          <button type="button" className={btn} onClick={() => go(1)} disabled={s.end} aria-label={`Next: ${label}`}>→</button>
        </div>
      )}
    </div>
  );
}
