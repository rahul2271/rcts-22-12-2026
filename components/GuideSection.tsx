import ReadMore from "./ReadMore";
import Link from "@/components/Link";
import type { Guide } from "@/lib/guides";
import { LAST_REVIEWED, site } from "@/lib/site";
export default function GuideSection({ guide, related = [] }: { guide: Guide; related?: { href: string; title: string }[] }) {
  return (
    <section className="border-t border-line" aria-labelledby="guide-h">
      <div className="container-x grid gap-12 py-20 md:grid-cols-12 md:py-28">
        <aside className="md:col-span-4 md:sticky md:top-28 md:self-start">
          <p className="eyebrow mb-4">The guide</p>
          <h2 id="guide-h" className="h-display text-3xl md:text-4xl">{guide.title}</h2>
          <nav aria-label="Guide contents" className="mt-8 hidden border-l border-line pl-5 md:block"><p className="mb-3 font-mono text-xs text-mute">// on this page</p><ul className="space-y-2">{guide.sections.map((s) => <li key={s.id}><a href={`#g-${s.id}`} className="text-sm text-bone/65 hover:text-gold">{s.h}</a></li>)}</ul></nav>
        </aside>
        <div className="md:col-span-8">
          <p className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-mute"><span>By <Link href="/team" className="text-gold underline">{site.founder.name}</Link>, {site.founder.title}</span><span aria-hidden>·</span><span>Reviewed {LAST_REVIEWED}</span><span aria-hidden>·</span><span>Written from hands-on project experience</span></p>
          <ReadMore>
          <p className="text-lg leading-8 text-bone/75">{guide.intro}</p>
          {guide.sections.map((s) => (
            <div key={s.id} id={`g-${s.id}`} className="mt-12 scroll-mt-28">
              <h3 className="font-display text-2xl font-semibold md:text-3xl">{s.h}</h3>
              {s.p.map((t, i) => <p key={i} className="mt-4 leading-8 text-bone/70">{t}</p>)}
              {s.list && <ul className="mt-5 space-y-2.5">{s.list.map((l) => <li key={l} className="flex gap-3 leading-7 text-bone/80"><span className="text-gold">✓</span>{l}</li>)}</ul>}
            </div>
          ))}
          </ReadMore>
          {related.length > 0 && <div className="mt-14 rounded-2xl border border-line bg-coal p-6"><p className="font-mono text-xs text-mute">// keep reading</p><ul className="mt-3 flex flex-wrap gap-2">{related.map((r) => <li key={r.href}><Link href={r.href} className="inline-block rounded-full border border-line bg-ink px-3 py-1.5 text-xs hover:border-gold hover:text-gold">{r.title}</Link></li>)}</ul></div>}
        </div>
      </div>
    </section>
  );
}
