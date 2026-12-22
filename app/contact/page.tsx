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
      <section className="container-x grid gap-16 py-24 md:grid-cols-12 md:py-36">
        <div className="md:col-span-5 md:sticky md:top-32 md:self-start">
          <p className="eyebrow mb-6">Contact</p>
          <Words as="h1" text="Tell us what you want to *build.*" className="h-display text-5xl md:text-7xl" />
          <p className="mt-8 leading-7 text-bone/70">No sales script. You’ll get a straight answer on scope, timeline and price within one working day.</p>
          <a href={`mailto:${site.email}`} className="mt-10 inline-block border-b border-gold pb-1 text-gold">{site.email}</a>
          <p className="mt-4 text-sm text-mute">Mohali, Punjab, India</p>
        </div>
        <div className="md:col-span-7"><DynamicForm /></div>
      </section>
    </>
  );
}
