import Link from "@/components/Link";
import Words from "./Words";
import IndustriesShowcase, { type IndItem } from "./IndustriesShowcase";
import { industries } from "@/lib/industries";
import { getSub } from "@/lib/subServices";

export const industryItems = (): IndItem[] => industries.map((x) => ({
  slug: x.slug, title: x.title, short: x.short, desc: x.desc, a: x.theme.a, b: x.theme.b,
  links: x.build.map(([s, sub]) => ({ href: `/services/${s}/${sub}`, title: getSub(s, sub)?.title || sub })),
}));
export default function IndustriesSection() {
  return (
    <section className="cv-auto border-t border-line" aria-labelledby="ind-h">
      <div className="container-x py-24 md:py-36">
        <div className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
          <div><p className="eyebrow mb-4">Industries we serve</p><Words as="h2" text="Your industry. *Our* playbook." className="h-display text-4xl md:text-6xl" /></div>
          <div className="max-w-sm"><p className="leading-7 text-bone/65">Different markets need different systems. Pick yours and see exactly what we build for it.</p><Link href="/industries" className="mt-3 inline-block text-sm font-medium text-gold">All industries →</Link></div>
        </div>
        <div id="ind-h" className="sr-only">Industries we serve</div>
        <IndustriesShowcase items={industryItems()} />
      </div>
    </section>
  );
}
