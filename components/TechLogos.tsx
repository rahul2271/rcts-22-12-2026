"use client";
import Marquee from "./Marquee";

import { useMemo, useState, type CSSProperties } from "react";
import Link from "@/components/Link";
import { techLogos } from "@/lib/techLogos";

type FilterKey = "all" | "frontend" | "backend" | "commerce";

function getCategory(name: string): Exclude<FilterKey, "all"> {
  const n = name.toLowerCase();
  if (
    n.includes("shopify") ||
    n.includes("wordpress") ||
    n.includes("stripe") ||
    n.includes("razorpay") ||
    n.includes("google") ||
    n.includes("meta") ||
    n.includes("analytics") ||
    n.includes("seo")
  ) {
    return "commerce";
  }
  if (
    n.includes("node") ||
    n.includes("nest") ||
    n.includes("mongo") ||
    n.includes("postgres") ||
    n.includes("prisma") ||
    n.includes("supabase") ||
    n.includes("sql") ||
    n.includes("redis") ||
    n.includes("docker") ||
    n.includes("aws") ||
    n.includes("vercel") ||
    n.includes("firebase") ||
    n.includes("net") ||
    n.includes("c#") ||
    n.includes("python")
  ) {
    return "backend";
  }
  return "frontend";
}

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All stack" },
  { key: "frontend", label: "Frontend & UI" },
  { key: "backend", label: "Backend & Data" },
  { key: "commerce", label: "Commerce & Growth" },
];

export default function TechLogos() {
  const [filter, setFilter] = useState<FilterKey>("all");
  const [activeTech, setActiveTech] = useState<string | null>(null);

  const visibleLogos = useMemo(() => {
    if (filter === "all") return techLogos;
    return techLogos.filter((t) => getCategory(t.name) === filter);
  }, [filter]);

  return (
    <section
      className="border-y border-line bg-coal/80"
      aria-labelledby="tech-h"
    >
      <div className="container-x py-11 md:py-14">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row sm:items-end">
          <div className="text-center sm:text-left">
            <p id="tech-h" className="font-mono text-xs text-mute">
              // the stack behind what we build
            </p>
            <p className="mt-1 text-sm text-bone/75">
              Battle-tested tools for fast storefronts, SaaS apps, and CRO.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter stack by layer"
            className="hidden md:flex flex-wrap justify-center gap-1.5"
          >
            {FILTERS.map((f) => {
              const selected = filter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setFilter(f.key)}
                  className={`rounded-full border px-3 py-1 font-mono text-[11px] transition-all duration-200 active:scale-95 ${
                    selected
                      ? "border-gold bg-gold/15 font-semibold text-gold"
                      : "border-line/80 bg-ink/60 text-bone/65 hover:border-line hover:text-bone"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="-mx-5 mt-5 space-y-3 md:hidden">
          {[0, 1].map((row) => (
            <Marquee key={row} speed={30} reverse={row === 1}>
              {visibleLogos.filter((_, i) => visibleLogos.length < 6 || i % 2 === row).map((t) => (
                <span key={t.name} className="flex items-center gap-2 whitespace-nowrap rounded-full border border-line bg-ink px-4 py-2.5 font-mono text-xs">
                  <svg viewBox="0 0 24 24" aria-hidden className="h-4 w-4 fill-current" style={{ color: `#${t.hex}` }}><path d={t.path} /></svg>{t.name}
                </span>
              ))}
            </Marquee>
          ))}
        </div>

        <ul className="mx-auto mt-7 hidden md:grid grid-cols-[repeat(auto-fit,minmax(88px,1fr))] gap-2.5 sm:grid-cols-[repeat(auto-fit,minmax(116px,1fr))] sm:gap-3.5">
          {visibleLogos.map((t) => {
            const brandHex =
              t.hex === "000000" || t.hex === "0B0B0B" ? "111111" : t.hex;
            const style = { "--brand": `#${brandHex}` } as CSSProperties;
            const isFocused = activeTech === t.name;

            return (
              <li
                key={t.name}
                style={style}
                onMouseEnter={() => setActiveTech(t.name)}
                onMouseLeave={() => setActiveTech(null)}
                className="group relative"
              >
                <button
                  type="button"
                  onFocus={() => setActiveTech(t.name)}
                  onBlur={() => setActiveTech(null)}
                  className={`relative flex w-full flex-col items-center justify-center gap-2 overflow-hidden rounded-2xl border px-2.5 py-4 text-center transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                    isFocused
                      ? "border-[color-mix(in_srgb,var(--brand)_60%,transparent)] bg-ink shadow-[0_16px_32px_-14px_color-mix(in_srgb,var(--brand)_48%,transparent)]"
                      : "border-line/70 bg-ink/70 hover:border-[color-mix(in_srgb,var(--brand)_55%,transparent)] hover:bg-ink hover:shadow-[0_16px_32px_-14px_color-mix(in_srgb,var(--brand)_48%,transparent)]"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,color-mix(in_srgb,var(--brand)_18%,transparent),transparent_72%)] opacity-60 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  <span
                    aria-hidden="true"
                    className="relative h-1.5 w-1.5 rounded-full bg-[var(--brand)] transition-transform duration-300 group-hover:scale-125"
                  />

                  <svg
                    viewBox="0 0 24 24"
                    role="img"
                    aria-label={t.name}
                    className="relative h-6 w-6 fill-current text-[var(--brand)] transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-110 group-hover:-rotate-3 sm:h-7 sm:w-7"
                  >
                    <title>{t.name}</title>
                    <path d={t.path} />
                  </svg>

                  <span className="relative line-clamp-1 font-mono text-[10px] tracking-tight text-bone/75 transition-colors duration-300 group-hover:text-bone sm:text-[11px]">
                    {t.name}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="mt-6 hidden items-center justify-between gap-3 rounded-2xl border md:flex border-line/70 bg-ink/60 px-4 py-3 text-xs sm:flex-row">
          <div className="flex items-center gap-2 font-mono text-bone/75">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            {activeTech ? (
              <span>
                Selected stack: <strong className="text-bone">{activeTech}</strong> —
                production-ready architecture
              </span>
            ) : (
              <span>
                Showing <strong>{visibleLogos.length}</strong> technologies ·
                hover any mark to inspect
              </span>
            )}
          </div>
          <Link
            href="/start"
            className="font-semibold text-gold transition hover:translate-x-0.5"
          >
            Build with this stack →
          </Link>
        </div>
      </div>
    </section>
  );
}