"use client";
import EmailLink from "./EmailLink";
import Image from "next/image";
import Link from "@/components/Link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site, navGroups } from "@/lib/site";
import { services } from "@/lib/services";
import { subsOf } from "@/lib/subServices";
import { industries } from "@/lib/industries";
import { themeStyle } from "@/lib/serviceThemes";

type L = { href: string; label: string };

function PhoneIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function Drop({
  label,
  active,
  items,
  wide = false,
  open,
  onOpen,
  onClose,
  onToggle,
  children,
}: {
  label: string;
  active?: boolean;
  items?: L[];
  wide?: boolean;
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
  onToggle: () => void;
  children?: React.ReactNode;
}) {
  return (
    <div
      className="relative"
      onMouseEnter={onOpen}
      onMouseLeave={onClose}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("a")) {
          onClose();
          (document.activeElement as HTMLElement | null)?.blur();
        }
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        onClick={onToggle}
        className={`group relative flex items-center gap-1 py-2 text-sm font-medium transition-colors duration-200 hover:text-gold ${
          open || active ? "text-gold" : "text-bone/75"
        }`}
      >
        <span>{label}</span>
        <span
          className={`inline-block text-[10px] transition-transform duration-300 ease-out ${
            open ? "rotate-180 text-gold" : "text-bone/50"
          }`}
        >
          ▾
        </span>
        <span
          className={`absolute inset-x-0 bottom-0 h-0.5 origin-left rounded-full bg-gold transition-transform duration-300 ease-out ${
            open || active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
          }`}
        />
      </button>

      <div
        className={`absolute left-1/2 top-full -translate-x-1/2 pt-4 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open
            ? "visible translate-y-0 scale-100 opacity-100"
            : "pointer-events-none invisible -translate-y-2 scale-[0.98] opacity-0"
        } ${wide ? "w-[860px] max-w-[92vw] -translate-x-[40%]" : "w-64"}`}
      >
        <div className="rounded-2xl border border-line/90 bg-ink/95 p-5 shadow-[0_30px_80px_-24px_rgba(11,16,32,0.22)] backdrop-blur-xl">
          {children || (
            <ul className="space-y-1">
              {items!.map((i) => (
                <li key={i.href}>
                  <Link
                    href={i.href}
                    className="group/item flex items-center justify-between rounded-lg px-3 py-2 text-sm text-bone/75 transition-all duration-200 hover:translate-x-0.5 hover:bg-coal hover:text-gold"
                  >
                    <span>{i.label}</span>
                    <span className="text-xs opacity-0 transition-all duration-200 group-hover/item:translate-x-0.5 group-hover/item:opacity-100">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

function Acc({
  label,
  open,
  onToggle,
  children,
}: {
  label: string;
  open: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="border-b border-line/80">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full touch-manipulation items-center justify-between py-4 font-display text-xl font-semibold transition-colors hover:text-gold sm:text-2xl"
      >
        <span>{label}</span>
        <span
          className={`text-lg text-gold transition-transform duration-200 ease-out ${
            open ? "rotate-180" : ""
          }`}
        >
          ⌄
        </span>
      </button>
      {open && <div className="pb-3">{children}</div>}
    </div>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [acc, setAcc] = useState<string>("");
  const [openDrop, setOpenDrop] = useState<string | null>(null);
  const [showOffer, setShowOffer] = useState(false); // top offer bar off: one main CTA only
  const offerRef = useRef<HTMLDivElement>(null);
  // the banner's real height is added to the page's top padding on phones, so it never covers headings
  useEffect(() => {
    const el = offerRef.current; if (!el) return;
    const ro = new ResizeObserver(() => document.documentElement.style.setProperty("--offer-h", `${el.offsetHeight}px`));
    ro.observe(el); return () => ro.disconnect();
  }, []);
  const [logoHover, setLogoHover] = useState(false);
  const [promptIdx, setPromptIdx] = useState(0);
  const scrollAreaRef = useRef<HTMLDivElement | null>(null);
  const path = usePathname();

  const logoPrompts = [
    { text: "What are we building today?", href: "/services" },
    ...services.map((s) => ({
      text: `Need ${s.title}?`,
      href: `/services/${s.slug}`,
    })),
  ];

  useEffect(() => {
    if (!logoHover) {
      setPromptIdx(0);
      return;
    }
    const id = setInterval(() => {
      setPromptIdx((i) => (i + 1) % logoPrompts.length);
    }, 1800);
    return () => clearInterval(id);
  }, [logoHover, logoPrompts.length]);

  useEffect(() => {
    const f = () => setSolid(window.scrollY > 28);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  useEffect(() => {
    setOpen(false);
    setAcc("");
    setOpenDrop(null);
    setLogoHover(false);
  }, [path]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDrop(null);
        setOpen(false);
        setLogoHover(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.dataset.mobileNavOpen = open ? "true" : "false";

    const lenis = (
      window as unknown as {
        lenis?: { stop?: () => void; start?: () => void };
      }
    ).lenis;

    if (open) {
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
      lenis?.stop?.();
    } else {
      lenis?.start?.();
    }

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      delete document.documentElement.dataset.mobileNavOpen;
      lenis?.start?.();
    };
  }, [open]);

  useEffect(() => {
    const el = scrollAreaRef.current;
    if (!el || !open) return;

    const stopLeak = (e: Event) => {
      if (el.scrollHeight > el.clientHeight) {
        e.stopPropagation();
      }
    };

    el.addEventListener("touchmove", stopLeak, { passive: true });
    el.addEventListener("wheel", stopLeak, { passive: true });
    return () => {
      el.removeEventListener("touchmove", stopLeak);
      el.removeEventListener("wheel", stopLeak);
    };
  }, [open]);

  const t = (k: string) => () => setAcc(acc === k ? "" : k);
  const indList = industries.map((i) => ({
    href: `/industries/${i.slug}`,
    label: i.title,
  }));

  const isServicesActive = path?.startsWith("/services");
  const isIndustriesActive = path?.startsWith("/industries");
  const offerVisible = showOffer && !solid && !open;
  const telHref = site.phone ? `tel:${site.phone.replace(/[^+\d]/g, "")}` : "";
  const activePrompt = logoPrompts[promptIdx];

  return (
    <>
      <header className="fixed top-0 z-50 w-full transition-all duration-300">
        {/* Announcement / Offer Bar */}
        <div
          ref={offerRef}
          aria-hidden={!offerVisible}
          className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
            offerVisible
              ? "grid-rows-[1fr] opacity-100"
              : "pointer-events-none grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden border-b border-white/10 bg-gradient-to-r from-[#312E81] via-[#4F46E5] to-[#7C3AED] text-white">
            <div className="container-x relative flex min-h-9 items-center justify-center gap-2 py-1.5 pr-8 text-center text-xs sm:gap-3 sm:text-[13px]">
              <span className="inline-flex h-2 w-2 shrink-0 animate-pulse rounded-full bg-emerald-300 shadow-[0_0_8px_rgba(110,231,183,0.9)] motion-reduce:animate-none" />
              <p className="font-medium leading-tight">
                <span className="hidden sm:inline">Limited slots open — </span>
                Get a <strong>free website &amp; CRO audit</strong> worth ₹5,000
              </p>
              <Link
                href="/audit"
                className="shrink-0 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-white ring-1 ring-white/25 transition-all duration-200 hover:scale-105 hover:bg-white hover:text-[#312E81] active:scale-95 sm:text-xs"
              >
                Claim free →
              </Link>
              <button
                type="button"
                onClick={() => setShowOffer(false)}
                aria-label="Dismiss offer banner"
                className="absolute right-2 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-white/70 transition-all hover:bg-white/15 hover:text-white active:scale-90 sm:right-4"
              >
                ✕
              </button>
            </div>
          </div>
        </div>

        {/* Main Navigation Bar */}
        <div
          className={`w-full border-b transition-all duration-300 ${
            solid || open
              ? "border-line/80 bg-white shadow-[0_12px_40px_-20px_rgba(11,16,32,0.18)]"
              : "border-transparent bg-white/95 backdrop-blur-md"
          }`}
        >
          <div
            className={`container-x flex min-w-0 items-center justify-between gap-2 transition-all duration-300 sm:gap-4 ${
              solid || open ? "h-16" : "h-[72px] md:h-24"
            }`}
          >
            {/* Brand Logo + Minimalist Techy-Cute Hover Bubble */}
            <div
              className="relative flex min-w-0 shrink-0 items-center"
              onMouseEnter={() => setLogoHover(true)}
              onMouseLeave={() => setLogoHover(false)}
            >
              <Link
                href="/"
                className="group flex min-w-0 shrink-0 items-center gap-2.5 active:scale-95"
              >
                <span className="animate-logo-wobble relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-coal/50 p-0.5 ring-1 ring-line/70 transition-shadow duration-300 group-hover:shadow-[0_10px_24px_-8px_rgba(79,70,229,0.45)] group-hover:ring-indigo-500/50 sm:h-11 sm:w-11 md:h-12 md:w-12">
                  <Image
                    src="/logo.png"
                    alt="RC Tech Solutions"
                    width={56}
                    height={56}
                    priority
                    className="h-full w-full rounded-[10px] object-contain"
                  />
                </span>
                <span className="hidden truncate font-display text-base font-semibold tracking-tight transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-gold min-[480px]:inline sm:text-lg md:text-xl">
                  Tech Solutions
                </span>
              </Link>

              {/* Minimalist Techy-Cute Bubble with Trust Micro-Line */}
              <div
                className={`absolute left-0 top-full z-[60] pt-3 transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
                  logoHover
                    ? "visible translate-y-0 scale-100 opacity-100"
                    : "pointer-events-none invisible -translate-y-2 scale-95 opacity-0"
                }`}
              >
                <Link
                  href={activePrompt.href}
                  className="group/tip relative block min-w-[240px] whitespace-nowrap rounded-2xl border border-line bg-white px-4 py-3 shadow-[0_20px_50px_-18px_rgba(11,16,32,0.28)] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -top-1.5 left-5 h-3 w-3 rotate-45 border-l border-t border-line bg-white"
                  />

                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className="relative flex h-2 w-2 shrink-0">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                      </span>
                      <span
                        key={promptIdx}
                        className="inline-block animate-[fade-slide_0.3s_ease-out] text-[13px] font-semibold text-bone"
                      >
                        {activePrompt.text}
                      </span>
                    </div>
                    <span className="text-xs text-gold transition-transform duration-200 group-hover/tip:translate-x-0.5">
                      →
                    </span>
                  </div>

                  <div className="mt-1.5 flex items-center gap-1.5 border-t border-line/60 pt-1.5 font-mono text-[10px] tracking-tight text-mute">
                    <span>//</span>
                    <span>Fixed quote</span>
                    <span>·</span>
                    <span>No lock-in</span>
                    <span>·</span>
                    <span>Reply in 1 day</span>
                  </div>
                </Link>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav
              className="hidden items-center gap-5 lg:flex xl:gap-6"
              aria-label="Main"
            >
              <Drop
                label="Services"
                active={isServicesActive}
                wide
                open={openDrop === "services"}
                onOpen={() => setOpenDrop("services")}
                onClose={() => setOpenDrop(null)}
                onToggle={() =>
                  setOpenDrop(openDrop === "services" ? null : "services")
                }
              >
                <div className="grid grid-cols-3 gap-x-8 gap-y-6">
                  {services.map((s) => (
                    <div key={s.slug} style={themeStyle(s.slug)}>
                      <Link
                        href={`/services/${s.slug}`}
                        className="group/srv flex items-center gap-2 font-display text-[15px] font-semibold transition-colors hover:text-gold"
                      >
                        <i className="h-2 w-2 rounded-full bg-gold transition-transform duration-200 group-hover/srv:scale-125" />
                        {s.title}
                      </Link>
                      <ul className="mt-2 space-y-1 border-l border-line pl-4">
                        {subsOf(s.slug).map((x) => (
                          <li key={x.slug}>
                            <Link
                              href={`/services/${s.slug}/${x.slug}`}
                              className="block text-[13px] text-bone/60 transition-all duration-150 hover:translate-x-0.5 hover:text-gold"
                            >
                              {x.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-line pt-4 text-xs">
                  <span className="text-bone/60">
                    Not sure what you need? Get a tailored roadmap.
                  </span>
                  <Link
                    href="/audit"
                    className="font-semibold text-gold transition-transform duration-200 hover:translate-x-0.5"
                  >
                    Free website check →
                  </Link>
                </div>
              </Drop>

              <Drop
                label="Industries"
                active={isIndustriesActive}
                items={[
                  ...indList,
                  { href: "/industries", label: "All industries →" },
                ]}
                open={openDrop === "industries"}
                onOpen={() => setOpenDrop("industries")}
                onClose={() => setOpenDrop(null)}
                onToggle={() =>
                  setOpenDrop(openDrop === "industries" ? null : "industries")
                }
              />

              <Link
                href="/work"
                className={`group relative py-2 text-sm font-medium transition-colors duration-200 hover:text-gold ${
                  path?.startsWith("/work") ? "text-gold" : "text-bone/75"
                }`}
              >
                Work
                <span
                  className={`absolute inset-x-0 bottom-0 h-0.5 origin-left rounded-full bg-gold transition-transform duration-300 ${
                    path?.startsWith("/work")
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>

              <Drop
                label="Resources"
                items={navGroups.resources}
                open={openDrop === "resources"}
                onOpen={() => setOpenDrop("resources")}
                onClose={() => setOpenDrop(null)}
                onToggle={() =>
                  setOpenDrop(openDrop === "resources" ? null : "resources")
                }
              />

              <Drop
                label="Company"
                items={navGroups.company}
                open={openDrop === "company"}
                onOpen={() => setOpenDrop("company")}
                onClose={() => setOpenDrop(null)}
                onToggle={() =>
                  setOpenDrop(openDrop === "company" ? null : "company")
                }
              />

              <Link
                href="/contact"
                className={`group relative py-2 text-sm font-medium transition-colors duration-200 hover:text-gold ${
                  path?.startsWith("/contact") ? "text-gold" : "text-bone/75"
                }`}
              >
                Contact
                <span
                  className={`absolute inset-x-0 bottom-0 h-0.5 origin-left rounded-full bg-gold transition-transform duration-300 ${
                    path?.startsWith("/contact")
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            </nav>

            {/* Right Action Group */}
            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
              {site.phone && (
                <a
                  href={telHref}
                  aria-label={`Call ${site.phone}`}
                  className="group relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-emerald-600/30 bg-emerald-600 text-white shadow-[0_8px_20px_-8px_rgba(5,150,105,0.65)] transition-all duration-300 ease-out hover:scale-[1.05] hover:bg-emerald-700 active:scale-[0.96] sm:h-10 sm:w-auto sm:gap-2 sm:px-3.5 xl:px-4"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
                  />
                  <span className="relative flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/20 text-white sm:h-6 sm:w-6">
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 animate-ping rounded-full bg-white/50 [animation-duration:2.2s] motion-reduce:animate-none"
                    />
                    <PhoneIcon className="animate-phone-ring relative h-3.5 w-3.5 motion-reduce:animate-none" />
                  </span>
                  <span className="relative hidden flex-col leading-none xl:flex">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-emerald-100">
                      Talk to us
                    </span>
                    <span className="mt-0.5 whitespace-nowrap font-mono text-xs text-white">
                      {site.phone}
                    </span>
                  </span>
                </a>
              )}

              <Link
                href="/book"
                className="btn btn-book group hidden shrink-0 overflow-hidden whitespace-nowrap !px-3 !py-2 text-xs shadow-[0_8px_24px_-8px_rgba(79,70,229,0.65)] transition-all duration-300 ease-out hover:scale-[1.04] active:scale-[0.97] min-[480px]:inline-flex sm:!px-4 sm:!py-2.5 sm:text-sm"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
                />
                <span className="relative flex items-center gap-1">
                  Book <span className="hidden sm:inline">a free</span> call
                  <span className="arr inline-block transition-transform duration-200 group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </Link>

              <button
                type="button"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-line bg-coal/40 transition-all duration-200 hover:border-gold/60 active:scale-95 sm:h-10 sm:w-10 lg:hidden"
                onClick={() => setOpen(!open)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? "Close menu" : "Open menu"}
              >
                <span className="relative block h-3.5 w-5">
                  <i
                    className={`absolute left-0 h-0.5 w-5 rounded bg-bone transition-all duration-300 ${
                      open ? "top-1.5 rotate-45" : "top-0"
                    }`}
                  />
                  <i
                    className={`absolute left-0 top-1.5 h-0.5 w-5 rounded bg-bone transition-all duration-200 ${
                      open ? "scale-x-0 opacity-0" : "scale-x-100 opacity-100"
                    }`}
                  />
                  <i
                    className={`absolute left-0 h-0.5 w-5 rounded bg-bone transition-all duration-300 ${
                      open ? "top-1.5 -rotate-45" : "top-3"
                    }`}
                  />
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer — full-width touch layer with dedicated scroll child */}
      {open && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className={`fixed inset-x-0 z-[55] w-screen max-w-full bg-white lg:hidden ${
            offerVisible
              ? "top-[108px] h-[calc(100dvh-108px)] md:top-[132px] md:h-[calc(100dvh-132px)]"
              : "top-16 h-[calc(100dvh-4rem)]"
          }`}
        >
          <div
            ref={scrollAreaRef}
            data-lenis-prevent
            style={{ WebkitOverflowScrolling: "touch" }}
            className="h-full w-full overflow-y-auto overscroll-contain border-t border-line bg-white px-5 pb-[max(7rem,env(safe-area-inset-bottom))] pt-2 touch-pan-y sm:px-6"
          >
            <nav aria-label="Mobile">
              <Acc label="Services" open={acc === "s"} onToggle={t("s")}>
                {services.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/services/${s.slug}`}
                    style={themeStyle(s.slug)}
                    className="flex items-center gap-3 rounded-lg px-2 py-3 text-base transition-colors hover:bg-coal sm:text-lg"
                  >
                    <i className="h-2.5 w-2.5 rounded-full bg-gold" />
                    {s.title}
                    <span className="ml-auto font-mono text-xs text-mute">
                      {subsOf(s.slug).length}
                    </span>
                  </Link>
                ))}
                <Link
                  href="/services"
                  className="block px-2 py-3 font-mono text-sm text-gold"
                >
                  All services →
                </Link>
              </Acc>

              <Acc label="Industries" open={acc === "i"} onToggle={t("i")}>
                {indList.map((i) => (
                  <Link
                    key={i.href}
                    href={i.href}
                    className="block rounded-lg px-2 py-3 text-base transition-colors hover:bg-coal sm:text-lg"
                  >
                    {i.label}
                  </Link>
                ))}
                <Link
                  href="/industries"
                  className="block px-2 py-3 font-mono text-sm text-gold"
                >
                  All industries →
                </Link>
              </Acc>

              <Link
                href="/work"
                className="block border-b border-line/80 py-4 font-display text-xl font-semibold transition-colors hover:text-gold sm:text-2xl"
              >
                Work
              </Link>

              <Acc label="Resources" open={acc === "r"} onToggle={t("r")}>
                {navGroups.resources.map((i) => (
                  <Link
                    key={i.href}
                    href={i.href}
                    className="block rounded-lg px-2 py-3 text-base transition-colors hover:bg-coal sm:text-lg"
                  >
                    {i.label}
                  </Link>
                ))}
              </Acc>

              <Acc label="Company" open={acc === "c"} onToggle={t("c")}>
                {navGroups.company.map((i) => (
                  <Link
                    key={i.href}
                    href={i.href}
                    className="block rounded-lg px-2 py-3 text-base transition-colors hover:bg-coal sm:text-lg"
                  >
                    {i.label}
                  </Link>
                ))}
              </Acc>

              <Link
                href="/contact"
                className="block border-b border-line/80 py-4 font-display text-xl font-semibold transition-colors hover:text-gold sm:text-2xl"
              >
                Contact
              </Link>

              {/* Mobile Conversion Block */}
              <div className="mt-6 grid gap-3">
                <Link
                  href="/book"
                  className="btn btn-book justify-center !py-4 text-base shadow-[0_10px_28px_-10px_rgba(79,70,229,0.7)] transition-transform active:scale-[0.98]"
                >
                  Book a free call <span className="arr">→</span>
                </Link>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {site.phone && (
                    <a
                      href={telHref}
                      className="group relative flex items-center justify-center gap-2.5 overflow-hidden rounded-full border border-emerald-600/30 bg-emerald-600 px-4 py-3.5 text-sm font-semibold text-white shadow-[0_8px_22px_-8px_rgba(5,150,105,0.7)] transition-all duration-200 hover:bg-emerald-700 active:scale-[0.97]"
                    >
                      <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-white/20 text-white">
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 animate-ping rounded-full bg-white/50 [animation-duration:2.2s] motion-reduce:animate-none"
                        />
                        <PhoneIcon className="animate-phone-ring relative h-3.5 w-3.5 motion-reduce:animate-none" />
                      </span>
                      <span>Call us now</span>
                    </a>
                  )}
                </div>
              </div>

              <div className="mt-6 space-y-2 border-t border-line/60 pt-5 font-mono text-sm text-mute">
                <EmailLink className="block hover:text-gold" />
                {site.phone && (
                  <a href={telHref} className="block hover:text-gold">
                    {site.phone}
                  </a>
                )}
                <p>Mohali, Punjab, India</p>
              </div>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}