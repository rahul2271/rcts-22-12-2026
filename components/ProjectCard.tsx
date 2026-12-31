import Link from "@/components/Link";
import Image from "next/image";
import { projectImage, type Project } from "@/lib/projects";

export default function ProjectCard({ p, big = false }: { p: Project; big?: boolean }) {
  const img = projectImage(p.slug);
  return (
    <Link href={`/work/${p.slug}`} className="group block">
      <div className={`relative overflow-hidden bg-coal ${img ? "aspect-[1900/920]" : big ? "aspect-[16/10]" : "aspect-[4/3]"}`}>
        {img ? (
          <Image src={img} alt={`${p.name} screenshot`} fill sizes="(min-width:1024px) 60vw, 100vw" className="object-contain transition-transform duration-[1200ms] group-hover:scale-[1.03]" />
        ) : (
          <div className="flex h-full flex-col justify-between p-8 md:p-10">
            <span className="text-[11px] uppercase tracking-[0.25em] text-mute">{p.kind}</span>
            <span className={`font-display leading-[0.95] transition-transform duration-700 group-hover:translate-x-2 ${big ? "text-6xl md:text-7xl" : "text-5xl md:text-6xl"}`}>{p.name}</span>
          </div>
        )}
      </div>
      <div className="mt-5 flex items-start justify-between gap-6">
        <div>
          <h3 className="font-display text-2xl md:text-3xl">{p.name}</h3>
          <p className="mt-1 text-sm text-mute">{p.tagline}</p>
        </div>
        <span className="mt-1 text-gold transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1">↗</span>
      </div>
    </Link>
  );
}
