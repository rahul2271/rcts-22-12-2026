import Image from "next/image";
import { clients, reviewLinks } from "@/lib/trustData";
/** Shows only real proof: client logos and review profiles you add in lib/trustData.ts. Renders nothing until then. */
export default function TrustBar() {
  if (clients.length === 0 && reviewLinks.length === 0) return null;
  return (
    <section className="border-b border-line" aria-label="Trust">
      <div className="container-x flex flex-col items-center justify-between gap-6 py-8 md:flex-row">
        {clients.length > 0 && (<><p className="font-mono text-xs text-mute">// trusted by</p>
          <ul className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4">{clients.map((c) => <li key={c.name}><Image src={c.src} alt={c.name} width={120} height={40} className="h-8 w-auto opacity-60 grayscale transition hover:opacity-100 hover:grayscale-0" /></li>)}</ul></>)}
        {reviewLinks.length > 0 && <ul className="flex gap-5 text-xs">{reviewLinks.map((r) => <li key={r.label}><a href={r.href} target="_blank" rel="noopener noreferrer" className="border-b border-gold pb-0.5 text-gold">{r.label}{r.note ? ` · ${r.note}` : ""}</a></li>)}</ul>}
      </div>
    </section>
  );
}
