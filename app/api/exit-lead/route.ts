import { NextResponse } from "next/server";
import { verifyRecaptcha } from "@/lib/recaptcha";

const hits = new Map<string, number[]>();
const limited = (ip: string) => { const n = Date.now(), a = (hits.get(ip) || []).filter((t) => n - t < 60_000); a.push(n); hits.set(ip, a); return a.length > 3; };
const clean = (v: unknown, n = 200) => { const s = String(v ?? "").trim().slice(0, n); return /^[=+\-@]/.test(s) ? "'" + s : s; };

export async function POST(req: Request) {
  const url = process.env.GOOGLE_SCRIPT_URL;
  if (!url) return NextResponse.json({ ok: false, error: "Lead capture is not configured." }, { status: 500 });
  if (limited(req.headers.get("x-forwarded-for")?.split(",")[0] || "unknown")) return NextResponse.json({ ok: false, error: "Too many attempts. Try again in a minute." }, { status: 429 });
  try {
    const b = await req.json();
    if (!(await verifyRecaptcha(b.recaptcha, "exit"))) return NextResponse.json({ ok: false, error: "Verification failed. Please try again." }, { status: 403 });
    const name = clean(b.name, 120), phone = clean(b.phone, 40);
    if (!name || phone.replace(/\D/g, "").length < 7) return NextResponse.json({ ok: false, error: "Name and a valid phone number are required." }, { status: 400 });
    const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, cache: "no-store", signal: AbortSignal.timeout(12000),
      body: JSON.stringify({ secret: process.env.GOOGLE_SCRIPT_SECRET || "", name, phone, message: `Website: ${clean(b.website) || "-"}`, page: clean(b.page_path), source: "exit_intent_modal", date: new Date().toISOString() }) });
    const j = await r.json().catch(() => null);
    if (j?.ok !== true) { console.error("[exit-lead] not saved", j); return NextResponse.json({ ok: false, error: "Could not save. Please WhatsApp or call us." }, { status: 502 }); }
    return NextResponse.json({ ok: true });
  } catch { return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 }); }
}
