"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { finishLead } from "@/lib/leadClient";
import { budgets, timelines } from "@/lib/serviceExtras";
import { Field, Select, More } from "./FormFields";
import { getRecaptchaToken, warmRecaptcha, recaptchaEnabled } from "@/lib/recaptchaClient";

type Extra = { name: string; label: string; options: string[] };
type Props = { compact?: boolean; service?: string; serviceSlug?: string; extras?: Extra[]; serviceOptions?: string[] };

const opts = (list: string[]) => list.map((o) => ({ v: o, t: o }));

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
        <div className="frame p-6 md:p-10">
          <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold text-2xl text-gold">✓</span>
          <p className="mt-6 font-display text-3xl ">Got it. <span className="text-gradient">We’ll reply within one working day.</span></p>
          <p className="mt-3 text-bone/60">Straight answer on scope, timeline and price. No sales script.</p>
        </div>
      ) : (
        <form onSubmit={submit} onFocusCapture={warmRecaptcha} className="space-y-2.5 md:space-y-3">
          <input name="company_website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" aria-label="Leave this field empty" />
          <div className="grid grid-cols-2 gap-3">
            <Field name="name" label="Your name" autoComplete="name" required />
            <Field name="phone" label="Phone / WhatsApp" type="tel" autoComplete="tel" />
          </div>
          <div className={serviceOptions ? "grid gap-3 sm:grid-cols-2" : ""}>
            <Field name="email" label="Email" type="email" autoComplete="email" required />
            {serviceOptions && <Select label="What do you need?" options={opts(serviceOptions)} value={svc} onChange={setSvc} />}
          </div>
          <Field name="message" area label={compact ? "What are you building?" : "Your project, in short"} required />
          {(!compact || extras.length > 0) && (
            <More>
              {!compact && <Field name="company" label="Company" autoComplete="organization" />}
              {extras.map((x) => <Select key={x.name} label={x.label} options={opts(x.options)} value={picked[x.name] || ""} onChange={(v) => setPicked((p) => ({ ...p, [x.name]: v }))} />)}
              {!compact && <Select label="Budget" options={opts(budgets)} value={budget} onChange={setBudget} />}
              {!compact && <Select label="Timeline" options={opts(timelines)} value={timeline} onChange={setTimeline} />}
            </More>
          )}
          <button disabled={state === "sending"} className="btn btn-solid w-full justify-center disabled:opacity-50">{state === "sending" ? "Sending…" : <>Send enquiry <span className="arr">→</span></>}</button>
          <p className="text-center text-xs text-mute">We reply within one working day.</p>
          {recaptchaEnabled && <p className="text-center text-[11px] leading-4 text-mute">Protected by reCAPTCHA. Google’s <a className="underline" href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Privacy Policy</a> and <a className="underline" href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer">Terms</a> apply.</p>}
          {state === "error" && <p className="text-sm text-red-600" role="alert">Something broke. Please email us directly.</p>}
        </form>
      )}
    </>
  );
}
