import MSwiper from "@/components/MSwiper";
import Image from "next/image";
import SpotlightCard from "./SpotlightCard";
import Words from "./Words";

export default function Bento() {
  const faces = ["rahull", "designlead", "seolead", "sociallead", "videoLead"];
  return (
    <section className="cv-auto container-x py-24 md:py-36">
      <div className="mb-12 max-w-3xl"><p className="eyebrow mb-4">Why RC Tech</p><Words as="h2" text="Small things that *decide* big results." className="h-display text-4xl md:text-6xl" /></div>
      <MSwiper className="grid gap-4 md:grid-cols-6" label="Why RC Tech">
        <SpotlightCard className="p-7 md:col-span-4 md:p-9">
          <p className="font-mono text-xs text-gold">// founder-led</p>
          <h3 className="mt-3 max-w-md font-display text-3xl font-semibold leading-tight">You talk to the person who builds it.</h3>
          <p className="mt-3 max-w-md leading-7 text-bone/65">No account manager playing telephone. Rahul leads engineering and stays on your project.</p>
          <div className="mt-6 flex -space-x-3">{faces.map((f) => <span key={f} className="relative h-12 w-12 overflow-hidden rounded-full border-2 border-ink bg-coal"><Image src={`/team/${f}.jpg`} alt="RC Tech team member" fill sizes="48px" className="object-cover" /></span>)}<span className="flex h-12 items-center pl-6 font-mono text-xs text-mute">+ the team</span></div>
        </SpotlightCard>
        <SpotlightCard className="p-7 md:col-span-2">
          <p className="font-mono text-xs text-gold">// fixed quote</p>
          <div className="mt-4 rounded-xl border border-dashed border-line bg-coal p-4 font-mono text-xs">
            {["Scope", "Timeline", "Price"].map((r) => <p key={r} className="flex justify-between border-b border-line/70 py-2 last:border-0"><span>{r}</span><span className="text-gold">✓ in writing</span></p>)}
          </div>
          <p className="mt-4 text-sm leading-6 text-bone/65">No surprise invoices.</p>
        </SpotlightCard>
        <SpotlightCard className="p-7 md:col-span-2">
          <p className="font-mono text-xs text-gold">// not templates</p>
          <pre className="mt-4 overflow-hidden rounded-xl bg-[#0B1020] p-4 font-mono text-[11px] leading-5 text-slate-300"><span className="text-[#C792EA]">export default</span>{"\n"}<span className="text-[#C792EA]">function</span> <span className="text-[#82AAFF]">Page</span>() {"{"}{"\n"}  <span className="text-[#C792EA]">return</span> {"<"}<span className="text-[#F07178]">Fast</span> {"/>"}{"\n"}{"}"}</pre>
          <p className="mt-4 text-sm leading-6 text-bone/65">Custom Next.js. Fast and clean.</p>
        </SpotlightCard>
        <SpotlightCard className="p-7 md:col-span-2">
          <p className="font-mono text-xs text-gold">// seo built in</p>
          <div className="mt-4 rounded-xl border border-line p-4"><p className="text-[11px] text-mute">yourbusiness.com</p><p className="mt-1 text-sm text-[#1A0DAB]">Your page title, written to rank</p><i className="mt-2 block h-1.5 w-full rounded bg-line" /><i className="mt-1.5 block h-1.5 w-4/5 rounded bg-line" /><p className="mt-3 rounded bg-gold/10 px-2 py-1 font-mono text-[10px] text-gold">FAQ schema ✓</p></div>
          <p className="mt-4 text-sm leading-6 text-bone/65">Schema, meta and speed from day one.</p>
        </SpotlightCard>
        <SpotlightCard className="p-7 md:col-span-2">
          <p className="font-mono text-xs text-gold">// reply time</p>
          <div className="mt-4 flex items-center gap-4"><svg width="64" height="64" viewBox="0 0 64 64" fill="none" aria-hidden><circle cx="32" cy="32" r="28" stroke="rgb(var(--accent) / .25)" strokeWidth="4" /><path d="M32 16v16l11 6" stroke="rgb(var(--accent))" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></svg><p className="font-display text-3xl font-semibold leading-none">1 working<br />day</p></div>
          <p className="mt-4 text-sm leading-6 text-bone/65">A straight answer on fit, scope and price.</p>
        </SpotlightCard>
      </MSwiper>
    </section>
  );
}
