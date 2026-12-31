"use client";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";

type Expert = {
  id: "himanshu" | "sukhpreet" | "navdeep";
  name: string;
  firstName: string;
  role: string;
  initials: string;
  avatar: string;
  gradient: string;
  headerGradient: string;
  accentHex: string;
  accentSoft: string;
  accentBorder: string;
  glow: string;
  greeting: string;
  hiLines: string[];
};

type QuickReply = {
  label: string;
  reply: string;
  fallbackMessage: string;
};

type PageScript = {
  defaultExpertId: Expert["id"];
  badge: string;
  followUp: string;
  replies: QuickReply[];
};

const EXPERTS: Record<Expert["id"], Expert> = {
  himanshu: {
    id: "himanshu",
    name: "Himanshu Shukla",
    firstName: "Himanshu",
    role: "Growth & Tech Lead",
    initials: "HS",
    avatar: "/team/himanshu.jpg",
    gradient: "linear-gradient(135deg, #1E1B4B 0%, #4338CA 52%, #7C3AED 100%)",
    headerGradient:
      "radial-gradient(circle at 12% 10%, rgba(196,181,253,0.28), transparent 55%), linear-gradient(125deg, #1E1B4B 0%, #4338CA 55%, #7C3AED 100%)",
    accentHex: "#4F46E5",
    accentSoft: "#EEF2FF",
    accentBorder: "#C7D2FE",
    glow: "0 18px 42px -12px rgba(79,70,229,0.72)",
    greeting:
      "Hey, I'm Himanshu. Whether it's website design, digital marketing, or sales funnels — I'll give you a straight plan.",
    hiLines: [
      "Need website design?",
      "Want digital marketing?",
      "More sales & leads?",
      "SEO & Google ranking?",
      "Custom CRM / ERP?",
    ],
  },
  sukhpreet: {
    id: "sukhpreet",
    name: "Sukhpreet Singh",
    firstName: "Sukhpreet",
    role: "Brand & CRO Strategist",
    initials: "SS",
    avatar: "/team/sukhpreet.jpg",
    gradient: "linear-gradient(135deg, #042F2E 0%, #0F766E 52%, #10B981 100%)",
    headerGradient:
      "radial-gradient(circle at 12% 10%, rgba(167,243,208,0.28), transparent 55%), linear-gradient(125deg, #042F2E 0%, #0F766E 55%, #10B981 100%)",
    accentHex: "#0D9488",
    accentSoft: "#ECFDF5",
    accentBorder: "#A7F3D0",
    glow: "0 18px 42px -12px rgba(13,148,136,0.72)",
    greeting:
      "Hey, I'm Sukhpreet. Share your link or sales goal and I'll show you what actually converts.",
    hiLines: [
      "More sales & leads?",
      "Free CRO audit?",
      "Ads not converting?",
      "Fix drop-offs?",
    ],
  },
  navdeep: {
    id: "navdeep",
    name: "Navdeep Singh",
    firstName: "Navdeep",
    role: "Design & UI Lead",
    initials: "NS",
    avatar: "/team/navdeep.jpg",
    gradient: "linear-gradient(135deg, #2E1065 0%, #7E22CE 52%, #DB2777 100%)",
    headerGradient:
      "radial-gradient(circle at 12% 10%, rgba(244,114,182,0.26), transparent 55%), linear-gradient(125deg, #2E1065 0%, #7E22CE 55%, #DB2777 100%)",
    accentHex: "#9333EA",
    accentSoft: "#FAF5FF",
    accentBorder: "#E9D5FF",
    glow: "0 18px 42px -12px rgba(147,51,234,0.72)",
    greeting:
      "Hey, I'm Navdeep from the build team. Let's craft a site or storefront people trust on sight.",
    hiLines: [
      "Need website design?",
      "Shopify / Next.js UI?",
      "Brand refresh?",
      "Landing page?",
    ],
  },
};

const TEAM_LIST: Expert[] = [
  EXPERTS.himanshu,
  EXPERTS.sukhpreet,
  EXPERTS.navdeep,
];

function getPageScript(pathname: string): PageScript {
  if (pathname.startsWith("/services")) {
    return {
      defaultExpertId: "himanshu",
      badge: "Growth & Build",
      followUp:
        "No sales script — tap what you need and we'll share a clear scope, price, and timeline.",
      replies: [
        {
          label: "Website design",
          reply: "We build fast Next.js, Shopify, and custom sites built to convert.",
          fallbackMessage: `Hi RC Tech team, we need website design & development (${pathname}).`,
        },
        {
          label: "Digital marketing",
          reply: "Meta & Google Ads + local SEO focused on real enquiries, not vanity clicks.",
          fallbackMessage: `Hi RC Tech team, looking for digital marketing & paid growth (${pathname}).`,
        },
        {
          label: "Sales & leads",
          reply: "We fix landing pages, offers, and follow-up flows to lift conversion rates.",
          fallbackMessage: `Hi RC Tech team, we want more sales & qualified leads from ${pathname}.`,
        },
        {
          label: "CRM / ERP",
          reply: "Custom clinic, sales, and operations portals tailored to your workflow.",
          fallbackMessage: `Hi RC Tech team, interested in a custom CRM / ERP setup (${pathname}).`,
        },
      ],
    };
  }

  if (pathname.startsWith("/work")) {
    return {
      defaultExpertId: "navdeep",
      badge: "Design & UI",
      followUp:
        "Every build started as a rough goal. Tell us what you're aiming for and we'll map it out.",
      replies: [
        {
          label: "Website design",
          reply: "Love that — share your brand vibe below and we'll sketch the direction.",
          fallbackMessage: `Hi Navdeep & team, I'd love website design similar to ${pathname}.`,
        },
        {
          label: "Sales funnel",
          reply: "We pair clean editorial UI with clear proof and frictionless CTAs.",
          fallbackMessage: `Hi RC Tech team, want a high-converting funnel like ${pathname}.`,
        },
        {
          label: "Digital marketing",
          reply: "We can launch campaigns matched to the exact page so CPA stays low.",
          fallbackMessage: `Hi RC Tech team, need digital marketing to drive traffic like ${pathname}.`,
        },
      ],
    };
  }

  if (pathname.startsWith("/audit")) {
    return {
      defaultExpertId: "sukhpreet",
      badge: "CRO & Sales",
      followUp:
        "Drop your URL or goal below — we'll spot the exact leaks hurting your sales first.",
      replies: [
        {
          label: "More sales",
          reply: "Usually it's headline clarity, trust proof, or mobile friction. Let's check.",
          fallbackMessage: "Hi Sukhpreet, our traffic is okay but sales are low — can we audit?",
        },
        {
          label: "Digital marketing",
          reply: "We'll check if your ad targeting, landing page, and tracking actually align.",
          fallbackMessage: "Hi RC Tech team, need a quick check on our digital marketing & ads.",
        },
        {
          label: "Website design",
          reply: "We can redesign only the high-impact pages first so you see ROI fast.",
          fallbackMessage: "Hi RC Tech team, thinking of a conversion-focused website redesign.",
        },
      ],
    };
  }

  return {
    defaultExpertId: "himanshu",
    badge: "Tech Experts",
    followUp:
      "Pick what you're looking for — or type a quick note and chat directly on WhatsApp.",
    replies: [
      {
        label: "Website design",
        reply: "Modern, fast websites & stores engineered for trust and enquiries.",
        fallbackMessage: `Hi RC Tech team, we need website design (${pathname || "/"}).`,
      },
      {
        label: "Digital marketing",
        reply: "Performance ads, SEO & AEO tuned for measurable revenue.",
        fallbackMessage: `Hi RC Tech team, looking for digital marketing & SEO (${pathname || "/"}).`,
      },
      {
        label: "Sales & leads",
        reply: "Conversion upgrades, landing pages, and lead capture that actually closes.",
        fallbackMessage: `Hi RC Tech team, we want to boost sales & leads (${pathname || "/"}).`,
      },
      {
        label: "CRM / ERP",
        reply: "Workflow automation, dashboards, and internal tools built around your team.",
        fallbackMessage: `Hi RC Tech team, need a CRM / ERP solution (${pathname || "/"}).`,
      },
    ],
  };
}

function getMohaliTime(): string {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }).format(new Date());
  } catch {
    return "Online";
  }
}

function pushDL(event: string, extra?: Record<string, unknown>) {
  (
    window as unknown as { dataLayer?: Array<Record<string, unknown>> }
  ).dataLayer?.push({
    event,
    page_path: typeof window !== "undefined" ? window.location.pathname : "/",
    ...extra,
  });
}

function ExpertAvatar({
  expert,
  size = "md",
  showStatus = false,
  active = false,
  humanMotion = false,
}: {
  expert: Expert;
  size?: "xs" | "sm" | "md" | "lg";
  showStatus?: boolean;
  active?: boolean;
  humanMotion?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  const dims =
    size === "xs"
      ? "h-6 w-6 text-[9px] sm:h-7 sm:w-7"
      : size === "sm"
        ? "h-7 w-7 text-[10px] sm:h-8 sm:w-8"
        : size === "lg"
          ? "h-9 w-9 text-xs sm:h-10 sm:w-10"
          : "h-12 w-12 text-sm sm:h-14 sm:w-14 md:h-16 md:w-16 md:text-base";

  return (
    <span
      style={{
        background: expert.gradient,
        animation: humanMotion ? "rcHumanNod 5.2s ease-in-out infinite" : undefined,
      }}
      className={`relative flex shrink-0 items-center justify-center rounded-full font-mono font-bold tracking-tight text-white transition-all duration-300 ${dims} ${
        active
          ? "scale-105 ring-2 ring-white shadow-md"
          : "ring-2 ring-white/90"
      }`}
    >
      {!failed ? (
        <Image
          src={expert.avatar}
          alt={expert.name}
          width={64}
          height={64}
          onError={() => setFailed(true)}
          className="h-full w-full rounded-full object-cover object-top"
        />
      ) : (
        <span>{expert.initials}</span>
      )}
      {showStatus && (
        <span
          aria-hidden="true"
          className="absolute -bottom-0.5 -right-0.5 flex h-3 w-3 items-center justify-center sm:h-3.5 sm:w-3.5"
        >
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-75 motion-reduce:animate-none" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-white sm:h-3 sm:w-3" />
        </span>
      )}
    </span>
  );
}

export default function FloatingContact() {
  const pathname = usePathname() || "/";
  const script = useMemo(() => getPageScript(pathname), [pathname]);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const hoverTimerRef = useRef<number | null>(null);

  const [open, setOpen] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);
  const [typing, setTyping] = useState(false);
  const [activeExpertId, setActiveExpertId] = useState<Expert["id"]>(
    script.defaultExpertId
  );
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [draft, setDraft] = useState("");
  const [localTime, setLocalTime] = useState("");
  const [hiIndex, setHiIndex] = useState(0);
  const [hiVisible, setHiVisible] = useState(true);

  const activeExpert = EXPERTS[activeExpertId];

  useEffect(() => {
    setLocalTime(getMohaliTime());
    const id = window.setInterval(() => setLocalTime(getMohaliTime()), 60000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    setActiveExpertId(script.defaultExpertId);
    setSelectedIdx(null);
    setDraft("");
    setOpen(false);
    setTyping(false);
    setHiIndex(0);
  }, [pathname, script.defaultExpertId]);

  useEffect(() => {
    if (open || !hiVisible) return;
    const id = window.setInterval(() => {
      setHiIndex((prev) => (prev + 1) % activeExpert.hiLines.length);
    }, 2900);
    return () => window.clearInterval(id);
  }, [open, hiVisible, activeExpert]);

  useEffect(() => {
    if (!open) return;
    setHasUnread(false);
    setTyping(true);
    const id = window.setTimeout(() => setTyping(false), 550);
    return () => window.clearTimeout(id);
  }, [open, pathname, activeExpertId]);

  // Automatic smart tracking open (once per session: 12s, 40% scroll, or exit intent)
  useEffect(() => {
    if (open || dismissed) return;
    if (pathname.startsWith("/start") || pathname.startsWith("/contact")) return;

    try {
      if (sessionStorage.getItem("rc_desk_auto_opened") === "1") return;
    } catch {
      // Ignore storage errors
    }

    const triggerAutoOpen = (
      reason: "time_12s" | "scroll_40" | "exit_intent"
    ) => {
      if (document.documentElement.dataset.mobileNavOpen === "true") return;
      try {
        if (sessionStorage.getItem("rc_desk_auto_opened") === "1") return;
        sessionStorage.setItem("rc_desk_auto_opened", "1");
      } catch {
        // Ignore storage errors
      }
      setOpen(true);
      setHasUnread(false);
      pushDL("studio_chat_auto_open", { trigger: reason });
    };

    const timer = window.setTimeout(() => triggerAutoOpen("time_12s"), 12000);

    const onScroll = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) return;
      if (window.scrollY / scrollable >= 0.4) {
        triggerAutoOpen("scroll_40");
        window.removeEventListener("scroll", onScroll);
      }
    };

    const onMouseOut = (e: MouseEvent) => {
      if (
        !window.matchMedia("(pointer:coarse)").matches &&
        e.clientY <= 0 &&
        !e.relatedTarget
      ) {
        triggerAutoOpen("exit_intent");
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("mouseout", onMouseOut);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("mouseout", onMouseOut);
    };
  }, [open, dismissed, pathname]);

  // Close on Escape or outside tap
  useEffect(() => {
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setDismissed(true);
        pushDL("studio_chat_close", { method: "escape" });
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
        setDismissed(true);
        pushDL("studio_chat_close", { method: "outside" });
      }
    };

    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  const rawNumber = site.whatsapp || site.phone || "";
  const cleanNumber = rawNumber.replace(/[^+\d]/g, "");
  if (!cleanNumber) return null;

  const selectedReply =
    selectedIdx !== null ? script.replies[selectedIdx] : null;
  const messageToSend =
    draft.trim() ||
    selectedReply?.fallbackMessage ||
    `Hi ${activeExpert.firstName}, I have a question from ${pathname || "/"}.`;
  const waHref = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(
    messageToSend
  )}`;

  const handleSend = () => {
    pushDL("studio_chat_send", {
      expert: activeExpert.name,
      topic: selectedReply?.label || "custom_note",
      typed: Boolean(draft.trim()),
    });
    window.open(waHref, "_blank", "noopener,noreferrer");
  };

  const handleHoverEnter = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    if (hoverTimerRef.current) window.clearTimeout(hoverTimerRef.current);
    hoverTimerRef.current = window.setTimeout(() => {
      setOpen(true);
      setHasUnread(false);
      pushDL("studio_chat_hover_open");
    }, 150);
  };

  const handleHoverLeave = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    if (hoverTimerRef.current) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  };

  return (
    <div
      ref={rootRef}
      data-floating-whatsapp="true"
      style={{
        paddingBottom: "env(safe-area-inset-bottom, 0px)",
      }}
      className={`${pathname === "/contact" || pathname === "/start" ? "max-md:!hidden " : ""}pointer-events-none fixed bottom-4 right-3 z-40 flex flex-col items-end transition-opacity duration-300 sm:bottom-5 sm:right-4 md:bottom-6 md:right-6`}
    >
      <style>{`
        @keyframes rcWave {
          0%, 100% { transform: rotate(0deg); }
          18% { transform: rotate(22deg); }
          36% { transform: rotate(-14deg); }
          54% { transform: rotate(16deg); }
          72% { transform: rotate(-6deg); }
        }
        @keyframes rcHumanNod {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          35% { transform: translateY(-4px) rotate(-1.6deg); }
          70% { transform: translateY(-1.5px) rotate(1.6deg); }
        }
        @keyframes rcBubblePop {
          0% { opacity: 0; transform: translateY(6px) scale(0.96); }
          100% { opacity: 1; transform: translateY(0px) scale(1); }
        }
        @media (prefers-reduced-motion: reduce) {
          [data-floating-whatsapp="true"] * {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      {/* Responsive, Viewport-Clamped Tech Experts Card */}
      <div
        style={{
          boxShadow: open
            ? `0 28px 72px -22px ${activeExpert.accentHex}66, 0 0 0 1px ${activeExpert.accentBorder}`
            : undefined,
        }}
        className={`mb-2.5 flex max-h-[calc(100dvh-7.5rem)] w-[calc(100vw-1.5rem)] max-w-[22.5rem] origin-bottom-right flex-col overflow-hidden rounded-[22px] bg-white text-slate-900 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:mb-3 sm:w-[calc(100vw-2rem)] sm:max-h-[calc(100dvh-7rem)] sm:rounded-[24px] ${
          open
            ? "pointer-events-auto visible translate-y-0 scale-100 opacity-100"
            : "pointer-events-none invisible translate-y-4 scale-[0.94] opacity-0"
        }`}
      >
        {/* Header with Responsive Specialist Switcher */}
        <div
          className="relative shrink-0 overflow-hidden border-b border-white/15 px-3.5 pb-2.5 pt-3 text-white transition-all duration-500 sm:px-4 sm:pb-3 sm:pt-3.5"
          style={{ background: activeExpert.headerGradient }}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-white/15 blur-2xl"
          />

          <div className="relative flex items-center justify-between gap-2">
            <div className="min-w-0 leading-tight">
              <div className="flex flex-wrap items-center gap-1.5">
                <p className="truncate text-sm font-semibold tracking-tight">
                  RC Tech Experts
                </p>
                <span className="shrink-0 rounded-full bg-white/15 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-white/95 backdrop-blur-sm">
                  {script.badge}
                </span>
              </div>
              <p className="mt-0.5 flex items-center gap-1.5 text-[11px] text-white/90">
                <span className="h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-emerald-300" />
                <span className="truncate">
                  {activeExpert.firstName} online
                  {localTime ? ` · ${localTime} IST` : ""}
                </span>
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setOpen(false);
                setDismissed(true);
                pushDL("studio_chat_close", { method: "button" });
              }}
              aria-label="Close chat"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white/85 transition hover:rotate-90 hover:bg-white/20 hover:text-white active:scale-90"
            >
              ✕
            </button>
          </div>

          {/* 3-Column Responsive Specialist Switcher */}
          <div className="relative mt-2.5 grid grid-cols-3 gap-1 rounded-2xl bg-black/15 p-1 backdrop-blur-sm sm:mt-3 sm:gap-1.5">
            {TEAM_LIST.map((member) => {
              const isActive = member.id === activeExpertId;
              return (
                <button
                  key={member.id}
                  type="button"
                  onClick={() => {
                    setActiveExpertId(member.id);
                    setSelectedIdx(null);
                    setHiIndex(0);
                    pushDL("studio_chat_switch_expert", {
                      expert: member.name,
                    });
                  }}
                  className={`flex min-w-0 items-center gap-1 rounded-xl px-1.5 py-1 text-left transition-all duration-300 sm:gap-1.5 ${
                    isActive
                      ? "bg-white/25 text-white shadow-sm"
                      : "text-white/75 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <ExpertAvatar expert={member} size="xs" active={isActive} />
                  <span className="min-w-0 truncate text-[10px] font-medium sm:text-[11px]">
                    {member.firstName}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Scrollable Conversation Body */}
        <div className="min-h-0 flex-1 space-y-2.5 overflow-y-auto overscroll-contain bg-gradient-to-b from-slate-50/90 to-white p-3.5 sm:space-y-3 sm:p-4">
          <div className="flex items-end gap-2 sm:gap-2.5">
            <ExpertAvatar expert={activeExpert} size="sm" />
            <div className="min-w-0 flex-1 space-y-1.5">
              <div className="flex items-center justify-between gap-2 px-0.5 font-mono text-[10px] text-slate-400">
                <span className="truncate">
                  {activeExpert.name} · {activeExpert.role}
                </span>
                {localTime && <span className="shrink-0">{localTime}</span>}
              </div>

              <div className="w-full rounded-2xl rounded-bl-sm border border-slate-200/80 bg-white px-3 py-2 text-xs leading-snug text-slate-800 shadow-[0_4px_14px_-8px_rgba(15,23,42,0.12)] transition-all duration-300">
                {activeExpert.greeting}
              </div>

              {typing ? (
                <div className="inline-flex items-center gap-1 rounded-2xl rounded-bl-sm border border-slate-200/80 bg-white px-3 py-2 shadow-[0_4px_14px_-8px_rgba(15,23,42,0.12)]">
                  <span
                    style={{ backgroundColor: activeExpert.accentHex }}
                    className="h-1.5 w-1.5 animate-bounce rounded-full [animation-delay:-0.2s]"
                  />
                  <span
                    style={{ backgroundColor: activeExpert.accentHex }}
                    className="h-1.5 w-1.5 animate-bounce rounded-full [animation-delay:-0.1s]"
                  />
                  <span
                    style={{ backgroundColor: activeExpert.accentHex }}
                    className="h-1.5 w-1.5 animate-bounce rounded-full"
                  />
                </div>
              ) : (
                <div
                  style={{ animation: "rcBubblePop 0.32s ease-out" }}
                  className="w-full rounded-2xl rounded-bl-sm border border-slate-200/80 bg-white px-3 py-2 text-xs leading-snug text-slate-600 shadow-[0_4px_14px_-8px_rgba(15,23,42,0.12)]"
                >
                  {script.followUp}
                </div>
              )}
            </div>
          </div>

          {selectedReply && (
            <div
              style={{ animation: "rcBubblePop 0.28s ease-out" }}
              className="space-y-2"
            >
              <div
                style={{ background: activeExpert.gradient }}
                className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm px-3 py-2 text-xs leading-snug text-white shadow-md"
              >
                {selectedReply.label}
              </div>
              <div className="flex items-end gap-2 sm:gap-2.5">
                <ExpertAvatar expert={activeExpert} size="sm" />
                <div
                  style={{
                    backgroundColor: activeExpert.accentSoft,
                    borderColor: activeExpert.accentBorder,
                  }}
                  className="min-w-0 flex-1 rounded-2xl rounded-bl-sm border px-3 py-2 text-xs leading-snug text-slate-700"
                >
                  {selectedReply.reply}
                </div>
              </div>
            </div>
          )}

          {/* High-intent topic chips */}
          <div className="flex flex-wrap gap-1.5 pt-0.5">
            {script.replies.map((q, idx) => {
              const active = idx === selectedIdx;
              return (
                <button
                  key={q.label}
                  type="button"
                  onClick={() => {
                    setSelectedIdx(idx);
                    pushDL("studio_chat_chip_select", {
                      expert: activeExpert.name,
                      topic: q.label,
                    });
                  }}
                  style={
                    active
                      ? {
                          background: activeExpert.gradient,
                          borderColor: "transparent",
                          color: "#ffffff",
                        }
                      : undefined
                  }
                  className={`rounded-full border px-2.5 py-1.5 text-[11px] font-medium transition-all duration-200 hover:-translate-y-0.5 active:scale-95 sm:px-3 ${
                    active
                      ? "shadow-md"
                      : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                  }`}
                >
                  {q.label}
                </button>
              );
            })}
          </div>

          {/* Empty-by-default composer */}
          <div
            style={{
              borderColor: draft.trim() ? activeExpert.accentHex : undefined,
            }}
            className="flex items-center gap-1.5 rounded-2xl border border-slate-200 bg-slate-50/90 p-1.5 transition-all duration-300 focus-within:bg-white focus-within:shadow-sm sm:gap-2"
          >
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleSend();
                }
              }}
              aria-label={`Message ${activeExpert.firstName}`}
              placeholder={`Message ${activeExpert.firstName}...`}
              className="min-w-0 flex-1 bg-transparent px-2 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none sm:px-2.5"
            />
            <button
              type="button"
              onClick={handleSend}
              style={{ background: activeExpert.gradient }}
              className="group/send relative shrink-0 overflow-hidden rounded-xl px-3 py-2 text-xs font-semibold text-white shadow-md transition-all duration-200 hover:scale-[1.03] hover:brightness-110 active:scale-95 sm:px-3.5"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 ease-out group-hover/send:translate-x-full"
              />
              <span className="relative">Send →</span>
            </button>
          </div>

          <p className="text-center font-mono text-[10px] text-slate-400">
            Real specialists · Mohali, Punjab · No bots
          </p>
        </div>
      </div>

      {/* Person Saying "Hi" Launcher (responsive bubble + human nod) */}
      <div className="flex max-w-[calc(100vw-1.5rem)] items-end gap-2 sm:gap-2.5">
        {false && hiVisible && ( // teaser bubble off; the chat icon stays
          <div
            style={{ animation: "rcBubblePop 0.35s ease-out" }}
            className="pointer-events-auto relative mb-1 hidden md:flex min-w-0 items-center gap-1 rounded-2xl rounded-br-sm border border-slate-200/90 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-900 shadow-[0_14px_30px_-10px_rgba(15,23,42,0.25)] transition-all duration-300 sm:mb-1.5 sm:gap-1.5 sm:px-3 sm:py-2 sm:text-xs"
          >
            <button
              type="button"
              onClick={() => {
                setOpen(true);
                setHasUnread(false);
                pushDL("studio_chat_hi_bubble_click", {
                  line: activeExpert.hiLines[hiIndex],
                });
              }}
              className="flex min-w-0 items-center gap-1.5"
            >
              <span
                aria-hidden="true"
                style={{ animation: "rcWave 2.4s ease-in-out infinite" }}
                className="inline-block shrink-0 origin-bottom-right text-sm"
              >
                👋
              </span>
              <span
                key={`${activeExpert.id}-${hiIndex}`}
                style={{ animation: "rcBubblePop 0.32s ease-out" }}
                className="truncate"
              >
                {activeExpert.hiLines[hiIndex]}
              </span>
            </button>
            <button
              type="button"
              aria-label="Hide greeting"
              onClick={() => setHiVisible(false)}
              className="ml-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[10px] text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
            >
              ×
            </button>
          </div>
        )}

        <button
          type="button"
          aria-label="Chat with RC Tech Solutions experts"
          aria-expanded={open}
          onPointerEnter={handleHoverEnter}
          onPointerLeave={handleHoverLeave}
          onClick={() => {
            if (open) {
              setOpen(false);
              setDismissed(true);
              pushDL("studio_chat_close", { method: "trigger_toggle" });
            } else {
              setOpen(true);
              setHasUnread(false);
              pushDL("studio_chat_click_open");
            }
          }}
          style={{ boxShadow: activeExpert.glow }}
          className="pointer-events-auto relative flex shrink-0 items-center justify-center rounded-full transition-transform duration-300 ease-out hover:scale-105 active:scale-95"
        >
          <span
            aria-hidden="true"
            style={{ background: activeExpert.gradient }}
            className="pointer-events-none absolute -inset-1 -z-10 rounded-full opacity-35 blur-md transition-opacity duration-500"
          />

          {!open && hasUnread && (
            <span
              aria-hidden="true"
              className="absolute -right-0.5 -top-0.5 z-10 flex h-5 w-5 items-center justify-center rounded-full bg-rose-500 font-mono text-[10px] font-bold text-white shadow ring-2 ring-white"
            >
              3
            </span>
          )}

          <ExpertAvatar
            expert={activeExpert}
            size="md"
            showStatus
            humanMotion={!open}
          />
        </button>
      </div>
    </div>
  );
}