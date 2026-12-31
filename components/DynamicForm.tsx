"use client";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { finishLead } from "@/lib/leadClient";
import { services } from "@/lib/services";
import { subsOf } from "@/lib/subServices";
import { extras, budgets, timelines } from "@/lib/serviceExtras";
import { site } from "@/lib/site";
import { Field, Select, More } from "./FormFields";
import { getRecaptchaToken, warmRecaptcha, recaptchaEnabled } from "@/lib/recaptchaClient";

type Props = { initialService?: string; initialSub?: string; onDone?: () => void; compact?: boolean };
const contactPrefs = ["WhatsApp", "Phone call", "Email"];

const opts = (list: string[]) => list.map((o) => ({ v: o, t: o }));

/** Fields appear and change as the person answers: service → part of service → service-specific questions → budget → contact preference. */
export default function DynamicForm({ initialService = "", initialSub = "", onDone }: Props) {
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
    <form onSubmit={submit} onFocusCapture={warmRecaptcha} noValidate className="space-y-2.5 md:space-y-3">
      <input id="hp_field" name="company_website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" aria-label="Leave this field empty" />
      <Select label="What do you need?" placeholder="Not sure yet" options={services.map((s) => ({ v: s.slug, t: s.title }))} value={slug} onChange={(v) => { setSvc(v ? [v] : []); setSubs([]); setAns({}); }} />
      <div className="grid grid-cols-2 gap-3">
        <Field name="name" label="Your name" autoComplete="name" value={f.name} onChange={set("name")} error={err.name} required />
        <Field name="phone" label={needPhone ? "Phone / WhatsApp" : "Phone"} type="tel" autoComplete="tel" value={f.phone} onChange={set("phone")} error={err.phone} required={needPhone} />
      </div>
      <div className="grid grid-cols-5 gap-3">
        <Field className="col-span-3" name="email" label="Email" type="email" autoComplete="email" value={f.email} onChange={set("email")} error={err.email} required />
        <Select className="col-span-2" label="Reach me on" placeholder="Any" options={opts(contactPrefs)} value={pref[0] || ""} onChange={(v) => setPref(v ? [v] : [])} />
      </div>
      <Field name="message" label={msgLabel} value={f.message} onChange={set("message")} error={err.message} required area />
      <More>
        <Field name="company" label="Company" autoComplete="organization" value={f.company} onChange={set("company")} />
        {subList.length > 0 && <Select key={"sub" + slug} label="Which part?" options={subList.map((s) => ({ v: s.slug, t: s.title }))} value={subs[0] || ""} onChange={(v) => setSubs(v ? [v] : [])} />}
        {qs.map((q) => <Select key={slug + q.name} label={q.label} options={opts(q.options)} value={ans[q.name]?.[0] || ""} onChange={(v) => setAns((p) => ({ ...p, [q.name]: v ? [v] : [] }))} />)}
        <Select label="Budget" options={opts(budgets)} value={budget[0] || ""} onChange={(v) => setBudget(v ? [v] : [])} />
        <Select label="Timeline" options={opts(timelines)} value={timeline[0] || ""} onChange={(v) => setTimeline(v ? [v] : [])} />
      </More>
      <button disabled={state === "sending"} className="btn btn-solid w-full justify-center disabled:opacity-50">{state === "sending" ? "Sending…" : <>Send enquiry <span className="arr">→</span></>}</button>
      <p className="text-center text-xs text-mute">We reply within one working day.</p>
      {recaptchaEnabled && <p className="text-center text-[11px] leading-4 text-mute">Protected by reCAPTCHA. Google’s <a className="underline" href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Privacy Policy</a> and <a className="underline" href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer">Terms</a> apply.</p>}
      {state === "error" && <p role="alert" className="text-sm text-red-600">Something went wrong. Please try again or email {site.email}.</p>}
    </form>
  );
}
