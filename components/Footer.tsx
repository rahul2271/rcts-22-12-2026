import Link from "next/link";
import { site, navGroups } from "@/lib/site";
import { services } from "@/lib/services";
import { industries } from "@/lib/industries";

const col = "mb-5 font-mono text-xs text-gold";
export default function Footer() {
  return (
    <footer className="cv-auto mt-12 border-t border-line">
      <div className="container-x grid gap-12 py-16 md:py-20 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="h-display text-3xl md:text-4xl">Have a project?<br /><span className="text-gradient">Say it straight.</span></p>
          <a href={`mailto:${site.email}`} className="mt-6 inline-block border-b border-gold pb-1 hover:text-gold">{site.email}</a>
          <p className="mt-4 text-sm text-mute">Mohali, Punjab, India. Working with clients across India and overseas.</p>
          <div className="mt-6 flex gap-4 text-sm"><a className="hover:text-gold" href={site.social.linkedin} rel="noopener noreferrer" target="_blank">LinkedIn</a><a className="hover:text-gold" href={site.social.instagram} rel="noopener noreferrer" target="_blank">Instagram</a><a className="hover:text-gold" href={site.social.facebook} rel="noopener noreferrer" target="_blank">Facebook</a></div>
        </div>
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:col-span-8">
          <div><p className={col}>// services</p><ul className="space-y-3 text-sm text-bone/70">{services.map((s) => <li key={s.slug}><Link className="hover:text-gold" href={`/services/${s.slug}`}>{s.title}</Link></li>)}</ul></div>
          <div><p className={col}>// industries</p><ul className="space-y-3 text-sm text-bone/70">{industries.map((i) => <li key={i.slug}><Link className="hover:text-gold" href={`/industries/${i.slug}`}>{i.title}</Link></li>)}</ul></div>
          <div><p className={col}>// company</p><ul className="space-y-3 text-sm text-bone/70">{navGroups.company.map((n) => <li key={n.href}><Link className="hover:text-gold" href={n.href}>{n.label}</Link></li>)}<li><Link className="hover:text-gold" href="/work">Work</Link></li><li><Link className="hover:text-gold" href="/contact">Contact</Link></li></ul></div>
          <div><p className={col}>// resources</p><ul className="space-y-3 text-sm text-bone/70">{navGroups.resources.map((n) => <li key={n.href}><Link className="hover:text-gold" href={n.href}>{n.label}</Link></li>)}<li><Link className="hover:text-gold" href="/start">Start a project</Link></li></ul></div>
        </div>
      </div>
      <div className="overflow-hidden" aria-hidden="true"><p className="wordmark whitespace-nowrap text-center text-[clamp(5rem,23vw,24rem)]">RC TECH</p></div>
      <div className="border-t border-line"><div className="container-x flex flex-col justify-between gap-2 py-6 text-xs text-mute md:flex-row"><p>© {new Date().getFullYear()} RC Tech Solutions. Mohali, Punjab, India.</p><p className="flex gap-4"><Link className="hover:text-gold" href="/privacy-policy">Privacy</Link><Link className="hover:text-gold" href="/terms">Terms</Link><Link className="hover:text-gold" href="/sitemap.xml">Sitemap</Link></p></div></div>
    </footer>
  );
}
