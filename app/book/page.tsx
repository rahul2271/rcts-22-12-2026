import type { Metadata } from "next";
import Link from "@/components/Link";
import PageHero from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Book a Free Strategy Call", description: "Pick a time for a free call about your website, store, CRM or SEO.", alternates: { canonical: "/book" } };

export default function Book() {
  // Only a public booking link is ever rendered, never an API key.
  const url = site.booking.startsWith("https://") ? site.booking : "";
  return (
    <>
      <PageHero eyebrow="Book a call" title="Pick a time that *suits you.*" lead="A short, free call about your goal. You get straight advice before you spend." />
      <section className="container-x pb-24">
        {url ? (
          <>
            <iframe src={url} title="Booking calendar" loading="lazy" className="h-[760px] w-full rounded-3xl border border-line bg-white" />
            <p className="mt-4"><a href={url} target="_blank" rel="noopener noreferrer" className="underline">Calendar not loading? Open it in a new tab ↗</a></p>
          </>
        ) : (
          <p>Online booking is not available right now. <Link href="/contact" className="underline">Send us a message instead →</Link></p>
        )}
      </section>
    </>
  );
}
