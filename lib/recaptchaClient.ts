"use client";
const KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || "";
let loading: Promise<void> | null = null;
export function warmRecaptcha() {
  if (!KEY || loading || typeof document === "undefined") return;
  loading = new Promise((res) => { const s = document.createElement("script"); s.src = `https://www.google.com/recaptcha/api.js?render=${KEY}`; s.async = true; s.onload = () => res(); s.onerror = () => res(); document.head.appendChild(s); });
}
export async function getRecaptchaToken(action: string): Promise<string> {
  if (!KEY) return "";
  warmRecaptcha(); await loading;
  const g = (window as any).grecaptcha; if (!g) return "";
  return new Promise((res) => g.ready(() => g.execute(KEY, { action }).then(res).catch(() => res(""))));
}
export const recaptchaEnabled = !!KEY;
