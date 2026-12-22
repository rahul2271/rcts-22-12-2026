import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ProseSections, { type Sec } from "@/components/ProseSections";
import JsonLd from "@/components/JsonLd";
import { breadcrumb } from "@/lib/schema";
import { LAST_REVIEWED, site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy Policy", description: "How RC Tech Solutions collects, uses and protects personal data submitted through this website.", alternates: { canonical: "/privacy-policy" } };
// NOTE: starting template. Have a lawyer review it against your actual data practices before relying on it.
const sections: Sec[] = [
  { h: "Who we are", p: [`This website is operated by RC Tech Solutions, based in Mohali, Punjab, India. You can contact us at ${site.email}.`] },
  { h: "What we collect", p: ["We collect only what you choose to send us or what is needed to run the site."], list: ["Details you submit in forms: name, email, phone, company, project details, budget and timeline", "For the free website check: the web address you enter and the score generated", "Technical data such as pages visited, device and browser, collected through analytics", "The page you submitted a form from and the referring website"] },
  { h: "How we use it", list: ["To reply to your enquiry and prepare a quote or plan", "To send the report or plan you asked for", "To improve the website and our services", "To protect the site from spam and abuse"] },
  { h: "Who processes your data", p: ["We use trusted providers to run the site. Form submissions are stored in a Google Sheet through SheetDB. We use Google Analytics and Google Tag Manager for analytics, and Google reCAPTCHA to prevent spam. These providers process data under their own terms and privacy policies."] },
  { h: "Cookies and analytics", p: ["We use analytics to understand how the site is used. Analytics and reCAPTCHA may set cookies or collect device information. You can control cookies in your browser settings."] },
  { h: "How long we keep data", p: ["We keep enquiry data for as long as needed to respond and to maintain a record of our business relationship, and delete it when it is no longer needed or when you ask us to."] },
  { h: "Your rights", p: ["Under India’s Digital Personal Data Protection Act 2023 you can ask to access, correct or erase your personal data, and withdraw consent. Email us and we will respond within a reasonable time."] },
  { h: "Security", p: ["We use HTTPS, spam protection and access controls to protect the data we hold. No system is perfectly secure, but we take reasonable steps to protect your information."] },
  { h: "Changes and contact", p: [`We may update this policy and will change the date above when we do. Questions? Email ${site.email}.`] },
];
export default function Privacy() {
  return (<><JsonLd data={breadcrumb([{ name: "Home", path: "/" }, { name: "Privacy policy", path: "/privacy-policy" }])} /><PageHero eyebrow="Legal" title="Privacy policy" lead="What we collect, why, and the control you have over it." /><ProseSections sections={sections} updated={LAST_REVIEWED} /></>);
}
