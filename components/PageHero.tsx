import Words from "./Words";
export default function PageHero({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: string }) {
  return (
    <header className="relative overflow-hidden"><div className="bg-grid pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px]" />
      <div className="container-x py-16 md:py-28"><p className="eyebrow mb-6">{eyebrow}</p><Words as="h1" text={title} className="h-display max-w-4xl text-[clamp(2.2rem,5.4vw,5rem)]" />{lead && <p className="mt-7 max-w-2xl text-lg leading-8 text-bone/70">{lead}</p>}</div></header>
  );
}
