import { NextResponse } from "next/server";
import { analyze, fetchPage } from "@/lib/audit";
import { verifyRecaptcha } from "@/lib/recaptcha";
export const runtime = "nodejs";
export const maxDuration = 20;

const hits = new Map<string, number[]>();
const limited = (ip: string) => { const n = Date.now(), a = (hits.get(ip) || []).filter((t) => n - t < 60_000); a.push(n); hits.set(ip, a); return a.length > 6; };

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] || "unknown";
  if (limited(ip)) return NextResponse.json({ error: "Too many checks. Try again in a minute." }, { status: 429 });
  try {
    const { url, recaptcha } = await req.json();
    if (!(await verifyRecaptcha(recaptcha, "audit"))) return NextResponse.json({ error: "Verification failed. Please refresh and try again." }, { status: 403 });
    if (typeof url !== "string" || url.length > 300 || !url.trim()) return NextResponse.json({ error: "Enter a website address." }, { status: 400 });
    const page = await fetchPage(url.trim());
    return NextResponse.json(analyze(page));
  } catch (e: any) {
    const msg = e?.name === "AbortError" ? "The site took too long to respond." : /ENOTFOUND|not allowed|Enter a full|supported|redirects/i.test(e?.message || "") || e?.cause?.code === "ENOTFOUND" ? (e.cause?.code === "ENOTFOUND" ? "We could not find that domain." : e.message) : "We could not read that website.";
    return NextResponse.json({ error: msg }, { status: 422 });
  }
}
