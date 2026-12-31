import MSwiper from "@/components/MSwiper";
import Link from "@/components/Link";
import Reveal from "./Reveal";
import Tilt from "./Tilt";
import Words from "./Words";
import { engagement } from "@/lib/trustData";
export default function Engagement() {
  return (
    <section className="border-y border-line bg-coal">
      <div className="container-x py-28 md:py-36">
        <div className="mb-14 max-w-3xl"><p className="eyebrow mb-4">Ways to work with us</p><Words as="h2" text="Pick the *model* that fits the job." className="h-display text-4xl md:text-6xl" /></div>
        <MSwiper className="grid gap-5 md:grid-cols-3" label="Ways to work">
          {engagement.map((e, i) => (
            <Reveal key={e.t} delay={i * 100}><Tilt max={4} className="h-full">
              <div className={`flex h-full flex-col rounded-3xl border p-8 md:p-10 ${e.featured ? "on-dark border-bone bg-bone text-ink" : "border-line bg-ink"}`}>
                {e.featured && <span className="mb-4 w-fit rounded-full bg-ink px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-bone">Most popular</span>}
                <h3 className="font-display text-3xl">{e.t}</h3>
                <p className={`mt-3 text-sm leading-6 ${e.featured ? "text-ink/65" : "text-bone/60"}`}>{e.for}</p>
                <ul className="mt-8 flex-1 space-y-3">{e.pts.map((p) => <li key={p} className="flex gap-3 text-sm leading-6"><span className={e.featured ? "text-[#A5B4FC]" : "text-gold"}>✓</span>{p}</li>)}</ul>
                <Link href="/start" className={`btn mt-10 justify-center ${e.featured ? "!border-ink !bg-ink !text-bone hover:!border-[#A5B4FC] hover:!text-[#A5B4FC]" : ""}`}>{e.cta} <span className="arr">→</span></Link>
              </div>
            </Tilt></Reveal>
          ))}
        </MSwiper>
      </div>
    </section>
  );
}
