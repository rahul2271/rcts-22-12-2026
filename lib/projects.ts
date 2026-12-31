import fs from "fs";
import path from "path";

export type Project = {
  slug: string; name: string; kind: string; tagline: string; brief: string; role: string;
  url?: string; results?: { label: string; value: string }[]; stack: string[]; built: string[]; services: string[];
};

export const projects: Project[] = [
  {
    slug: "vaidya-erp", name: "VAIDYA ERP", kind: "SaaS product · Healthcare", url: "https://vaidyaerp.in",
    tagline: "Clinic management built for Ayurveda.",
    brief: "Ayurvedic clinics tend to run on registers, WhatsApp and separate billing tools. VAIDYA ERP is our own product: patients, treatment, pharmacy, payments and follow-ups in one multi-tenant system, built for how Ayurvedic practice actually works in India.",
    role: "Product, architecture and full-stack development",
    stack: ["Next.js", "NestJS", "MongoDB", "TypeScript"],
    built: [
      "EMR and patient records for practitioners",
      "Appointments, pharmacy POS and inventory",
      "Payments with Tally integration",
      "WhatsApp CRM, lead management and telecalling",
      "Multi-tenant hospitals with role-based access: admin, doctor, therapist, receptionist, pharmacist, telecaller, patient",
      "Audit logs, including read-access logging on patient records",
      "DPDP Act 2023 compliance module: consent capture and withdrawal, access, correction and erasure requests with deadline tracking, and a breach log with a 72-hour reporting clock",
    ],
    services: ["web-development", "crm-erp-development", "seo"],
  },
  {
    slug: "yuktiherbs", name: "Yukti Herbs", kind: "Healthcare Brand & e-commerce", url: "https://yuktiherbs.com",
    tagline: "Ayurvedic herbs and wellness products.",
    brief: "Yukti Herbs is a brand that sells Ayurvedic herbs and wellness products online. We built the e-commerce storefront, designed the brand identity, and set up the digital marketing strategy.",
    role: "Branding, e-commerce development and digital marketing",
    stack: ["Shopify", "Tailwind CSS", "Google Analytics"],
    built: [
      "Brand identity and visual design",
      "Shopify storefront with custom theme",
      "Product catalog management and SEO optimization",
      "Digital marketing campaigns on social media and search engines",
    ],
    services: ["ui-ux-design", "web-development", "digital-marketing"],
  },
  {
    slug: "simpbliss", name: "Simpbliss", kind: "Brand & e-commerce", url: "https://simpbliss.in",
    tagline: "From temple and shop sales to a luxury perfume brand.",
    brief: "Simpbliss sells perfume through Shopify, mostly to temples and shops. The goal is to reach individual buyers with a luxury position that stays decent rather than flashy. That needs more than a new theme: it needs a brand.",
    role: "Brand direction and storefront redesign",
    stack: ["Shopify"],
    built: [
      "Brand positioning and voice for individual luxury buyers",
      "Colour and visual identity",
      "Full storefront redesign on Shopify",
      "Product page and collection structure built to convert",
    ],
    services: ["ui-ux-design", "web-development", "seo"],
  }
  ,
  {
    slug: "opsudyog", name: "Ops-Udyog", kind: "SaaS product · Manufacturing", url: "https://opsudyog.in",
    tagline: "Manufacturing of Heavy Machinery built for India.",
    brief: "OPS Udyog is a heavy machinery manufacturer that builds and sells industrial equipment for the Indian market. We build a website where they can showcase their products, provide information about their services, and generate leads from potential customers.",
    role: "Web development and digital marketing",
    stack: ["Next.js", "Tailwind CSS", "Google Analytics"],
    built: [
      "Website with product catalog and lead generation forms",
      "SEO optimization for search engines",
      "Digital marketing campaigns on social media and search engines",
    ],
    services: ["web-development", "digital-marketing"],
  }
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

/** Returns /work/<slug>.(jpg|png|webp) if you dropped a screenshot in public/work, else undefined. */
export function projectImage(slug: string) {
  return ["jpg", "jpeg", "png", "webp"].map((e) => `/work/${slug}.${e}`).find((p) => fs.existsSync(path.join(process.cwd(), "public", p)));
}
export function teamPhoto() {
  return ["jpg", "jpeg", "png", "webp"].map((e) => `/team/rahul.${e}`).find((p) => fs.existsSync(path.join(process.cwd(), "public", p)));
}
