"use client";
import { useEffect, useRef, useState } from "react";
import { getRecaptchaToken } from "@/lib/recaptchaClient";
import { site } from "@/lib/site";

function pushDL(event: string, extra?: Record<string, unknown>) {
  (window as unknown as { dataLayer?: Array<Record<string, unknown>> }).dataLayer?.push({
    event,
    page_path: location.pathname,
    ...extra,
  });
}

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

function WhatsAppIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.8 14.2c-.2.7-1.4 1.3-2 1.4-.5.1-1.2.1-1.9-.1-.4-.1-1-.3-1.7-.6-3-1.3-4.9-4.300-5-4.500-.2-.2-1.200-1.600-1.200-3s.7-2.100 1-2.400c.2-.3.500-.3.700-.3h.5c.2 0 .4 0 .6.500l.9 2.100c.1.200.1.400 0 .600l-.3.500-.4.400c-.1.200-.3.300-.1.600.2.300.8 1.300 1.700 2.100 1.200 1 2.100 1.300 2.400 1.500.3.100.5.100.6-.1l.9-1.100c.2-.3.400-.2.700-.1l2 1c.3.100.5.200.5.300.1.200.1.800-.1 1.500Z" />
    </svg>
  );
}

export default function ExitIntent() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [website, setWebsite] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const armed = useRef(false);

  useEffect(() => {
    if (
      window.matchMedia("(pointer:coarse)").matches ||
      sessionStorage.getItem("rc_exit")
    ) {
      return;
    }

    const t = setTimeout(() => {
      // never interrupt someone who already sent an enquiry
      try { armed.current = !sessionStorage.getItem("rc_lead"); } catch { armed.current = true; }
    }, 12000);

    const leave = (e: MouseEvent) => {
      if (
        armed.current &&
        e.clientY <= 0 &&
        !e.relatedTarget &&
        !["/start", "/book", "/estimate"].some((p) => location.pathname.startsWith(p)) &&
        !location.pathname.startsWith("/contact")
      ) {
        sessionStorage.setItem("rc_exit", "1");
        setOpen(true);
        pushDL("exit_intent_shown");
      }
    };

    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        pushDL("exit_intent_dismiss", { method: "escape" });
      }
    };

    document.addEventListener("mouseout", leave);
    document.addEventListener("keydown", esc);
    return () => {
      clearTimeout(t);
      document.removeEventListener("mouseout", leave);
      document.removeEventListener("keydown", esc);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = prev;
    };
  }, [open]);

  if (!open) return null;

  const telHref = site.phone ? `tel:${site.phone.replace(/[^+\d]/g, "")}` : "";
  const waText = encodeURIComponent(
    `Hi RC Tech Solutions, I was checking ${location.pathname}${
      website.trim() ? ` (${website.trim()})` : ""
    } and wanted a quick quote & callback.`
  );
  const waHref = site.whatsapp
    ? `https://wa.me/${site.whatsapp.replace(/[^+\d]/g, "")}?text=${waText}`
    : "";

  const close = (method: string) => {
    setOpen(false);
    pushDL("exit_intent_dismiss", { method });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name.trim() || !phone.trim()) {
      setError("Please enter your name and WhatsApp/phone number.");
      return;
    }

    setSubmitting(true);
    try {
      const recaptcha = await getRecaptchaToken("exit");
      const res = await fetch("/api/exit-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          recaptcha,
          name: name.trim(),
          phone: phone.trim(),
          website: website.trim(),
          page_path: location.pathname,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data?.ok) {
        throw new Error(data?.error || "Could not submit right now.");
      }

      setSubmitted(true);
      pushDL("exit_intent_lead_submit", { has_website: Boolean(website.trim()) });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Submission failed.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm transition-opacity duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="exit-h"
      onClick={() => close("backdrop")}
    >
      <div
        className="relative w-full max-w-lg animate-[fade-slide_0.28s_cubic-bezier(0.22,1,0.36,1)] rounded-3xl border border-line/90 bg-ink p-7 shadow-[0_30px_90px_-20px_rgba(11,16,32,0.55)] sm:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => close("close_btn")}
          aria-label="Close"
          className="absolute right-5 top-5 flex h-8 w-8 items-center justify-center rounded-full border border-line/70 text-lg leading-none text-mute transition hover:border-gold/50 hover:text-bone"
        >
          ×
        </button>

        {submitted ? (
          <div className="py-4 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-xl text-emerald-500">
              ✓
            </div>
            <h2
              id="exit-h"
              className="mt-4 font-display text-3xl tracking-tight"
            >
              Got it — we&apos;ll reach out shortly.
            </h2>
            <p className="mt-2 text-sm text-bone/70">
              Your details are saved. Need it even faster? Message or call us
              directly.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
              {waHref && (
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => pushDL("exit_intent_click", { cta: "whatsapp_after_submit" })}
                  className="inline-flex items-center gap-2 rounded-full bg-[#1FA855] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#19944B]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>
              )}
              {telHref && (
                <a
                  href={telHref}
                  onClick={() => pushDL("exit_intent_click", { cta: "call_after_submit" })}
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
                >
                  <PhoneIcon className="h-4 w-4" />
                  <span>Call now</span>
                </a>
              )}
              <button
                type="button"
                onClick={() => close("done")}
                className="btn"
              >
                Back to page
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-emerald-500">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500 motion-reduce:animate-none" />
              Before you go
            </div>

            <h2
              id="exit-h"
              className="mt-4 font-display text-3xl leading-[1.12] tracking-tight sm:text-4xl"
            >
              Want a <span className="text-gradient">fixed quote</span> &amp;
              callback?
            </h2>

            <p className="mt-2.5 text-sm leading-6 text-bone/70">
              Drop your details below, or jump straight to WhatsApp or a live
              call.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-3">
              <div>
                <label htmlFor="exit-name" className="sr-only">
                  Your name
                </label>
                <input
                  id="exit-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name *"
                  className="w-full rounded-xl border border-line bg-coal/50 px-4 py-3 text-sm text-bone placeholder:text-mute focus:border-gold focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="exit-phone" className="sr-only">
                  Phone or WhatsApp number
                </label>
                <input
                  id="exit-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone or WhatsApp number *"
                  className="w-full rounded-xl border border-line bg-coal/50 px-4 py-3 text-sm text-bone placeholder:text-mute focus:border-gold focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="exit-website" className="sr-only">
                  Website URL (optional)
                </label>
                <input
                  id="exit-website"
                  type="url"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  placeholder="Website or store URL (optional)"
                  className="w-full rounded-xl border border-line bg-coal/50 px-4 py-3 text-sm text-bone placeholder:text-mute focus:border-gold focus:outline-none"
                />
              </div>

              {error && (
                <p className="text-xs font-medium text-red-400">{error}</p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="btn btn-solid w-full justify-center !py-3.5 disabled:opacity-60"
              >
                {submitting ? "Sending..." : "Request callback →"}
              </button>
            </form>

            {(waHref || telHref) && (
              <div className="mt-4 grid grid-cols-1 gap-2.5 border-t border-line/70 pt-4 sm:grid-cols-2">
                {waHref && (
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      setOpen(false);
                      pushDL("exit_intent_click", { cta: "whatsapp" });
                    }}
                    className="flex items-center justify-center gap-2 rounded-xl bg-[#1FA855] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#19944B] active:scale-[0.98]"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>WhatsApp</span>
                  </a>
                )}
                {telHref && (
                  <a
                    href={telHref}
                    onClick={() => {
                      setOpen(false);
                      pushDL("exit_intent_click", { cta: "call_now" });
                    }}
                    className="flex items-center justify-center gap-2 rounded-xl border border-emerald-600/35 bg-emerald-600/15 px-4 py-2.5 text-sm font-semibold text-emerald-500 transition hover:bg-emerald-600 hover:text-white active:scale-[0.98]"
                  >
                    <PhoneIcon className="h-4 w-4"/>
                    <span>Call now</span>
                  </a>
                )}
              </div>
            )}

            <p className="mt-4 font-mono text-[10px] text-mute">
              // Fixed quote · No lock-in · Reply within 1 business day
            </p>
          </>
        )}
      </div>
    </div>
  );
}