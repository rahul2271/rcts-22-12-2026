"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { finishLead } from "@/lib/leadClient";
import Reveal from "./Reveal";
import { getRecaptchaToken, warmRecaptcha } from "@/lib/recaptchaClient";

type Check = { id: string; label: string; status: "pass" | "warn" | "fail"; detail: string; tip: string };
type Result = { url: string; host: string; score: number; checks: Check[] };
const icon = { pass: "✓", warn: "!", fail: "✕" } as const;
const tone = { pass: "text-emerald-700 border-emerald-700/30", warn: "text-amber-700 border-amber-700/30", fail: "text-red-600 border-red-600/30" } as const;

function Ring({ score }: { score: number }) {
  const r = 54, c = 2 * Math.PI * r, col = score >= 80 ? "#047857" : score >= 55 ? "#B45309" : "#DC2626";
  return (
    <svg viewBox="0 0 140 140" className="h-40 w-40" role="img" aria-label={`Score ${score} out of 100`}>
      <circle cx="70" cy="70" r={r} fill="none" stroke="#E3E7F3" strokeWidth="8" />
      <circle cx="70" cy="70" r={r} fill="none" stroke={col} strokeWidth="8" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c - (c * score) / 100} transform="rotate(-90 70 70)" />
      <text x="70" y="78" textAnchor="middle" fontSize="34" fontFamily="Georgia, serif" fill="#111">{score}</text>
    </svg>
  );
}

export default function AuditTool() {
  const router = useRouter();
  const [url, setUrl] = useState(""), [busy, setBusy] = useState(false), [err, setErr] = useState(""), [res, setRes] = useState<Result | null>(null);
  const [lead, setLead] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function run(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setErr(""); setRes(null); setLead("idle");
    try {
      const recaptcha = await getRecaptchaToken("audit");
      const r = await fetch("/api/audit", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ url, recaptcha }) });
      const j = await r.json();
      if (!r.ok) setErr(j.error || "Something went wrong."); else { setRes(j); (window as any).dataLayer?.push({ event: "audit_run", host: j.host, score: j.score }); }
    } catch { setErr("Network error. Try again."); }
    setBusy(false);
  }
  async function sendLead(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); if (!res) return; setLead("sending");
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const fails = res.checks.filter((c) => c.status !== "pass").map((c) => c.label).join(", ");
    const recaptcha = await getRecaptchaToken("lead");
    const payload = { ...f, recaptcha, service: "Free audit", details: `Site: ${res.host} | Score: ${res.score}/100 | Issues: ${fails}`.slice(0, 390), message: f.message || "Requested the full audit and fix plan.", page: "/audit" };
    try { const r = await fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) }); if (r.ok) { setLead("done"); finishLead({ name: f.name, service: "Free website audit", slug: "audit", phone: f.phone, email: f.email }, (u) => router.push(u)); } else setLead("error"); } catch { setLead("error"); }
  }
  const field = "w-full border-b border-line bg-transparent py-3 outline-none transition-colors focus:border-gold";
  const issues = res ? res.checks.filter((c) => c.status !== "pass") : [];
  return (
    <div>
      <form onSubmit={run} onFocusCapture={warmRecaptcha} className="flex flex-col gap-4 sm:flex-row">
        <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="yourwebsite.com" aria-label="Website address" inputMode="url" autoCapitalize="none" className="w-full rounded-full border border-line bg-ink px-6 py-4 outline-none transition-colors focus:border-bone" />
        <button disabled={busy || !url.trim()} className="btn btn-solid shrink-0 justify-center disabled:opacity-50">{busy ? "Checking…" : <>Check my site <span className="arr">→</span></>}</button>
      </form>
      {err && <p role="alert" className="mt-4 text-sm text-red-600">{err}</p>}
      {busy && <p className="mt-6 text-sm text-mute">Reading your page. This takes a few seconds.</p>}
      {res && (
        <div className="mt-14">
          <div className="grid items-center gap-10 rounded-3xl border border-line p-8 md:grid-cols-12 md:p-12">
            <div className="flex items-center gap-8 md:col-span-5"><Ring score={res.score} /><div><p className="eyebrow">Score</p><p className="mt-2 font-display text-2xl">{res.host}</p><p className="mt-1 text-sm text-mute">{res.checks.filter((c) => c.status === "pass").length} of {res.checks.length} checks passed</p></div></div>
            <p className="leading-7 text-bone/70 md:col-span-7">{res.score >= 80 ? "Solid foundations. The gains now come from content, speed and conversion work." : res.score >= 55 ? "Decent base with clear gaps. Fixing the items below would likely help your visibility and enquiries." : "Real problems here. Several basics are missing, and they are likely costing you traffic and enquiries."} This is a quick on-page check, not a full audit.</p>
          </div>
          <ul className="mt-8 divide-y divide-line border-y border-line">
            {res.checks.map((c, i) => (
              <Reveal key={c.id} delay={i * 25}><li className="grid gap-3 py-5 md:grid-cols-12 md:items-start">
                <span className={`flex h-7 w-7 items-center justify-center rounded-full border text-sm ${tone[c.status]}`}>{icon[c.status]}</span>
                <div className="md:col-span-5 md:-ml-24"><p className="font-display text-xl">{c.label}</p><p className="mt-1 text-sm text-mute">{c.detail}</p></div>
                {c.status !== "pass" && <p className="text-sm leading-6 text-bone/70 md:col-span-6"><span className="text-gold">Fix: </span>{c.tip}</p>}
              </li></Reveal>
            ))}
          </ul>
          <div className="on-dark mt-14 rounded-3xl bg-bone p-8 text-ink md:p-12">
            {lead === "done" ? (<><p className="font-display text-3xl">Thanks. <span className="text-gradient">We’ll send your fix plan within one working day.</span></p></>) : (
              <div className="grid gap-10 md:grid-cols-12">
                <div className="md:col-span-5"><p className="text-[11px] uppercase tracking-[0.28em] text-[#A5B4FC]">Next step</p><p className="mt-3 font-display text-3xl leading-tight">Want the full fix plan{issues.length ? ` for the ${issues.length} issue${issues.length > 1 ? "s" : ""} above` : ""}?</p><p className="mt-4 text-sm leading-6 text-ink/65">A human reviews your site and sends a prioritised plan covering speed, SEO and conversion. Free, no obligation.</p></div>
                <form onSubmit={sendLead} className="space-y-5 md:col-span-7">
                  <input name="company_website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden aria-label="Leave this field empty" />
                  <div className="grid gap-5 sm:grid-cols-2"><input name="name" required placeholder="Your name" className={field + " border-ink/20 placeholder:text-ink/40"} /><input name="phone" placeholder="Phone / WhatsApp" className={field + " border-ink/20 placeholder:text-ink/40"} /></div>
                  <input name="email" type="email" required placeholder="Email" className={field + " border-ink/20 placeholder:text-ink/40"} />
                  <button disabled={lead === "sending"} className="btn !border-ink !bg-ink !text-bone hover:!border-[#A5B4FC] hover:!text-[#A5B4FC] disabled:opacity-50">{lead === "sending" ? "Sending…" : <>Send me the plan <span className="arr">→</span></>}</button>
                  {lead === "error" && <p role="alert" className="text-sm text-red-600">Something broke. Please email us directly.</p>}
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
