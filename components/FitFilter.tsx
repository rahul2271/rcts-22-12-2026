import MSwiper from "@/components/MSwiper";
import Reveal from "./Reveal";
import Words from "./Words";
import { fit } from "@/lib/trustData";
export default function FitFilter() {
  return (
    <section className="container-x py-28 md:py-40">
      <div className="mb-14 max-w-3xl"><p className="eyebrow mb-4">Is it a fit?</p><Words as="h2" text="We are *selective.* So should you be." className="h-display text-4xl md:text-6xl" /></div>
      <MSwiper className="grid gap-5 md:grid-cols-2" label="Is it a fit">
        <Reveal><div className="h-full rounded-3xl border border-line p-6 md:p-12"><p className="eyebrow mb-6">We work best with teams who</p><ul className="space-y-5">{fit.yes.map((t) => <li key={t} className="flex gap-4 leading-7"><span className="text-gold">✓</span>{t}</li>)}</ul></div></Reveal>
        <Reveal delay={120}><div className="h-full rounded-3xl bg-coal p-6 md:p-12"><p className="mb-6 text-[11px] uppercase tracking-[0.28em] text-mute">Probably not a fit if</p><ul className="space-y-5">{fit.no.map((t) => <li key={t} className="flex gap-4 leading-7 text-bone/60"><span className="text-mute">✕</span>{t}</li>)}</ul></div></Reveal>
      </MSwiper>
    </section>
  );
}
