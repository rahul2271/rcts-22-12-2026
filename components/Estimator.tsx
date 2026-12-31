"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { base, countries, sizeFactor, sizes, types } from "@/lib/estimate";
import { getRecaptchaToken } from "@/lib/recaptchaClient";
import { finishLead } from "@/lib/leadClient";

const box = "w-full rounded-xl border border-line bg-transparent px-4 py-3";
export default function Estimator() {
  const router = useRouter();
  const [country, setCountry] = useState<keyof typeof countries | "">("");
  const [type, setType] = useState(0);
  const [size, setSize] = useState(0);
  const [state, setState] = useState<"idle" | "sending" | "error">("idle");
  const [cur, locale] = country ? countries[country] : countries.India;
  const from = (base[cur]?.[type] || 0) * sizeFactor[size];
  const money = (n: number) => new Intl.NumberFormat(locale, { style: "currency", currency: cur, maximumFractionDigits: 0 }).format(n);

  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setState("sending");
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    try {
      const recaptcha = await getRecaptchaToken("lead");
      const r = await fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...f, recaptcha, service: types[type], page: "/estimate", message: `Estimate request. Country: ${country}. Project: ${types[type]}. Size: ${sizes[size]}.` }) });
      if (!r.ok) return setState("error");
      finishLead({ name: f.name, service: types[type], email: f.email, phone: f.phone }, (u) => router.push(u));
    } catch { setState("error"); }
  }
  const options = (list: string[], value: number, set: (n: number) => void) => (
    <div className="flex flex-wrap gap-3">{list.map((t, i) => <button type="button" key={t} aria-pressed={value === i} onClick={() => set(i)} className={value === i ? "btn btn-solid" : "btn"}>{t}</button>)}</div>
  );
  return (
    <div className="grid gap-8">
      <label className="grid gap-2">Your country
        <select className={box} value={country} onChange={(e) => setCountry(e.target.value as keyof typeof countries)}>
          <option value="" disabled>Select country</option>{Object.keys(countries).map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </label>
      {country && <>
        {options(types, type, setType)}
        {options(sizes, size, setSize)}
        <p className="font-display text-3xl" aria-live="polite">{from ? `Starting around ${money(from)}` : "We will send your written quote."}</p>
        <form onSubmit={send} className="grid gap-4">
          <input name="name" required placeholder="Name" aria-label="Name" className={box} />
          <input name="email" type="email" required placeholder="Email" aria-label="Email" className={box} />
          <input name="phone" type="tel" placeholder="Phone / WhatsApp" aria-label="Phone" className={box} />
          <input name="company_website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
          <button disabled={state === "sending"} className="btn btn-solid">{state === "sending" ? "Sending…" : "Get my quote →"}</button>
          {state === "error" && <p role="alert">Could not send. Please try again or WhatsApp us.</p>}
        </form>
      </>}
    </div>
  );
}
