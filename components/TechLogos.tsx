import { techLogos } from "@/lib/techLogos";

/** Real technology brand marks. Muted by default, brand colour on hover. */
export default function TechLogos() {
  return (
    <section className="border-y border-line bg-coal" aria-labelledby="tech-h">
      <div className="container-x py-10 md:py-14">
        <p id="tech-h" className="text-center font-mono text-xs text-mute">// the stack behind what we build</p>
        <ul className="mx-auto mt-8 grid max-w-5xl grid-cols-4 gap-x-3 gap-y-6 sm:gap-x-6 sm:gap-y-7 lg:grid-cols-8">
          {techLogos.map((t) => (
            <li key={t.name} className="group flex flex-col items-center gap-2.5 text-center">
              <svg viewBox="0 0 24 24" role="img" aria-label={t.name} className="h-7 w-7 fill-current sm:h-8 sm:w-8 text-bone/45 transition-colors duration-300 group-hover:text-[var(--brand)]" style={{ ["--brand" as any]: `#${t.hex === "000000" || t.hex === "0B0B0B" ? "111111" : t.hex}` }}>
                <title>{t.name}</title><path d={t.path} />
              </svg>
              <span className="hidden text-xs text-bone/65 sm:block">{t.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
