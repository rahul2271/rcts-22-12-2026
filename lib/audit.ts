import dns from "dns/promises";
import net from "net";

const isPrivate = (ip: string): boolean => {
  if (net.isIPv4(ip)) {
    const [a, b] = ip.split(".").map(Number);
    return a === 10 || a === 127 || a === 0 || (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) || (a === 100 && b >= 64 && b <= 127) || a >= 224;
  }
  const l = ip.toLowerCase();
  if (l.startsWith("::ffff:")) return isPrivate(l.replace("::ffff:", ""));
  return l === "::1" || l === "::" || l.startsWith("fc") || l.startsWith("fd") || l.startsWith("fe80");
};

/** SSRF guard: only public http(s) hosts on standard ports. AUDIT_ALLOW_PRIVATE=1 is for local testing only. */
async function assertPublic(u: URL) {
  if (process.env.AUDIT_ALLOW_PRIVATE === "1") return;
  if (!["http:", "https:"].includes(u.protocol)) throw new Error("Only http(s) URLs are supported.");
  if (u.port && !["80", "443"].includes(u.port)) throw new Error("Non-standard ports are not supported.");
  const host = u.hostname;
  if (net.isIP(host)) { if (isPrivate(host)) throw new Error("That address is not allowed."); return; }
  if (!host.includes(".")) throw new Error("Enter a full domain, like example.com.");
  const addrs = await dns.lookup(host, { all: true });
  if (!addrs.length || addrs.some((a) => isPrivate(a.address))) throw new Error("That address is not allowed.");
}

export async function fetchPage(input: string) {
  let u = new URL(/^https?:\/\//i.test(input) ? input : `https://${input}`);
  const t0 = Date.now();
  for (let hop = 0; hop < 4; hop++) {
    await assertPublic(u);
    const ctrl = new AbortController(); const timer = setTimeout(() => ctrl.abort(), 8000);
    try {
      const r = await fetch(u, { redirect: "manual", signal: ctrl.signal, headers: { "User-Agent": "RCTechAuditBot/1.0 (+https://www.rctechsolutions.com/audit)", Accept: "text/html" } });
      if (r.status >= 300 && r.status < 400 && r.headers.get("location")) { u = new URL(r.headers.get("location")!, u); continue; }
      const reader = r.body?.getReader(); let html = ""; let size = 0; const dec = new TextDecoder();
      while (reader) { const { done, value } = await reader.read(); if (done) break; size += value.length; html += dec.decode(value, { stream: true }); if (size > 1_500_000) { ctrl.abort(); break; } }
      return { url: u, status: r.status, ms: Date.now() - t0, html, size };
    } finally { clearTimeout(timer); }
  }
  throw new Error("Too many redirects.");
}

type Attrs = Record<string, string>;
const tags = (html: string, name: string): Attrs[] =>
  (html.match(new RegExp(`<${name}\\b[^>]*>`, "gi")) || []).map((t) => {
    const a: Attrs = {}; for (const m of t.matchAll(/([a-zA-Z:-]+)\s*=\s*("([^"]*)"|'([^']*)')/g)) a[m[1].toLowerCase()] = m[3] ?? m[4] ?? ""; return a;
  });

export type Check = { id: string; label: string; status: "pass" | "warn" | "fail"; detail: string; tip: string; w: number };

export function analyze(p: { url: URL; status: number; ms: number; html: string; size: number }) {
  const { html } = p; const metas = tags(html, "meta"), links = tags(html, "link"), imgs = tags(html, "img");
  const meta = (k: string, attr = "name") => metas.find((m) => m[attr]?.toLowerCase() === k)?.content?.trim() || "";
  const title = (html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] || "").replace(/&amp;/g, "&").replace(/&#0?39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, " ").trim();
  const desc = meta("description"), h1s = (html.match(/<h1\b/gi) || []).length;
  const ld = [...html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]);
  const types = new Set<string>(); for (const j of ld) for (const t of j.matchAll(/"@type"\s*:\s*(\[[^\]]*\]|"[^"]+")/g)) for (const n of t[1].matchAll(/"([^"]+)"/g)) types.add(n[1]);
  const text = html.replace(/<(script|style)[\s\S]*?<\/\1>/gi, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
  const words = text.trim().split(" ").length, noAlt = imgs.filter((i) => !("alt" in i)).length;
  const robots = meta("robots").toLowerCase(), lang = /<html[^>]+lang=/i.test(html);
  const C: Check[] = [];
  const add = (id: string, label: string, status: Check["status"], detail: string, tip: string, w: number) => C.push({ id, label, status, detail, tip, w });

  add("https", "Secure (HTTPS)", p.url.protocol === "https:" ? "pass" : "fail", p.url.protocol === "https:" ? "Served over HTTPS." : "Not served over HTTPS.", "Install an SSL certificate and redirect all traffic to HTTPS. Browsers flag insecure sites.", 8);
  add("status", "Page loads correctly", p.status === 200 ? "pass" : "fail", `HTTP status ${p.status}.`, "The page should return 200 without errors.", 4);
  add("speed", "Server response time", p.ms < 1200 ? "pass" : p.ms < 3000 ? "warn" : "fail", `${(p.ms / 1000).toFixed(1)}s to receive the page.`, "Slow first response hurts rankings and conversions. Look at hosting, caching and heavy plugins.", 8);
  add("title", "Page title", title && title.length >= 25 && title.length <= 65 ? "pass" : title ? "warn" : "fail", title ? `${title.length} characters: “${title.slice(0, 70)}”` : "No title tag found.", "Write a unique 30 to 60 character title with your main keyword near the front.", 10);
  add("desc", "Meta description", desc.length >= 70 && desc.length <= 165 ? "pass" : desc ? "warn" : "fail", desc ? `${desc.length} characters.` : "No meta description found.", "Write a 120 to 160 character summary that makes people want to click.", 10);
  add("h1", "Single H1 heading", h1s === 1 ? "pass" : h1s === 0 ? "fail" : "warn", `${h1s} H1 heading${h1s === 1 ? "" : "s"} found.`, "Use exactly one H1 that states what the page is about.", 8);
  add("viewport", "Mobile viewport", meta("viewport") ? "pass" : "fail", meta("viewport") ? "Viewport tag present." : "No viewport tag.", "Add a responsive viewport meta tag. Most of your traffic is on phones.", 8);
  add("canonical", "Canonical URL", links.some((l) => l.rel?.toLowerCase() === "canonical") ? "pass" : "warn", links.some((l) => l.rel?.toLowerCase() === "canonical") ? "Canonical tag present." : "No canonical tag.", "Add a canonical link to avoid duplicate-content issues.", 6);
  const og = ["og:title", "og:description", "og:image"].filter((k) => meta(k, "property"));
  add("og", "Social sharing tags", og.length === 3 ? "pass" : og.length ? "warn" : "fail", `${og.length} of 3 Open Graph tags found.`, "Add og:title, og:description and og:image so links look good when shared.", 6);
  add("twitter", "Twitter / X card", meta("twitter:card") ? "pass" : "warn", meta("twitter:card") ? "Twitter card present." : "No Twitter card tag.", "Add twitter:card for proper previews on X.", 3);
  add("schema", "Structured data (schema)", types.size ? "pass" : "fail", types.size ? `Found: ${[...types].slice(0, 5).join(", ")}.` : "No JSON-LD schema found.", "Add Organization, FAQ and Breadcrumb schema to qualify for rich results in Google.", 10);
  add("lang", "Language attribute", lang ? "pass" : "warn", lang ? "Language declared." : "No lang attribute on <html>.", "Declare the page language for search engines and screen readers.", 4);
  add("alt", "Image alt text", imgs.length === 0 || noAlt === 0 ? "pass" : noAlt / imgs.length > 0.3 ? "fail" : "warn", imgs.length ? `${noAlt} of ${imgs.length} images missing alt text.` : "No images found.", "Describe every meaningful image. It helps accessibility and image search.", 7);
  add("index", "Allowed to be indexed", robots.includes("noindex") ? "fail" : "pass", robots.includes("noindex") ? "A noindex tag is blocking Google." : "No noindex tag.", "Remove noindex if you want this page to appear in search.", 8);
  add("favicon", "Favicon", links.some((l) => /icon/i.test(l.rel || "")) ? "pass" : "warn", links.some((l) => /icon/i.test(l.rel || "")) ? "Favicon present." : "No favicon link.", "Add a favicon. It builds trust in tabs and search results.", 3);
  add("content", "Content depth", words >= 300 ? "pass" : words >= 120 ? "warn" : "fail", `About ${words} words of visible text.`, "Thin pages struggle to rank. Cover the topic properly in your own words.", 7);

  const total = C.reduce((s, c) => s + c.w, 0), got = C.reduce((s, c) => s + (c.status === "pass" ? c.w : c.status === "warn" ? c.w / 2 : 0), 0);
  return { url: p.url.href, host: p.url.hostname, score: Math.round((got / total) * 100), checks: C.map(({ w, ...c }) => c) };
}
