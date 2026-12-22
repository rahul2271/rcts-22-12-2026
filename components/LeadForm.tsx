"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { finishLead } from "@/lib/leadClient";
import { budgets, timelines } from "@/lib/serviceExtras";
import { getRecaptchaToken, warmRecaptcha, recaptchaEnabled } from "@/lib/recaptchaClient";

type Extra = { name: string; label: string; options: string[] };
type Props = { compact?: boolean; service?: string; serviceSlug?: string; extras?: Extra[]; serviceOptions?: string[] };

function Field({ name, label, type = "text", required, area }: { name: string; label: string; type?: string; required?: boolean; area?: boolean }) {
  const cls = "peer w-full bg-transparent border-b border-line pt-6 pb-2 outline-none transition-colors focus:border-gold";
  const lab = "pointer-events-none absolute left-0 top-5 text-sm text-mute transition-all duration-300 peer-focus:top-0 peer-focus:text-[10px] peer-focus:uppercase peer-focus:tracking-[0.2em] peer-focus:text-gold peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:tracking-[0.2em]";
  return (
    <label className="relative block">
      {area ? <textarea name={name} required={required} rows={4} placeholder=" " className={cls + " resize-none"} /> : <input name={name} type={type} required={required} placeholder=" " className={cls} />}
      <span className={lab}>{label}{required ? " *" : ""}</span>
    </label>
  );
}
function Chips({ label, options, value, onChange }: { label: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <fieldset>
      <legend className="mb-3 text-[10px] uppercase tracking-[0.2em] text-mute">{label}</legend>
      <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={label}>
        {options.map((o) => <button type="button" role="radio" aria-checked={value === o} key={o} className="chip" onClick={() => onChange(value === o ? "" : o)}>{o}</button>)}
      </div>
    </fieldset>
  );
}

export default function LeadForm({ compact, service, serviceSlug, extras = [], serviceOptions }: Props) {
  const router = useRouter();
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [budget, setBudget] = useState(""), [timeline, setTimeline] = useState("");
  const [picked, setPicked] = useState<Record<string, string>>({});
  const [svc, setSvc] = useState(service || "");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setState("sending");
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const details = extras.map((x) => (picked[x.name] ? `${x.label}: ${picked[x.name]}` : "")).filter(Boolean).join(" | ");
    const recaptcha = await getRecaptchaToken("lead");
    const payload = { ...f, recaptcha, service: svc || service || "General", budget, timeline, details, page: window.location.pathname, referrer: document.referrer };
    try {
      const r = await fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      if (r.ok) { setState("done"); finishLead({ name: f.name, service: payload.service, slug: serviceSlug, phone: f.phone, email: f.email }, (u) => router.push(u)); } else setState("error");
    } catch { setState("error"); }
  }

  return (
    <>
      {state === "done" ? (
        <div className="frame p-10">
          <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold text-2xl text-gold">✓</span>
          <p className="mt-6 font-display text-3xl ">Got it. <span className="text-gradient">We’ll reply within one working day.</span></p>
          <p className="mt-3 text-bone/60">Straight answer on scope, timeline and price. No sales script.</p>
        </div>
      ) : (
        <form onSubmit={submit} onFocusCapture={warmRecaptcha} className="space-y-8">
          <input name="company_website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" aria-label="Leave this field empty" />
          <div className="grid gap-8 sm:grid-cols-2"><Field name="name" label="Your name" required />{compact ? <Field name="phone" label="Phone / WhatsApp" type="tel" /> : <Field name="company" label="Company" />}</div>
          {compact ? <Field name="email" label="Email" type="email" required /> : <div className="grid gap-8 sm:grid-cols-2"><Field name="email" label="Email" type="email" required /><Field name="phone" label="Phone / WhatsApp" type="tel" /></div>}
          {serviceOptions && <Chips label="What do you need?" options={serviceOptions} value={svc} onChange={setSvc} />}
          {extras.map((x) => <Chips key={x.name} label={x.label} options={x.options} value={picked[x.name] || ""} onChange={(v) => setPicked((p) => ({ ...p, [x.name]: v }))} />)}
          {!compact && <Chips label="Budget" options={budgets} value={budget} onChange={setBudget} />}
          {!compact && <Chips label="Timeline" options={timelines} value={timeline} onChange={setTimeline} />}
          <Field name="message" area label={compact ? "What are you building?" : service ? `Tell us about your ${service.toLowerCase()} project` : "Tell us straight what you want to achieve"} required />
          <div className="flex flex-wrap items-center gap-6">
            <button disabled={state === "sending"} className="btn btn-solid disabled:opacity-50">{state === "sending" ? "Sending…" : <>Send enquiry <span className="arr">→</span></>}</button>
            <p className="text-xs text-mute">We reply within one working day.</p>
          {recaptchaEnabled && <p className="basis-full text-[11px] leading-5 text-mute">Protected by reCAPTCHA. Google’s <a className="underline" href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Privacy Policy</a> and <a className="underline" href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer">Terms</a> apply.</p>}
          </div>
          {state === "error" && <p className="text-sm text-red-600" role="alert">Something broke. Please email us directly.</p>}
        </form>
      )}
    </>
  );
}
