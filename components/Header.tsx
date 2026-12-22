"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site, navGroups } from "@/lib/site";
import { services } from "@/lib/services";
import { subsOf } from "@/lib/subServices";
import { industries } from "@/lib/industries";
import { themeStyle } from "@/lib/serviceThemes";

type L = { href: string; label: string };
function Drop({ label, items, wide = false, children }: { label: string; items?: L[]; wide?: boolean; children?: React.ReactNode }) {
  return (
    <div className="group relative">
      <button type="button" className="flex items-center gap-1 text-sm font-medium text-bone/70 transition-colors hover:text-gold group-focus-within:text-gold">{label} <span className="text-[10px]">▾</span></button>
      <div className={`invisible absolute left-1/2 top-full -translate-x-1/2 pt-5 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100 ${wide ? "w-[860px] -translate-x-[40%]" : "w-64"}`}>
        <div className="rounded-2xl border border-line bg-ink p-5 shadow-[0_30px_80px_-30px_rgba(11,16,32,.35)]">
          {children || <ul className="space-y-1">{items!.map((i) => <li key={i.href}><Link href={i.href} className="block rounded-lg px-3 py-2 text-sm text-bone/75 hover:bg-coal hover:text-gold">{i.label}</Link></li>)}</ul>}
        </div>
      </div>
    </div>
  );
}
function Acc({ label, open, onToggle, children }: { label: string; open: boolean; onToggle: () => void; children: React.ReactNode }) {
  return (<div className="border-b border-line"><button onClick={onToggle} aria-expanded={open} className="flex w-full items-center justify-between py-4 font-display text-2xl font-semibold">{label}<span className={`text-lg text-gold transition-transform ${open ? "rotate-180" : ""}`}>⌄</span></button>{open && <div className="pb-3">{children}</div>}</div>);
}
export default function Header() {
  const [open, setOpen] = useState(false), [solid, setSolid] = useState(false), [acc, setAcc] = useState<string>("");
  const path = usePathname();
  useEffect(() => { const f = () => setSolid(window.scrollY > 24); f(); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f); }, []);
  useEffect(() => { setOpen(false); setAcc(""); }, [path]);
  // Lock the page behind the menu. The menu itself carries data-lenis-prevent so it scrolls natively.
  useEffect(() => { document.documentElement.style.overflow = open ? "hidden" : ""; return () => { document.documentElement.style.overflow = ""; }; }, [open]);
  const t = (k: string) => () => setAcc(acc === k ? "" : k);
  const indList = industries.map((i) => ({ href: `/industries/${i.slug}`, label: i.title }));
  return (
    <>
      <header className={`fixed top-0 z-50 w-full transition-all duration-300 ${solid || open ? "border-b border-line/70 bg-ink/90 backdrop-blur-xl" : "border-b border-transparent"}`}>
        <div className={`container-x flex items-center justify-between transition-all duration-300 ${solid || open ? "h-16" : "h-[72px] md:h-24"}`}>
          <Link href="/" className="flex items-center gap-3"><span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] font-display text-sm font-bold text-white">RC</span> <span className="font-display text-lg font-semibold tracking-tight max-[380px]:sr-only">Tech Solutions</span></Link>
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Main">
            <Drop label="Services" wide>
              <div className="grid grid-cols-3 gap-x-8 gap-y-6">
                {services.map((s) => (
                  <div key={s.slug} style={themeStyle(s.slug)}>
                    <Link href={`/services/${s.slug}`} className="flex items-center gap-2 font-display text-[15px] font-semibold hover:text-gold"><i className="h-2 w-2 rounded-full bg-gold" />{s.title}</Link>
                    <ul className="mt-2 space-y-1 border-l border-line pl-4">{subsOf(s.slug).map((x) => <li key={x.slug}><Link href={`/services/${s.slug}/${x.slug}`} className="text-[13px] text-bone/60 hover:text-gold">{x.title}</Link></li>)}</ul>
                  </div>))}
              </div>
            </Drop>
            <Drop label="Industries" items={[...indList, { href: "/industries", label: "All industries →" }]} />
            <Link href="/work" className="text-sm font-medium text-bone/70 transition-colors hover:text-gold">Work</Link>
            <Drop label="Resources" items={navGroups.resources} />
            <Drop label="Company" items={navGroups.company} />
            <Link href="/contact" className="text-sm font-medium text-bone/70 transition-colors hover:text-gold">Contact</Link>
            <Link href="/start" className="btn btn-solid !py-3">Start a project <span className="arr">→</span></Link>
          </nav>
          <button className="flex h-11 w-11 items-center justify-center rounded-xl border border-line lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"}>
            <span className="relative block h-3.5 w-5"><i className={`absolute left-0 h-0.5 w-5 rounded bg-bone transition-all ${open ? "top-1.5 rotate-45" : "top-0"}`} /><i className={`absolute left-0 top-1.5 h-0.5 w-5 rounded bg-bone transition-opacity ${open ? "opacity-0" : ""}`} /><i className={`absolute left-0 h-0.5 w-5 rounded bg-bone transition-all ${open ? "top-1.5 -rotate-45" : "top-3"}`} /></span>
          </button>
        </div>
      </header>
      <nav id="mobile-menu" data-lenis-prevent aria-label="Mobile" aria-hidden={!open}
        className={`fixed inset-x-0 bottom-0 top-16 z-[49] overflow-y-auto overscroll-contain border-t border-line bg-ink px-6 pb-[max(2rem,env(safe-area-inset-bottom))] pt-2 transition-all duration-200 lg:hidden ${open ? "visible translate-y-0 opacity-100" : "pointer-events-none invisible -translate-y-3 opacity-0"}`}>
        <Acc label="Services" open={acc === "s"} onToggle={t("s")}>{services.map((s) => <Link key={s.slug} href={`/services/${s.slug}`} style={themeStyle(s.slug)} className="flex items-center gap-3 py-3 text-lg"><i className="h-2.5 w-2.5 rounded-full bg-gold" />{s.title}<span className="ml-auto font-mono text-xs text-mute">{subsOf(s.slug).length}</span></Link>)}<Link href="/services" className="block py-3 font-mono text-sm text-gold">All services →</Link></Acc>
        <Acc label="Industries" open={acc === "i"} onToggle={t("i")}>{indList.map((i) => <Link key={i.href} href={i.href} className="block py-3 text-lg">{i.label}</Link>)}<Link href="/industries" className="block py-3 font-mono text-sm text-gold">All industries →</Link></Acc>
        <Link href="/work" className="block border-b border-line py-4 font-display text-2xl font-semibold">Work</Link>
        <Acc label="Resources" open={acc === "r"} onToggle={t("r")}>{navGroups.resources.map((i) => <Link key={i.href} href={i.href} className="block py-3 text-lg">{i.label}</Link>)}</Acc>
        <Acc label="Company" open={acc === "c"} onToggle={t("c")}>{navGroups.company.map((i) => <Link key={i.href} href={i.href} className="block py-3 text-lg">{i.label}</Link>)}</Acc>
        <Link href="/contact" className="block border-b border-line py-4 font-display text-2xl font-semibold">Contact</Link>
        <div className="mt-6 grid gap-3"><Link href="/start" className="btn btn-solid justify-center !py-4 text-base">Start a project <span className="arr">→</span></Link><Link href="/audit" className="btn justify-center !py-4 text-base">Free website check</Link></div>
        <div className="mt-6 space-y-2 font-mono text-sm text-mute"><a href={`mailto:${site.email}`} className="block">{site.email}</a>{site.phone && <a href={`tel:${site.phone}`} className="block">{site.phone}</a>}<p>Mohali, Punjab, India</p></div>
      </nav>
    </>
  );
}
