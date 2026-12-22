/** Server-side reCAPTCHA v3 check. If RECAPTCHA_SECRET_KEY is not set, checks are skipped (local dev). */
export async function verifyRecaptcha(token: unknown, action: string): Promise<boolean> {
  const secret = process.env.RECAPTCHA_SECRET_KEY;
  if (!secret) return true;
  if (typeof token !== "string" || !token) return false;
  try {
    const r = await fetch("https://www.google.com/recaptcha/api/siteverify", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ secret, response: token }) });
    const j = await r.json();
    return !!j.success && (j.score ?? 1) >= 0.5 && (!j.action || j.action === action);
  } catch { return false; }
}
