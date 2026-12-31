import MSwiper from "./MSwiper";
export default function ProcessTimeline({ steps }: { steps: { n: string; t: string; d: string }[] }) {
  return (
    <MSwiper className="mswipe-box grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4" w="80%" label="How it runs">
      {steps.map((s) => (
        <div key={s.n} className="bg-ink p-6 md:p-8">
          <span className="font-mono text-sm text-gold">{s.n}</span>
          <h3 className="mt-4 font-display text-2xl font-semibold">{s.t}</h3>
          <p className="mt-3 text-sm leading-6 text-bone/65">{s.d}</p>
        </div>
      ))}
    </MSwiper>
  );
}
