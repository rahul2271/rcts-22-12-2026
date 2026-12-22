export type Sec = { h: string; p?: string[]; list?: string[] };
export default function ProseSections({ sections, updated }: { sections: Sec[]; updated?: string }) {
  return (
    <div className="container-x pb-20 md:pb-28"><div className="max-w-3xl">
      {updated && <p className="mb-10 font-mono text-xs text-mute">Last updated: {updated}</p>}
      {sections.map((s) => (
        <section key={s.h} className="mb-12"><h2 className="font-display text-2xl font-semibold md:text-3xl">{s.h}</h2>
          {s.p?.map((t, i) => <p key={i} className="mt-4 leading-8 text-bone/75">{t}</p>)}
          {s.list && <ul className="mt-4 space-y-2.5">{s.list.map((l) => <li key={l} className="flex gap-3 leading-7 text-bone/80"><span className="text-gold">✓</span>{l}</li>)}</ul>}
        </section>))}
    </div></div>
  );
}
