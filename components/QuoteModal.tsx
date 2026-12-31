"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import DynamicForm from "./DynamicForm";
import { getIndustry } from "@/lib/industries";
import { getSub } from "@/lib/subServices";
import { getService } from "@/lib/services";

const Ctx = createContext<{ open: (svc?: string, sub?: string) => void }>({ open: () => {} });
export const useQuote = () => useContext(Ctx);

/** Reads the current URL so the popup opens already set to the right service. */
function presetFromPath(p: string): [string, string] {
  const m = p.match(/^\/services\/([^/]+)(?:\/([^/]+))?/);
  if (m && getService(m[1])) return [m[1], m[2] && getSub(m[1], m[2]) ? m[2] : ""];
  const i = p.match(/^\/industries\/([^/]+)/); const ind = i && getIndustry(i[1]);
  if (ind) return [ind.build[0][0], ""];
  return ["", ""];
}
export default function QuoteModalProvider({ children }: { children: React.ReactNode }) {
  const [openState, setOpen] = useState<null | { svc: string; sub: string; k: number }>(null);
  const path = usePathname(); const panel = useRef<HTMLDivElement>(null); const last = useRef<HTMLElement | null>(null);
  const open = useCallback((svc?: string, sub?: string) => {
    last.current = document.activeElement as HTMLElement;
    const [ps, pb] = presetFromPath(window.location.pathname);
    setOpen({ svc: svc ?? ps, sub: sub ?? pb, k: Date.now() });
  }, []);
  const close = useCallback(() => { setOpen(null); last.current?.focus?.(); }, []);

  // any link to /start (or [data-quote]) opens the popup instead of navigating
  useEffect(() => {
    const on = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const el = (e.target as HTMLElement).closest("a[href='/start'], [data-quote]") as HTMLElement | null;
      if (!el || window.location.pathname === "/start") return;
      e.preventDefault(); e.stopPropagation(); open(); // capture phase: runs before Next.js <Link> navigates
    };
    document.addEventListener("click", on, true); return () => document.removeEventListener("click", on, true);
  }, [open]);
  useEffect(() => { if (openState) close(); }, [path]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!openState) return;
    document.documentElement.style.overflow = "hidden";
    const t = setTimeout(() => panel.current?.querySelector<HTMLElement>("button[role=radio], input, button")?.focus(), 60);
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") return close();
      if (e.key !== "Tab" || !panel.current) return;
      const f = [...panel.current.querySelectorAll<HTMLElement>("a[href], summary, button:not([disabled]), input:not([type=hidden]):not(.hidden), textarea, select")].filter((x) => x.offsetParent !== null);
      if (!f.length) return; const a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    };
    document.addEventListener("keydown", key);
    return () => { clearTimeout(t); document.documentElement.style.overflow = ""; document.removeEventListener("keydown", key); };
  }, [openState, close]);

  return (
    <Ctx.Provider value={{ open }}>
      {children}
      {openState && (
        <div className="fixed inset-0 z-[120] flex items-end justify-center sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-labelledby="quote-h">
          <div className="absolute inset-0 bg-[#0B1020]/55 backdrop-blur-sm" onClick={close} />
          <div ref={panel} data-lenis-prevent className="fade-swap relative max-h-[96dvh] w-full overflow-y-auto overscroll-contain rounded-t-3xl bg-ink p-4 shadow-2xl sm:max-h-[90dvh] sm:max-w-2xl sm:rounded-3xl sm:p-9">
            <button onClick={close} aria-label="Close form" className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-line text-xl leading-none text-mute hover:text-bone">×</button>
            <p className="eyebrow max-sm:hidden">Start a project</p>
            <h2 id="quote-h" className="mt-1 pr-10 font-display text-xl sm:text-3xl font-semibold leading-tight">Tell us what you need.</h2>
            <p className="mb-3 mt-1 max-w-md text-sm leading-6 text-bone/65 max-sm:hidden sm:mb-5">A straight answer on scope, timeline and price within one working day.</p>
            <DynamicForm key={openState.k} initialService={openState.svc} initialSub={openState.sub} onDone={close} />
          </div>
        </div>
      )}
    </Ctx.Provider>
  );
}
