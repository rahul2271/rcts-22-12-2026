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
    slug: "telealle", name: "TeleAlle", kind: "Healthcare CRM", 
    tagline: "A telecalling CRM for hospital teams.",
    brief: "A healthcare CRM for telecaller and admin teams who handle patient enquiries and admissions. We led its development end to end, from data entry flows to the analytics admins use to see what is working.",
    role: "Led development",
    stack: ["Next.js", "TypeScript", "MongoDB", "NextAuth", "Tailwind CSS", "Vercel"],
    built: [
      "Telecaller entry forms built for fast, repeat data capture",
      "Admin dashboard with analytics tabs and reports",
      "Filtering by patient type, admission type and insurance company across entry, dashboard and reports",
      "Authentication with NextAuth and role-based access",
      "MongoDB aggregation pipelines powering the reporting",
    ],
    services: ["crm-erp-development", "web-development"],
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
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

/** Returns /work/<slug>.(jpg|png|webp) if you dropped a screenshot in public/work, else undefined. */
export function projectImage(slug: string) {
  return ["jpg", "jpeg", "png", "webp"].map((e) => `/work/${slug}.${e}`).find((p) => fs.existsSync(path.join(process.cwd(), "public", p)));
}
export function teamPhoto() {
  return ["jpg", "jpeg", "png", "webp"].map((e) => `/team/rahul.${e}`).find((p) => fs.existsSync(path.join(process.cwd(), "public", p)));
}
