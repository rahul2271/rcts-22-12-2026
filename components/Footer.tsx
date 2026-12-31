import EmailLink from "./EmailLink";
import Image from "next/image";
import Link from "@/components/Link";
import { site, navGroups } from "@/lib/site";
import { services } from "@/lib/services";
import { industries } from "@/lib/industries";

const col = "mb-4 font-mono text-[11px] uppercase tracking-wider text-gold";

function PhoneIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

export default function Footer() {
  const telHref = site.phone ? `tel:${site.phone.replace(/[^+\d]/g, "")}` : "";

  return (
    <footer className="cv-auto mt-14 border-t border-line bg-ink/60">
      {/* Top Conversion Strip */}
      <div className="border-b border-line/80 bg-coal/30">
        <div className="container-x flex flex-col items-start justify-between gap-4 py-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>
            <p className="text-sm text-bone/80">
              <strong className="font-semibold text-bone">
                Slots open for Q1 builds
              </strong>{" "}
              <span className="hidden sm:inline">
                — Fixed scope, clean code, reply within 1 business day.
              </span>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            {site.phone && (
              <a
                href={telHref}
                className="group inline-flex items-center gap-2 rounded-full border border-emerald-600/35 bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition-all duration-200 hover:scale-[1.03] hover:bg-emerald-700 active:scale-[0.97]"
              >
                <PhoneIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-rotate-12" />
                <span>Call {site.phone}</span>
              </a>
            )}
            <Link
              href="/book"
              className="btn btn-book !py-2 text-xs transition-transform duration-200 hover:scale-[1.03] active:scale-[0.97]"
            >
              Book a free call →
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="container-x grid gap-12 py-16 md:py-20 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Link
            href="/"
            className="group inline-flex items-center gap-3 active:scale-95"
          >
            <span className="animate-logo-wobble relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-coal/60 p-0.5 ring-1 ring-line/80 transition-shadow duration-300 group-hover:shadow-[0_10px_24px_-8px_rgba(79,70,229,0.5)] group-hover:ring-gold/60 sm:h-12 sm:w-12">
              <Image
                src="/logo.png"
                alt="RC Tech Solutions"
                width={56}
                height={56}
                className="h-full w-full rounded-[10px] object-contain"
              />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-display text-lg font-semibold tracking-tight text-bone transition-colors group-hover:text-gold">
                RC Tech Solutions
              </span>
              <span className="font-mono text-[11px] text-mute">
                // Web · SaaS · CRO
              </span>
            </span>
          </Link>

          <p className="mt-6 font-display text-3xl leading-[1.1] tracking-tight md:text-4xl">
            Have a project?
            <br />
            <span className="text-gradient">Say it straight.</span>
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            <EmailLink className="border-b border-gold pb-0.5 font-medium transition-colors hover:text-gold" />
            {site.phone && (
              <a
                href={telHref}
                className="font-mono text-xs text-bone/75 transition-colors hover:text-gold"
              >
                {site.phone}
              </a>
            )}
          </div>

          <p className="mt-4 text-sm text-mute">
            3126, Sector 82, JLPL Industrial Area, Mohali, Punjab, India.
            Working with clients across India and overseas.
          </p>

          <div className="mt-6 flex flex-wrap gap-2.5 text-xs font-medium">
            {site.social.linkedin && (
              <a
                className="rounded-full border border-line bg-coal/40 px-3.5 py-1.5 text-bone/75 transition-all duration-200 hover:-translate-y-0.5 hover:border-gold/60 hover:text-gold"
                href={site.social.linkedin}
                rel="noopener noreferrer"
                target="_blank"
              >
                LinkedIn ↗
              </a>
            )}
            {site.social.instagram && (
              <a
                className="rounded-full border border-line bg-coal/40 px-3.5 py-1.5 text-bone/75 transition-all duration-200 hover:-translate-y-0.5 hover:border-gold/60 hover:text-gold"
                href={site.social.instagram}
                rel="noopener noreferrer"
                target="_blank"
              >
                Instagram ↗
              </a>
            )}
            {site.social.facebook && (
              <a
                className="rounded-full border border-line bg-coal/40 px-3.5 py-1.5 text-bone/75 transition-all duration-200 hover:-translate-y-0.5 hover:border-gold/60 hover:text-gold"
                href={site.social.facebook}
                rel="noopener noreferrer"
                target="_blank"
              >
                Facebook ↗
              </a>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:col-span-8">
          <div>
            <p className={col}>// services</p>
            <ul className="space-y-3 text-sm text-bone/70">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    className="inline-block transition-all duration-150 hover:translate-x-0.5 hover:text-gold"
                    href={`/services/${s.slug}`}
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className={col}>// industries</p>
            <ul className="space-y-3 text-sm text-bone/70">
              {industries.map((i) => (
                <li key={i.slug}>
                  <Link
                    className="inline-block transition-all duration-150 hover:translate-x-0.5 hover:text-gold"
                    href={`/industries/${i.slug}`}
                  >
                    {i.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className={col}>// company</p>
            <ul className="space-y-3 text-sm text-bone/70">
              {navGroups.company.map((n) => (
                <li key={n.href}>
                  <Link
                    className="inline-block transition-all duration-150 hover:translate-x-0.5 hover:text-gold"
                    href={n.href}
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  className="inline-block transition-all duration-150 hover:translate-x-0.5 hover:text-gold"
                  href="/work"
                >
                  Work
                </Link>
              </li>
              <li>
                <Link
                  className="inline-block transition-all duration-150 hover:translate-x-0.5 hover:text-gold"
                  href="/contact"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className={col}>// resources</p>
            <ul className="space-y-3 text-sm text-bone/70">
              {navGroups.resources.map((n) => (
                <li key={n.href}>
                  <Link
                    className="inline-block transition-all duration-150 hover:translate-x-0.5 hover:text-gold"
                    href={n.href}
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  className="inline-block font-medium text-gold transition-all duration-150 hover:translate-x-0.5"
                  href="/start"
                >
                  Start a project →
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Oversized Brand Wordmark */}
      <div className="overflow-hidden border-t border-line/50" aria-hidden="true">
        <p className="wordmark whitespace-nowrap text-center text-[clamp(5rem,23vw,24rem)] opacity-90 transition-opacity duration-500 hover:opacity-100">
          RC TECH
        </p>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-line">
        <div className="container-x flex flex-col justify-between gap-3 py-6 text-xs text-mute md:flex-row md:items-center">
          <p>
            © {new Date().getFullYear()} RC Tech Solutions. Mohali, Punjab,
            India.
          </p>
          <p className="flex flex-wrap gap-4">
            <Link className="hover:text-gold" href="/privacy-policy">
              Privacy
            </Link>
            <Link className="hover:text-gold" href="/terms">
              Terms
            </Link>
            <Link className="hover:text-gold" href="/sitemap.xml">
              Sitemap
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}