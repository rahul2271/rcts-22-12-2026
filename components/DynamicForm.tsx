"use client";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { finishLead } from "@/lib/leadClient";
import { services } from "@/lib/services";
import { subsOf } from "@/lib/subServices";
import { extras, budgets, timelines } from "@/lib/serviceExtras";
import { site } from "@/lib/site";
import { getRecaptchaToken, warmRecaptcha, recaptchaEnabled } from "@/lib/recaptchaClient";

type Props = { initialService?: string; initialSub?: string; onDone?: () => void; compact?: boolean };
const contactPrefs = ["WhatsApp", "Phone call", "Email"];

function Chips({ label, hint, options, value, onChange, multi = false }: { label: string; hint?: string; options: { v: string; t: string }[]; value: string[]; onChange: (v: string[]) => void; multi?: boolean }) {
  const toggle = (v: string) => onChange(multi ? (value.includes(v) ? value.filter((x) => x !== v) : [...value, v]) : value[0] === v ? [] : [v]);
  return (
    <fieldset className="fade-swap">
      <legend className="mb-1 text-sm font-medium">{label}</legend>{hint && <p className="mb-3 text-xs text-mute">{hint}</p>}
      <div className="flex flex-wrap gap-2" role={multi ? "group" : "radiogroup"} aria-label={label}>
        {options.map((o) => <button key={o.v} type="button" role={multi ? "checkbox" : "radio"} aria-checked={value.includes(o.v)} onClick={() => toggle(o.v)} className="chip">{o.t}</button>)}
      </div>
    </fieldset>
  );
}
function Field({ id, label, type = "text", value, onChange, error, required, area }: { id: string; label: string; type?: string; value: string; onChange: (v: string) => void; error?: string; required?: boolean; area?: boolean }) {
  const cls = `peer w-full border-b bg-transparent pb-2 pt-6 outline-none transition-colors focus:border-gold ${error ? "border-red-500" : "border-line"}`;
  const lab = "pointer-events-none absolute left-0 top-5 text-sm text-mute transition-all peer-focus:top-0 peer-focus:text-[10px] peer-focus:uppercase peer-focus:tracking-[0.2em] peer-focus:text-gold peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:tracking-[0.2em]";
  return (
    <div>
      <label className="relative block">
        {area ? <textarea id={id} name={id} value={value} onChange={(e) => onChange(e.target.value)} rows={3} placeholder=" " aria-invalid={!!error} className={cls + " resize-none"} /> : <input id={id} name={id} type={type} value={value} onChange={(e) => onChange(e.target.value)} placeholder=" " aria-invalid={!!error} className={cls} />}
        <span className={lab}>{label}{required ? " *" : ""}</span>
      </label>
      {error && <p role="alert" className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}

/** Fields appear and change as the person answers: service → part of service → service-specific questions → budget → contact preference. */
export default function DynamicForm({ initialService = "", initialSub = "", onDone, compact }: Props) {
  const router = useRouter();
  const [svc, setSvc] = useState<string[]>(initialService ? [initialService] : []);
  const [subs, setSubs] = useState<string[]>(initialSub ? [initialSub] : []);
  const [ans, setAns] = useState<Record<string, string[]>>({});
  const [budget, setBudget] = useState<string[]>([]), [timeline, setTimeline] = useState<string[]>([]), [pref, setPref] = useState<string[]>([]);
  const [f, setF] = useState({ name: "", company: "", email: "", phone: "", message: "" });
  const [err, setErr] = useState<Record<string, string>>({}); const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const set = (k: keyof typeof f) => (v: string) => setF((p) => ({ ...p, [k]: v }));
  const slug = svc[0] || ""; const service = services.find((s) => s.slug === slug); const subList = useMemo(() => (slug ? subsOf(slug) : []), [slug]);
  const qs = slug ? extras[slug]?.fields || [] : [];
  const needPhone = pref[0] === "WhatsApp" || pref[0] === "Phone call";
  const subTitles = subList.filter((s) => subs.includes(s.slug)).map((s) => s.title);
  const msgLabel = subTitles.length ? `Tell us about your ${subTitles[0].toLowerCase()} project` : service ? `Tell us about your ${service.title.toLowerCase()} project` : "What do you want to achieve?";

  function validate() {
    const e: Record<string, string> = {};
    if (f.name.trim().length < 2) e.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = "Enter a valid email.";
    if (needPhone && f.phone.replace(/\D/g, "").length < 8) e.phone = `A phone number is needed for ${pref[0] === "WhatsApp" ? "WhatsApp" : "a call"}.`;
    if (f.message.trim().length < 5) e.message = "Tell us a little about what you need.";
    setErr(e); return Object.keys(e).length === 0;
  }
  async function submit(ev: React.FormEvent) {
    ev.preventDefault(); if (!validate()) return; setState("sending");
    const details = [...qs.map((q) => (ans[q.name]?.[0] ? `${q.label}: ${ans[q.name][0]}` : "")).filter(Boolean), pref[0] ? `Contact via: ${pref[0]}` : ""].filter(Boolean).join(" | ");
    const recaptcha = await getRecaptchaToken("lead");
    const payload = { ...f, recaptcha, service: service ? `${service.title}${subTitles.length ? " / " + subTitles.join(", ") : ""}` : "Not sure yet", budget: budget[0] || "", timeline: timeline[0] || "", details, page: window.location.pathname, referrer: document.referrer, company_website: (document.getElementById("hp_field") as HTMLInputElement)?.value || "" };
    try {
      const r = await fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      if (r.ok) { setState("done"); finishLead({ name: f.name, service: payload.service, slug, pref: pref[0], phone: f.phone, email: f.email }, (u) => router.push(u)); } else setState("error");
    } catch { setState("error"); }
  }

  if (state === "done") return (
    <div className="py-6 text-center">
      <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold text-2xl text-gold">✓</span>
      <p className="mt-5 font-display text-3xl font-semibold">Got it, {f.name.split(" ")[0] || "thanks"}.</p>
      <p className="mx-auto mt-3 max-w-sm leading-7 text-bone/65">We will reply within one working day{pref[0] ? ` on ${pref[0] === "Email" ? "email" : pref[0]}` : ""} with a straight answer on scope, timeline and price.</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">{site.booking && <a href={site.booking} target="_blank" rel="noopener noreferrer" className="btn btn-solid">Book a call now ↗</a>}{onDone && <button onClick={onDone} className="btn">Close</button>}</div>
    </div>
  );
  return (
    <form onSubmit={submit} onFocusCapture={warmRecaptcha} noValidate className="space-y-7">
      <input id="hp_field" name="company_website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" aria-label="Leave this field empty" />
      <Chips label="What do you need?" hint="Pick one. The form adapts to your choice." options={[...services.map((s) => ({ v: s.slug, t: s.title })), { v: "", t: "Not sure yet" }].filter((o) => o.v !== "")} value={svc} onChange={(v) => { setSvc(v); setSubs([]); setAns({}); }} />
      {subList.length > 0 && <Chips key={"sub" + slug} label={`Which part of ${service!.title}?`} hint="Optional. Select any that apply." multi options={subList.map((s) => ({ v: s.slug, t: s.title }))} value={subs} onChange={setSubs} />}
      {qs.map((q) => <Chips key={slug + q.name} label={q.label} options={q.options.map((o) => ({ v: o, t: o }))} value={ans[q.name] || []} onChange={(v) => setAns((p) => ({ ...p, [q.name]: v }))} />)}
      {(svc.length > 0 || !compact) && <><Chips label="Budget" hint="An honest range helps us tell you what is realistic." options={budgets.map((b) => ({ v: b, t: b }))} value={budget} onChange={setBudget} /><Chips label="Timeline" options={timelines.map((b) => ({ v: b, t: b }))} value={timeline} onChange={setTimeline} /></>}
      <div className="grid gap-6 sm:grid-cols-2"><Field id="name" label="Your name" value={f.name} onChange={set("name")} error={err.name} required /><Field id="company" label="Company" value={f.company} onChange={set("company")} /></div>
      <Chips label="How should we reach you?" options={contactPrefs.map((c) => ({ v: c, t: c }))} value={pref} onChange={setPref} />
      <div className="grid gap-6 sm:grid-cols-2"><Field id="email" label="Email" type="email" value={f.email} onChange={set("email")} error={err.email} required /><Field id="phone" label={needPhone ? "Phone / WhatsApp" : "Phone (optional)"} type="tel" value={f.phone} onChange={set("phone")} error={err.phone} required={needPhone} /></div>
      <Field id="message" label={msgLabel} value={f.message} onChange={set("message")} error={err.message} required area />
      <div className="flex flex-wrap items-center gap-4"><button disabled={state === "sending"} className="btn btn-solid disabled:opacity-50">{state === "sending" ? "Sending…" : <>Send enquiry <span className="arr">→</span></>}</button><p className="text-xs text-mute">We reply within one working day.</p></div>
      {recaptchaEnabled && <p className="text-[11px] leading-5 text-mute">Protected by reCAPTCHA. Google’s <a className="underline" href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Privacy Policy</a> and <a className="underline" href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer">Terms</a> apply.</p>}
      {state === "error" && <p role="alert" className="text-sm text-red-600">Something went wrong. Please try again or email {site.email}.</p>}
    </form>
  );
}
