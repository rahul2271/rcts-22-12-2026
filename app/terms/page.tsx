import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ProseSections, { type Sec } from "@/components/ProseSections";
import JsonLd from "@/components/JsonLd";
import { breadcrumb } from "@/lib/schema";
import { LAST_REVIEWED, site } from "@/lib/site";

export const metadata: Metadata = { title: "Terms of Use", description: "The terms for using the RC Tech Solutions website and its free tools, including the website check, enquiries and intellectual property.", alternates: { canonical: "/terms" } };
// NOTE: starting template. Have a lawyer review it before relying on it.
const sections: Sec[] = [
  { h: "Using this website", p: ["By using this website you agree to these terms. If you do not agree, please do not use the site."] },
  { h: "Information on the site", p: ["We work to keep the content accurate and up to date, but it is general information, not professional advice for your specific situation. Timelines and scopes shown on the site are typical, and your written proposal is what applies to a project."] },
  { h: "Free website check", p: ["The free website check is a quick, automated look at publicly available on-page factors. It is provided as is, does not replace a full audit, and is not a guarantee of rankings or performance. Please only enter addresses you own or are authorised to check."] },
  { h: "Enquiries and proposals", p: ["Submitting a form does not create a contract. Work begins only after a written proposal or agreement is accepted by both sides."] },
  { h: "Intellectual property", p: ["The content, design and code of this website belong to RC Tech Solutions unless stated otherwise. You may not copy or reuse them without permission. For client projects, ownership is set out in the project agreement."] },
  { h: "Third-party links and services", p: ["The site links to and uses third-party services. We are not responsible for their content or practices."] },
  { h: "Limitation of liability", p: ["To the extent permitted by law, RC Tech Solutions is not liable for indirect or consequential loss arising from use of this website or its free tools."] },
  { h: "Governing law", p: ["These terms are governed by the laws of India. Disputes fall under the courts of Mohali, Punjab."] },
  { h: "Contact", p: [`Questions about these terms? Email ${site.email}.`] },
];
export default function Terms() {
  return (<><JsonLd data={breadcrumb([{ name: "Home", path: "/" }, { name: "Terms", path: "/terms" }])} /><PageHero eyebrow="Legal" title="Terms of use" lead="The simple rules for using this website and our free tools." /><ProseSections sections={sections} updated={LAST_REVIEWED} /></>);
}
