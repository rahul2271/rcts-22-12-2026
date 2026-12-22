import type { FAQ } from "@/lib/services";
import JsonLd from "./JsonLd";
import { faqSchema } from "@/lib/schema";
export default function Faq({ faqs, title = "Straight answers." }: { faqs: FAQ[]; title?: string }) {
  return (
    <section className="cv-auto container-x py-24 md:py-32" aria-labelledby="faq-h">
      <JsonLd data={faqSchema(faqs)} />
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-4"><p className="eyebrow mb-4">FAQ</p><h2 id="faq-h" className="h-display text-4xl md:text-5xl">{title}</h2></div>
        <div className="md:col-span-8 border-t border-line">
          {faqs.map((f) => (
            <details key={f.q} className="group border-b border-line py-6">
              <summary className="flex items-start justify-between gap-6 text-lg md:text-xl font-display">
                <h3 className="font-display">{f.q}</h3>
                <span className="plus text-gold text-2xl leading-none transition-transform duration-300">+</span>
              </summary>
              <p className="mt-4 max-w-2xl text-bone/70 leading-7">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
