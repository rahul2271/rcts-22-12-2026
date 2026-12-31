import MSwiper from "@/components/MSwiper";
import Reveal from "./Reveal";
import Words from "./Words";
import { commitments } from "@/lib/trustData";
export default function Commitments() {
  return (
    <section className="container-x pb-28 md:pb-40">
      <div className="mb-14 max-w-3xl"><p className="eyebrow mb-4">Our commitments</p><Words as="h2" text="What you can *hold us to.*" className="h-display text-3xl md:text-5xl" /></div>
      <MSwiper className="grid gap-4 sm:grid-cols-2" label="Commitments" w="82%">
        {commitments.map((c, i) => <Reveal key={c.t} delay={i * 80}><div className="flex h-full gap-4 rounded-2xl border border-line p-5 md:gap-6 md:p-8"><span className="font-display text-4xl text-gold/85">0{i + 1}</span><div><h3 className="font-display text-2xl">{c.t}</h3><p className="mt-3 leading-7 text-bone/65">{c.d}</p></div></div></Reveal>)}
      </MSwiper>
    </section>
  );
}
