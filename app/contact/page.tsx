import type { Metadata } from "next";
import DynamicForm from "@/components/DynamicForm";
import JsonLd from "@/components/JsonLd";
import Words from "@/components/Words";
import { breadcrumb } from "@/lib/schema";
import { site } from "@/lib/site";
export const metadata: Metadata = {
  title: "Contact: Start Your Project",
  description: "Tell us what you want to build. RC Tech Solutions replies within one working day with a straight answer on scope, timeline and price.",
  alternates: { canonical: "/contact" },
};
export default function Contact() {
  return (
    <>
      <JsonLd data={breadcrumb([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ContactPage", name: "Contact RC Tech Solutions" }} />
      <section className="container-x grid gap-2.5 py-24 max-md:!py-2.5 md:grid-cols-12 md:gap-16 md:py-36">
        <div className="md:col-span-5 md:sticky md:top-32 md:self-start">
          <p className="eyebrow mb-6 max-md:hidden">Contact</p>
          <Words as="h1" text="Tell us what you want to *build.*" className="h-display text-lg md:text-7xl" />
          <p className="mt-8 leading-7 text-bone/70 max-md:hidden">No sales script. You’ll get a straight answer on scope, timeline and price within one working day.</p>
          <a href={`mailto:${site.email}`} className="mt-10 inline-block border-b border-gold pb-1 text-gold max-md:hidden">{site.email}</a>
          <p className="mt-4 text-sm text-mute max-md:hidden">Mohali, Punjab, India</p>
        </div>
        <div className="md:col-span-7">
          <div className="rounded-2xl border border-[#C3CAE0] bg-ink p-3.5 shadow-[0_24px_60px_-36px_rgba(11,16,32,.45)] md:rounded-3xl md:p-8"><DynamicForm /></div>
          <p className="mt-4 text-center text-sm text-mute md:hidden">Or email <a className="border-b border-gold text-gold" href={`mailto:${site.email}`}>{site.email}</a></p>
        </div>
      </section>
    </>
  );
}
