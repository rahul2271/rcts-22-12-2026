import { testimonials } from "@/lib/testimonials";
import Words from "./Words";
export default function Testimonials() {
  if (!testimonials.length) return null;
  return (
    <section className="container-x py-28 md:py-40">
      <p className="eyebrow mb-4">Clients</p>
      <Words as="h2" text="What clients *say.*" className="h-display mb-14 text-4xl md:text-6xl" />
      <div className="grid gap-6 md:grid-cols-3">
        {testimonials.map((t) => (
          <figure key={t.name} className="rounded-2xl border border-line p-8"><blockquote className="font-display text-xl leading-snug">“{t.quote}”</blockquote>
            <figcaption className="mt-6 text-sm"><span className="block">{t.name}</span><span className="text-mute">{t.role}, {t.company}</span></figcaption></figure>
        ))}
      </div>
    </section>
  );
}
