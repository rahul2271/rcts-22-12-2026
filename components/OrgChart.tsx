import Image from "next/image";
import { departments, founder } from "@/lib/team";

export default function OrgChart() {
  return (
    <div>
      <div className="mx-auto flex w-full max-w-xs flex-col items-center text-center">
        <div className="relative h-28 w-28 overflow-hidden rounded-full border border-line"><Image src={`/team/${founder.id}.jpg`} alt={founder.name} fill sizes="112px" className="object-cover" /></div>
        <p className="mt-4 font-display text-2xl">{founder.name}</p>
        <p className="eyebrow mt-1">{founder.role}</p>
        <span className="mt-6 hidden h-10 w-px bg-line md:block" />
      </div>
      <div className="relative hidden md:block">
        <div className="absolute left-[10%] right-[10%] top-0 h-px bg-line" />
        <div className="grid grid-cols-5 gap-4">
          {departments.map((d) => (
            <a key={d.slug} href={`#${d.slug}`} className="group relative block pt-8 text-center">
              <span className="absolute left-1/2 top-0 h-8 w-px bg-line" />
              <div className="relative mx-auto h-20 w-20 overflow-hidden rounded-full border border-line transition-colors group-hover:border-gold"><Image src={`/team/${d.head.id}.jpg`} alt={d.head.role} fill sizes="80px" className="object-cover" /></div>
              <p className="mt-4 font-display text-lg transition-colors group-hover:text-gold">{d.title}</p>
              <p className="mt-1 text-xs text-mute">{d.head.role}</p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-mute/70">{d.members.length + 1} people</p>
            </a>
          ))}
        </div>
      </div>
      <ul className="mt-10 space-y-px bg-line md:hidden">
        {departments.map((d) => <li key={d.slug}><a href={`#${d.slug}`} className="flex items-center justify-between bg-ink py-5"><span><span className="font-display text-xl">{d.title}</span><span className="block text-xs text-mute">{d.head.role}</span></span><span className="text-gold">↓</span></a></li>)}
      </ul>
    </div>
  );
}
