import React from "react";

/* Static product-UI mockups, one per service. Content is illustrative sample data. */
const Chrome = ({ title, dark, children }: { title: string; dark?: boolean; children: React.ReactNode }) => (
  <div className={`overflow-hidden rounded-2xl border shadow-[0_30px_80px_-40px_rgb(var(--accent)/.5)] ${dark ? "border-white/10 bg-[#0B1020] text-slate-200" : "border-line bg-ink"}`}>
    <div className={`flex items-center gap-2 border-b px-4 py-3 ${dark ? "border-white/10 bg-[#0E1530]" : "border-line bg-coal"}`}>
      <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" /><span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" /><span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
      <span className={`ml-3 font-mono text-[11px] ${dark ? "text-slate-400" : "text-mute"}`}>{title}</span>
    </div>
    {children}
  </div>
);

/* ---------------- WEB DEVELOPMENT: code editor ---------------- */
type Tok = [string, string];
const K = "text-[#C792EA]", S = "text-[#C3E88D]", F = "text-[#82AAFF]", T = "text-[#FFCB6B]", C = "text-[#637777]", P = "text-[#D6DEEB]", X = "text-[#F07178]", N = "text-[#F78C6C]";
const code: Tok[][] = [
  [[K, "import"], [P, " type { "], [T, "Metadata"], [P, " } "], [K, "from"], [S, ' "next"'], [P, ";"]],
  [[K, "import"], [P, " { "], [T, "Hero"], [P, " } "], [K, "from"], [S, ' "@/components/Hero"'], [P, ";"]],
  [[K, "import"], [P, " { "], [T, "LeadForm"], [P, " } "], [K, "from"], [S, ' "@/components/LeadForm"'], [P, ";"]],
  [[K, "import"], [T, " JsonLd"], [K, " from"], [S, ' "@/components/JsonLd"'], [P, ";"]],
  [],
  [[K, "export const"], [P, " metadata: "], [T, "Metadata"], [P, " = {"]],
  [[P, "  title: "], [S, '"Web Development Company in Mohali"'], [P, ","]],
  [[P, "  description: "], [S, '"Fast, SEO-ready sites that turn visitors into enquiries."'], [P, ","]],
  [[P, "  alternates: { canonical: "], [S, '"/services/web-development"'], [P, " },"]],
  [[P, "};"]],
  [],
  [[C, "// Server component: zero JS shipped for static sections"]],
  [[K, "export default function"], [F, " Page"], [P, "() {"]],
  [[K, "  return"], [P, " ("]],
  [[P, "    <>"]],
  [[P, "      <"], [X, "JsonLd"], [N, " data"], [P, "={serviceSchema} />"]],
  [[P, "      <"], [X, "Hero"], [N, " cta"], [P, "="], [S, '"Get a quote"'], [P, " />"]],
  [[P, "      <"], [X, "LeadForm"], [N, " source"], [P, "="], [S, '"web-development"'], [N, " recaptcha"], [P, " />"]],
  [[P, "    </>"]],
  [[P, "  );"]],
  [[P, "}"]],
];
const tree: [number, string, boolean?][] = [[0, "rc-tech-solutions"], [1, "app"], [2, "page.tsx", true], [2, "layout.tsx"], [2, "services"], [1, "components"], [2, "Hero.tsx"], [2, "LeadForm.tsx"], [2, "JsonLd.tsx"], [1, "lib"], [2, "schema.ts"], [1, "next.config.mjs"]];
function WebUI() {
  return (
    <Chrome title="app/services/web-development/page.tsx — rc-tech-solutions" dark>
      <div className="flex min-w-[820px] text-[12.5px]">
        <div className="flex w-11 flex-col items-center gap-4 border-r border-white/10 bg-[#0A0F24] py-4 text-slate-400">{["▤", "⌕", "⑂", "▷", "▦"].map((i, k) => <span key={k} className={k === 0 ? "text-white" : ""}>{i}</span>)}</div>
        <div className="w-52 border-r border-white/10 bg-[#0C1229] p-3 font-mono text-slate-400">
          <p className="mb-2 text-[10px] tracking-widest text-slate-400">EXPLORER</p>
          {tree.map(([d, n, a]) => <p key={n} className={`py-0.5 ${a ? "rounded bg-white/10 text-white" : ""}`} style={{ paddingLeft: d * 12 + 4 }}>{d < 2 && !n.includes(".") ? "▾ " : ""}{n}</p>)}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex border-b border-white/10 bg-[#0C1229] font-mono text-[11px]"><span className="border-r border-white/10 border-t-2 border-t-[rgb(var(--accent))] bg-[#0B1020] px-4 py-2 text-white">page.tsx</span><span className="px-4 py-2 text-slate-400">Hero.tsx</span><span className="px-4 py-2 text-slate-400">schema.ts</span></div>
          <pre className="overflow-hidden p-4 font-mono leading-6">{code.map((line, i) => <div key={i} className="flex"><span className="w-8 shrink-0 select-none pr-3 text-right text-slate-600">{i + 1}</span><span>{line.length ? line.map(([c, t], j) => <span key={j} className={c}>{t}</span>) : " "}</span></div>)}</pre>
        </div>
        <div className="hidden w-72 shrink-0 border-l border-white/10 bg-[#0C1229] p-3 lg:block">
          <p className="mb-2 font-mono text-[10px] tracking-widest text-slate-400">PREVIEW · localhost:3000</p>
          <div className="overflow-hidden rounded-lg bg-white"><div className="flex items-center justify-between border-b border-slate-200 px-3 py-2"><span className="h-3 w-3 rounded bg-[rgb(var(--accent))]" /><span className="flex gap-2"><i className="h-1.5 w-8 rounded bg-slate-200" /><i className="h-1.5 w-8 rounded bg-slate-200" /></span></div>
            <div className="p-4"><i className="block h-3 w-4/5 rounded bg-slate-800" /><i className="mt-2 block h-3 w-3/5 rounded bg-slate-800" /><i className="mt-3 block h-1.5 w-full rounded bg-slate-200" /><i className="mt-1.5 block h-1.5 w-5/6 rounded bg-slate-200" /><i className="mt-4 inline-block h-6 w-24 rounded-md bg-[rgb(var(--accent))]" />
              <div className="mt-5 grid grid-cols-3 gap-2">{[0, 1, 2].map((i) => <i key={i} className="h-14 rounded bg-slate-100" />)}</div></div></div>
        </div>
      </div>
      <div className="border-t border-white/10 bg-[#080C1C] p-4 font-mono text-[12px] leading-6"><p className="text-slate-400">TERMINAL</p><p className="text-slate-300">$ npm run build</p><p className="text-emerald-400">✓ Compiled successfully</p><p className="text-emerald-400">✓ Linting and type checking passed</p><p className="text-emerald-400">✓ Generating static pages</p><p className="text-indigo-300">● Ready for production</p></div>
      <div className="flex justify-between bg-[rgb(var(--accent))] px-4 py-1 font-mono text-[11px] text-white"><span>⑂ main</span><span>TypeScript · Next.js 15 · UTF-8</span></div>
    </Chrome>
  );
}

/* ---------------- CRM / ERP: dashboard ---------------- */
function CrmUI() {
  const cols: [string, string[]][] = [["New", ["Website enquiry", "WhatsApp lead", "Call-back request"]], ["Contacted", ["Google Ads lead", "Referral"]], ["Proposal", ["Quote sent", "Awaiting reply"]], ["Won", ["Onboarded"]]];
  return (
    <Chrome title="crm.yourbusiness.com / pipeline">
      <div className="flex min-w-[820px]">
        <aside className="w-48 border-r border-line bg-coal p-4 text-sm">
          <p className="mb-4 font-display font-semibold">Your CRM</p>
          {["Dashboard", "Leads", "Pipeline", "Billing", "Inventory", "Reports", "Settings"].map((n) => <p key={n} className={`mb-1 rounded-lg px-3 py-2 ${n === "Pipeline" ? "bg-gold text-white" : "text-bone/70"}`}>{n}</p>)}
        </aside>
        <div className="flex-1 p-5">
          <div className="mb-4 flex items-center justify-between"><p className="font-display text-xl font-semibold">Sales pipeline</p><span className="rounded-full border border-line px-3 py-1 text-xs text-mute">This month ▾</span></div>
          <div className="mb-5 grid grid-cols-4 gap-3">{[["New leads", "48"], ["Follow-ups due", "12"], ["Open invoices", "9"], ["Conversion", "18%"]].map(([k, v]) => <div key={k} className="rounded-xl border border-line p-3"><p className="text-[11px] text-mute">{k}</p><p className="font-display text-2xl font-semibold">{v}</p><i className="mt-1 block h-1 w-2/3 rounded bg-gold/40" /></div>)}</div>
          <div className="grid grid-cols-4 gap-3">{cols.map(([c, cards]) => <div key={c} className="rounded-xl bg-coal p-2"><p className="mb-2 flex justify-between px-1 text-xs font-medium"><span>{c}</span><span className="text-mute">{cards.length}</span></p>{cards.map((t) => <div key={t} className="mb-2 rounded-lg border border-line bg-ink p-3"><p className="text-xs font-medium">{t}</p><div className="mt-2 flex items-center justify-between"><i className="h-1.5 w-12 rounded bg-line" /><span className={`h-2 w-2 rounded-full ${c === "Won" ? "bg-emerald-500" : "bg-gold"}`} /></div></div>)}</div>)}</div>
        </div>
      </div>
    </Chrome>
  );
}

/* ---------------- UI/UX: design canvas ---------------- */
function FigmaUI() {
  return (
    <Chrome title="Brand-Website.fig — Design">
      <div className="flex min-w-[820px] bg-[#EEF0F6]">
        <aside className="w-48 border-r border-line bg-ink p-3 text-xs">
          <p className="mb-2 font-medium text-mute">Layers</p>
          {["▸ Home — Desktop", "   ▸ Hero", "   ▸ Services grid", "   ▸ Proof", "▸ Home — Mobile", "▸ Components", "   ◇ Button / Primary", "   ◇ Card / Service"].map((l, i) => <p key={i} className={`rounded px-2 py-1 ${i === 1 ? "bg-gold/10 text-gold" : "text-bone/70"}`}>{l}</p>)}
        </aside>
        <div className="relative flex-1 p-8">
          <div className="flex items-start gap-8">
            <div className="w-72 rounded-md bg-white p-4 shadow-lg ring-2 ring-gold">
              <div className="flex justify-between"><i className="h-3 w-3 rounded bg-gold" /><i className="h-1.5 w-20 rounded bg-slate-200" /></div>
              <i className="mt-5 block h-3.5 w-5/6 rounded bg-slate-800" /><i className="mt-2 block h-3.5 w-2/3 rounded bg-slate-800" /><i className="mt-3 block h-1.5 w-full rounded bg-slate-200" /><i className="mt-1.5 block h-1.5 w-4/5 rounded bg-slate-200" />
              <i className="mt-4 inline-block h-6 w-24 rounded-md bg-gold" /><div className="mt-4 grid grid-cols-3 gap-2">{[0, 1, 2].map((i) => <i key={i} className="h-16 rounded bg-slate-100" />)}</div>
              <span className="absolute -top-0 left-8 -translate-y-1/2 rounded bg-gold px-2 py-0.5 text-[10px] text-white">Hero · 1440 × 720</span>
            </div>
            <div className="w-32 rounded-[22px] border-4 border-slate-800 bg-white p-3"><i className="block h-2 w-12 rounded bg-slate-300" /><i className="mt-4 block h-3 w-4/5 rounded bg-slate-800" /><i className="mt-1.5 block h-3 w-3/5 rounded bg-slate-800" /><i className="mt-3 block h-14 rounded bg-gold/20" /><i className="mt-3 block h-6 rounded-md bg-gold" /></div>
          </div>
          <div className="absolute right-[34%] top-28 flex items-center gap-1"><svg width="16" height="16" viewBox="0 0 16 16"><path d="M2 1l11 7-5 1-2 5z" fill="#0B1020" /></svg><span className="rounded bg-[#0B1020] px-2 py-0.5 text-[10px] text-white">Designer</span></div>
        </div>
        <aside className="w-52 border-l border-line bg-ink p-3 text-xs">
          <p className="mb-2 font-medium text-mute">Design</p>
          <p className="mb-1 text-mute">Fill</p><div className="mb-3 flex gap-1.5">{["bg-gold", "bg-bone", "bg-slate-200", "bg-white border border-line"].map((c) => <i key={c} className={`h-6 w-6 rounded ${c}`} />)}</div>
          <p className="mb-1 text-mute">Typography</p><p className="mb-3 rounded border border-line px-2 py-1.5 font-display text-sm font-semibold">Space Grotesk · 600</p>
          <p className="mb-1 text-mute">Layout</p><div className="grid grid-cols-2 gap-1.5"><span className="rounded border border-line px-2 py-1">W 1440</span><span className="rounded border border-line px-2 py-1">H 720</span><span className="rounded border border-line px-2 py-1">Gap 24</span><span className="rounded border border-line px-2 py-1">Radius 16</span></div>
        </aside>
      </div>
    </Chrome>
  );
}

/* ---------------- SEO: search results + analytics ---------------- */
function SeoUI() {
  return (
    <Chrome title="google.com/search — and Search Console">
      <div className="grid min-w-[820px] gap-6 p-6 md:grid-cols-12">
        <div className="md:col-span-7">
          <div className="mb-5 flex items-center gap-3 rounded-full border border-line px-5 py-3 shadow-sm"><span className="text-mute">⌕</span><span className="text-sm">web development company mohali</span></div>
          <p className="text-xs text-mute">yourbusiness.com › services › web-development</p>
          <p className="mt-1 text-xl text-[#1A0DAB]">Web Development Company in Mohali | Your Business</p>
          <p className="mt-1 text-sm leading-6 text-bone/70">Fast, SEO-ready websites that turn visitors into enquiries. Fixed quote in writing, founder-led team.</p>
          <div className="mt-3 divide-y divide-line rounded-lg border border-line text-sm">{["How long does a business website take?", "Why Next.js and not WordPress?", "Will my website rank on Google?"].map((q) => <p key={q} className="flex justify-between px-4 py-3">{q}<span className="text-mute">⌄</span></p>)}</div>
          <p className="mt-3 text-[11px] text-mute">FAQ rich result, earned with FAQPage schema.</p>
        </div>
        <div className="md:col-span-5">
          <div className="rounded-xl border border-line p-4"><p className="mb-3 text-xs font-medium text-mute">Clicks over time</p>
            <svg viewBox="0 0 300 110" className="w-full"><defs><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="rgb(var(--accent))" stopOpacity=".3" /><stop offset="1" stopColor="rgb(var(--accent))" stopOpacity="0" /></linearGradient></defs><path d="M0 95 L40 88 L80 90 L120 70 L160 62 L200 45 L240 30 L300 12 V110 H0Z" fill="url(#sg)" /><path d="M0 95 L40 88 L80 90 L120 70 L160 62 L200 45 L240 30 L300 12" fill="none" stroke="rgb(var(--accent))" strokeWidth="2.5" strokeLinecap="round" /></svg></div>
          <table className="mt-4 w-full text-left text-xs"><thead className="text-mute"><tr><th className="py-2 font-normal">Query</th><th className="font-normal">Pos.</th><th className="font-normal">Clicks</th></tr></thead><tbody>{[["web development mohali", "4.2", "182"], ["crm software for clinics", "6.8", "96"], ["seo company chandigarh", "9.1", "64"]].map((r) => <tr key={r[0]} className="border-t border-line"><td className="py-2">{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td></tr>)}</tbody></table>
        </div>
      </div>
    </Chrome>
  );
}

/* ---------------- Social: posts + calendar ---------------- */
function SocialUI() {
  return (
    <Chrome title="Content calendar — December">
      <div className="grid min-w-[820px] gap-5 bg-coal p-6 md:grid-cols-12">
        <div className="rounded-xl border border-line bg-ink p-4 md:col-span-4">
          <div className="flex items-center gap-2"><i className="h-8 w-8 rounded-full bg-gradient-to-br from-[rgb(var(--accent))] to-[rgb(var(--accent2))]" /><div><p className="text-xs font-medium">yourbrand</p><p className="text-[10px] text-mute">Instagram · Reel</p></div></div>
          <div className="mt-3 flex aspect-square items-center justify-center rounded-lg bg-gradient-to-br from-[rgb(var(--accent)/.25)] to-[rgb(var(--accent2)/.45)]"><span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-gold">▶</span></div>
          <p className="mt-3 text-xs">♡ ◌ ➤</p><p className="mt-1 text-xs"><b>yourbrand</b> The hook that made people stop scrolling.</p>
        </div>
        <div className="space-y-5 md:col-span-4">
          <div className="rounded-xl border border-line bg-ink p-4"><div className="flex items-center gap-2"><i className="h-8 w-8 rounded-full bg-slate-800" /><div><p className="text-xs font-medium">Founder Name</p><p className="text-[10px] text-mute">LinkedIn · 2h</p></div></div>
            <p className="mt-3 text-xs leading-5">We stopped selling features and started answering one question: what will this make you? Here is what changed.</p><div className="mt-3 flex gap-1 text-[10px] text-mute"><span className="rounded-full bg-gold/10 px-2 py-0.5 text-gold">👍 Like</span><span className="rounded-full bg-coal px-2 py-0.5">Comment</span><span className="rounded-full bg-coal px-2 py-0.5">Repost</span></div></div>
          <div className="grid grid-cols-3 gap-3">{[["Reach", "▲"], ["Saves", "▲"], ["Clicks", "▲"]].map(([k, v]) => <div key={k} className="rounded-xl border border-line bg-ink p-3 text-center"><p className="text-[10px] text-mute">{k}</p><p className="font-display text-xl font-semibold text-gold">{v}</p></div>)}</div>
        </div>
        <div className="rounded-xl border border-line bg-ink p-4 md:col-span-4">
          <p className="mb-3 text-xs font-medium">Publishing plan</p>
          <div className="grid grid-cols-7 gap-1.5 text-center text-[10px] text-mute">{["M", "T", "W", "T", "F", "S", "S"].map((d, i) => <span key={i}>{d}</span>)}
            {Array.from({ length: 28 }).map((_, i) => { const t = i % 7 === 1 ? 1 : i % 7 === 3 ? 2 : i % 7 === 5 ? 3 : 0; return <span key={i} className={`aspect-square rounded-md ${t === 1 ? "bg-gold" : t === 2 ? "bg-gold/50" : t === 3 ? "bg-slate-300" : "bg-coal"}`} />; })}</div>
          <p className="mt-3 flex gap-3 text-[10px] text-mute"><span><i className="mr-1 inline-block h-2 w-2 rounded-sm bg-gold" />Reel</span><span><i className="mr-1 inline-block h-2 w-2 rounded-sm bg-gold/50" />Post</span><span><i className="mr-1 inline-block h-2 w-2 rounded-sm bg-slate-300" />Story</span></p>
        </div>
      </div>
    </Chrome>
  );
}

/* ---------------- Video: editor ---------------- */
function VideoUI() {
  const clips: [string, number, number, string][] = [["Hook", 0, 14, "bg-gold"], ["Talking head", 15, 44, "bg-[rgb(var(--accent2))]"], ["B-roll", 60, 22, "bg-amber-500"], ["CTA", 83, 15, "bg-gold"]];
  return (
    <Chrome title="reel_final.prproj — Edit" dark>
      <div className="grid min-w-[820px] grid-cols-12 gap-px bg-white/10">
        <div className="col-span-3 bg-[#0C1229] p-3"><p className="mb-2 font-mono text-[10px] tracking-widest text-slate-400">MEDIA</p><div className="grid grid-cols-2 gap-2">{[0, 1, 2, 3, 4, 5].map((i) => <i key={i} className="aspect-video rounded bg-gradient-to-br from-slate-700 to-slate-800" />)}</div></div>
        <div className="col-span-6 bg-[#0B1020] p-4"><div className="relative flex aspect-video items-center justify-center rounded-lg bg-gradient-to-br from-[rgb(var(--accent)/.5)] to-[#111B35]"><span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-[#0B1020]">▶</span><span className="absolute bottom-2 left-3 rounded bg-black/50 px-2 py-0.5 font-mono text-[11px]">00:00:12:08</span><span className="absolute bottom-2 right-3 rounded bg-black/50 px-2 py-0.5 font-mono text-[11px]">9:16</span></div></div>
        <div className="col-span-3 bg-[#0C1229] p-3 text-xs"><p className="mb-2 font-mono text-[10px] tracking-widest text-slate-400">EFFECT CONTROLS</p>{["Scale", "Position", "Opacity", "Captions"].map((k, i) => <div key={k} className="mb-3"><p className="mb-1 text-slate-400">{k}</p><div className="h-1.5 rounded bg-white/10"><i className="block h-1.5 rounded bg-[rgb(var(--accent))]" style={{ width: `${40 + i * 15}%` }} /></div></div>)}</div>
      </div>
      <div className="min-w-[820px] border-t border-white/10 bg-[#080C1C] p-4">
        <div className="relative mb-2 h-4 border-b border-white/10">{Array.from({ length: 21 }).map((_, i) => <i key={i} className="absolute top-2 h-2 w-px bg-white/25" style={{ left: `${i * 5}%` }} />)}</div>
        {[["V2", clips.slice(2)], ["V1", clips.slice(0, 2)], ["A1", [["Music", 0, 98, "bg-emerald-600/70"]] as [string, number, number, string][]]].map(([lab, cl]) => <div key={lab as string} className="relative mb-2 flex h-9 items-center"><span className="w-8 font-mono text-[10px] text-slate-400">{lab as string}</span><div className="relative h-full flex-1 rounded bg-white/5">{(cl as typeof clips).map(([n, l, w, c]) => <span key={n} className={`absolute top-1 flex h-7 items-center rounded px-2 text-[11px] text-white ${c}`} style={{ left: `${l}%`, width: `${w}%` }}>{n}</span>)}</div></div>)}
        <i className="absolute hidden" />
      </div>
    </Chrome>
  );
}

/* ---------------- Digital marketing: ads dashboard ---------------- */
function AdsUI() {
  const rows: [string, string, string, string, string][] = [["Google · Search · Brand", "₹ 18,400", "62", "₹ 297", "Active"], ["Meta · Lead form", "₹ 24,900", "81", "₹ 307", "Active"], ["Meta · Retargeting", "₹ 9,200", "38", "₹ 242", "Learning"], ["Google · Performance Max", "₹ 15,000", "29", "₹ 517", "Paused"]];
  return (
    <Chrome title="Campaign dashboard — All channels">
      <div className="grid min-w-[820px] gap-6 p-6 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="mb-4 text-xs font-medium text-mute">Funnel</p>
          {[["Impressions", "100%"], ["Clicks", "72%"], ["Leads", "46%"], ["Customers", "24%"]].map(([k, w], i) => <div key={k} className="mb-2 flex items-center gap-3"><div className="mx-auto h-9 rounded-md bg-gradient-to-r from-[rgb(var(--accent))] to-[rgb(var(--accent2))]" style={{ width: w, opacity: 1 - i * 0.12 }} /><span className="w-24 shrink-0 text-xs text-mute">{k}</span></div>)}
        </div>
        <div className="md:col-span-7">
          <div className="mb-4 grid grid-cols-4 gap-3">{[["Spend", "₹ 67.5k"], ["Leads", "210"], ["Cost / lead", "₹ 321"], ["ROAS", "4.1×"]].map(([k, v]) => <div key={k} className="rounded-xl border border-line p-3"><p className="text-[11px] text-mute">{k}</p><p className="font-display text-xl font-semibold">{v}</p></div>)}</div>
          <table className="w-full text-left text-xs"><thead className="text-mute"><tr>{["Campaign", "Spend", "Leads", "CPL", "Status"].map((h) => <th key={h} className="py-2 font-normal">{h}</th>)}</tr></thead>
            <tbody>{rows.map((r) => <tr key={r[0]} className="border-t border-line">{r.map((c, i) => <td key={i} className="py-2.5">{i === 4 ? <span className={`rounded-full px-2 py-0.5 text-[10px] ${c === "Active" ? "bg-emerald-100 text-emerald-700" : c === "Paused" ? "bg-slate-100 text-slate-400" : "bg-amber-100 text-amber-700"}`}>{c}</span> : c}</td>)}</tr>)}</tbody></table>
        </div>
      </div>
    </Chrome>
  );
}

const MAP: Record<string, () => React.ReactElement> = { "web-development": WebUI, "crm-erp-development": CrmUI, "ui-ux-design": FigmaUI, seo: SeoUI, "social-media-marketing": SocialUI, "video-production": VideoUI, "digital-marketing": AdsUI };
export default function ServiceUI({ slug }: { slug: string }) {
  const C = MAP[slug] || WebUI;
  return (<figure><div className="overflow-x-auto rounded-2xl"><div className="ui-zoom"><C /></div></div><figcaption className="mt-3 font-mono text-[11px] text-mute">Illustrative interface with sample data.<span className="md:hidden"> Swipe sideways to explore →</span></figcaption></figure>);
}
