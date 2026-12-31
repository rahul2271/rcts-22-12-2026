import { services } from "@/lib/services";
import { projects } from "@/lib/projects";
import { industries } from "@/lib/industries";
import { subServices } from "@/lib/subServices";
import { locations } from "@/lib/locations";
import { abs, site } from "@/lib/site";
export const revalidate = 86400;
export function GET() {
  const body = `# ${site.name}

> ${site.description}

## Services
${services.map((s) => `- [${s.title}](${abs(`/services/${s.slug}`)}): ${s.short}`).join("\n")}

## Sub-services
${subServices.map((s) => `- [${s.title}](${abs(`/services/${s.service}/${s.slug}`)}): ${s.short}`).join("\n")}

## Industries
${industries.map((i) => `- [${i.title}](${abs(`/industries/${i.slug}`)}): ${i.short}`).join("\n")}

## Locations served
- [Mohali & Chandigarh](${abs("/locations/mohali-chandigarh")}): Home base in Mohali, serving the tricity.
${locations.map((l) => `- [${l.title}](${abs(`/locations/${l.slug}`)}): ${l.description}`).join("\n")}

## Work
${projects.map((p) => `- [${p.name}](${abs(`/work/${p.slug}`)}): ${p.tagline}`).join("\n")}

## Company
- [Team](${abs("/team")}): Founder, department leads and the people doing the work.
- [How we work](${abs("/process")}): Our six-step process from call to launch.
- [Pricing](${abs("/pricing")}): How we price and what drives cost.
- [FAQ](${abs("/faq")}): Common questions answered.
- [Resources](${abs("/resources")}): Guides and free tools.
- [Careers](${abs("/careers")}): Work with us.
- [About](${abs("/about")}): Founded by ${site.founder.name}, full-stack developer with 5+ years of experience.
- [Insights](${abs("/blogs")}): Articles on web development, SEO, CRM/ERP and growth.
- [Contact](${abs("/contact")}): Start a project.
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
