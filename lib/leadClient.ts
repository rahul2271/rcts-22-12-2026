"use client";
/** After a successful submit: remember the essentials for the thank-you page, fire tracking, and go there. */
export type LeadMemo = { name: string; service?: string; slug?: string; pref?: string; phone?: string; email?: string };
export function finishLead(memo: LeadMemo, navigate: (url: string) => void) {
  try { sessionStorage.setItem("rc_lead", JSON.stringify(memo)); } catch {}
  (window as any).dataLayer?.push({ event: "generate_lead", service: memo.service || "", source: "form" });
  navigate("/thank-you");
}
export const readLead = (): LeadMemo | null => { try { return JSON.parse(sessionStorage.getItem("rc_lead") || "null"); } catch { return null; } };
