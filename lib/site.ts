export const site = {
  name: "RC Tech Solutions",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.rctechsolutions.com").replace(/\/$/, ""),
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@rctechsolutions.com",
  gtm: process.env.NEXT_PUBLIC_GTM_ID || "GTM-KQBSZ2Z9",
  booking: process.env.NEXT_PUBLIC_BOOKING_URL?.startsWith("https://") ? process.env.NEXT_PUBLIC_BOOKING_URL : "",
  whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP || "").replace(/\D/g, ""),
  phone: (process.env.NEXT_PUBLIC_PHONE || "").replace(/[^\d+]/g, ""),
  tagline: "Websites, CRMs and ERPs that make money.",
  description: "Website design, development and SEO company in Mohali. Websites, CRMs and ERPs for Tricity, India, USA, Canada and UK businesses.",
  founder: { name: "Rahul Chauhan", title: "Founder & CEO" },
  address: { locality: "Mohali", region: "Punjab", country: "IN" },
  social: {
    linkedin: "https://www.linkedin.com/in/er-rahul-chauhan",
    instagram: "https://www.instagram.com/rc_tech_solutions",
    facebook: "https://www.facebook.com/rchauhanweb",
  },
};
const rawPhone = (process.env.NEXT_PUBLIC_PHONE || "").replace(/[^\d+]/g, "");
export const phoneDisplay = /^\+91\d{10}$/.test(rawPhone) ? `+91 ${rawPhone.slice(3, 8)} ${rawPhone.slice(8)}` : rawPhone;
export const nav = [
  { href: "/services", label: "Services" },
  { href: "/industries", label: "Industries" },
  { href: "/work", label: "Work" },
  { href: "/blogs", label: "Insights" },
  { href: "/audit", label: "Free audit" },
  { href: "/contact", label: "Contact" },
];
export const abs = (p: string) => `${site.url}${p}`;

export const LAST_REVIEWED = "December 2026";
/** Header + footer structure. Edit here. */
export const navGroups = {
  industries: [] as { href: string; label: string }[], // filled in components from lib/industries
  resources: [
    { href: "/blogs", label: "Insights (blogs)" },
    { href: "/resources", label: "Guides & resources" },
    { href: "/faq", label: "FAQ" },
    { href: "/audit", label: "Free website check" },
  ],
  company: [
    { href: "/about", label: "About" },
    { href: "/team", label: "Team" },
    { href: "/process", label: "How we work" },
    { href: "/pricing", label: "Pricing" },
    { href: "/careers", label: "Careers" },
    { href: "/locations/mohali-chandigarh", label: "Mohali & Chandigarh" },
    { href: "/book", label: "Book a call" },
    { href: "/estimate", label: "Cost estimator" },
    { href: "/locations/chandigarh", label: "Chandigarh" },
    { href: "/locations/panchkula", label: "Panchkula" },
    { href: "/locations/punjab", label: "Punjab" },
    { href: "/locations/usa", label: "USA" },
    { href: "/locations/canada", label: "Canada" },
    { href: "/locations/uk", label: "UK" },
  ],
};
