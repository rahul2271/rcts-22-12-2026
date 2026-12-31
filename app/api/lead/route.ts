import { NextResponse } from "next/server";
import { verifyRecaptcha } from "@/lib/recaptcha";

const hits = new Map<string, number[]>();
const limited = (ip: string) => { const now = Date.now(), arr = (hits.get(ip) || []).filter((t) => now - t < 60_000); arr.push(now); hits.set(ip, arr); return arr.length > 5; };
// Stop spreadsheet formula injection (=, +, -, @ at the start of a cell)
const clean = (v: unknown, n = 2000) => { const s = String(v ?? "").trim().slice(0, n); return /^[=+\-@]/.test(s) ? "'" + s : s; };
const timeout = (ms: number) => { const c = new AbortController(); setTimeout(() => c.abort(), ms); return c.signal; };

/** Google Apps Script web app. It answers JSON {ok:true}. Errors come back as HTML with status 200, so we parse the body. */
async function sendToAppsScript(url: string, row: Record<string, string>) {
  const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ secret: process.env.GOOGLE_SCRIPT_SECRET || "", ...row }), redirect: "follow", signal: timeout(12000) });
  try { return (JSON.parse(await r.text()) as { ok?: boolean }).ok === true; } catch { return false; }
}
async function sendToSheetDB(url: string, row: Record<string, string>) {
  const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ data: [row] }), signal: timeout(12000) });
  return r.ok;
}

export async function POST(req: Request) {
  try {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0] || "unknown";
    if (limited(ip)) return NextResponse.json({ ok: false }, { status: 429 });
    const b = await req.json();
    if (b.company_website) return NextResponse.json({ ok: true }); // honeypot
    if (!(await verifyRecaptcha(b.recaptcha, "lead"))) return NextResponse.json({ ok: false, error: "captcha" }, { status: 403 });
    const row = {
      name: clean(b.name, 120), company: clean(b.company, 120), email: clean(b.email, 160), phone: clean(b.phone, 40),
      service: clean(b.service, 160), budget: clean(b.budget, 40), timeline: clean(b.timeline, 40), details: clean(b.details, 500),
      message: clean(b.message), page: clean(b.page, 200), referrer: clean(b.referrer, 300), source: "rctechsolutions.com", date: new Date().toISOString(),
    };
    if (!row.name || !/^\S+@\S+\.\S+$/.test(row.email) || !row.message) return NextResponse.json({ ok: false }, { status: 400 });

    const script = process.env.GOOGLE_SCRIPT_URL, sheetdb = process.env.SHEETDB_URL;
    if (!script && !sheetdb) {
      if (process.env.NODE_ENV !== "production") { console.log("[lead:dev] no GOOGLE_SCRIPT_URL / SHEETDB_URL set, lead not stored:", row); return NextResponse.json({ ok: true, dev: true }); }
      return NextResponse.json({ ok: false, error: "not-configured" }, { status: 500 });
    }
    // Send to every configured destination. The lead counts as saved if at least one succeeds.
    const jobs: Promise<boolean>[] = [];
    if (script) jobs.push(sendToAppsScript(script, row));
    if (sheetdb) jobs.push(sendToSheetDB(sheetdb, row));
    const res = await Promise.allSettled(jobs);
    const ok = res.some((r) => r.status === "fulfilled" && r.value);
    if (!ok) console.error("[lead] all destinations failed", res);
    return NextResponse.json({ ok }, { status: ok ? 200 : 502 });
  } catch { return NextResponse.json({ ok: false }, { status: 400 }); }
}
