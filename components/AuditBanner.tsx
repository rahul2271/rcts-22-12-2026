import Link from "@/components/Link";
import Words from "./Words";
import Reveal from "./Reveal";
export default function AuditBanner() {
  return (
    <section className="container-x py-24 md:py-32">
      <div className="grid items-center gap-10 rounded-3xl border border-line p-8 md:grid-cols-12 md:p-14">
        <div className="md:col-span-8"><p className="eyebrow mb-4">Free tool</p><Words as="h2" text="Not sure where your site *stands?*" className="h-display text-3xl md:text-5xl" /><Reveal delay={300}><p className="mt-5 max-w-xl leading-7 text-bone/65">Run a free 60-second check. We read your homepage and score the basics Google and your customers notice first: HTTPS, speed, titles, schema, mobile and more.</p></Reveal></div>
        <div className="md:col-span-4 md:text-right"><Link href="/audit" className="btn btn-solid">Check my website <span className="arr">→</span></Link></div>
      </div>
    </section>
  );
}
