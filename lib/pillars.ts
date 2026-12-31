export type Pillar = {
  n: string; badge: string; slug: string; quote: string; title: string; problem: string;
  fix: string; what: string[]; outcome: string;
};
export const pillars: Pillar[] = [
  { n: "01", badge: "Build", slug: "web-development", quote: "“Our website gets visits but no enquiries.”",
    title: "Your website looks fine. It just doesn’t bring in business.",
    problem: "Slow pages, vague messaging and no clear next step send visitors straight back to Google.",
    fix: "We build a fast Next.js site around one job: turning visitors into enquiries.",
    what: ["Custom Next.js build, not a template", "Messaging written around your buyer", "Core Web Vitals tuned for speed", "Lead capture and tracking wired in"],
    outcome: "A website that turns visitors into enquiries." },
  { n: "02", badge: "Systems", slug: "crm-erp-development", quote: "“Our team runs on spreadsheets and WhatsApp.”",
    title: "Leads, billing and follow-ups live in five different places.",
    problem: "When your process is scattered, things get dropped and nobody sees the full picture.",
    fix: "We build the CRM or ERP around how your business actually runs.",
    what: ["Custom CRM and ERP around your process", "Role-based dashboards and access", "Billing, inventory and WhatsApp integrations", "Reports your team will actually open"],
    outcome: "One system. Nothing falls through the cracks." },
  { n: "03", badge: "Visibility", slug: "seo", quote: "“Customers can’t find us on Google.”",
    title: "Buyers search for you. Google shows your competitors.",
    problem: "Without technical SEO, schema and real content, good businesses stay invisible.",
    fix: "We fix the technical base, then publish content that matches what buyers search.",
    what: ["Technical SEO audit and fixes", "Schema, FAQ and metadata done properly", "Content planned around buyer intent", "Reporting tied to enquiries, not vanity"],
    outcome: "Traffic that arrives ready to buy." },
  { n: "04", badge: "Growth", slug: "digital-marketing", quote: "“We run ads and can’t tell what works.”",
    title: "You post, you run ads, and still can’t tell what pays.",
    problem: "Social, video and ads run in silos, with no tracking back to revenue.",
    fix: "We run social, video and paid campaigns as one funnel with clean tracking.",
    what: ["Social strategy and content in a consistent voice", "Video and ad creatives that earn attention", "Google and Meta campaigns with clean tracking", "Landing page and funnel optimisation"],
    outcome: "Every rupee traced back to a lead." },
];
export const compare = {
  cols: ["Freelancer", "Large agency", "RC Tech Solutions"],
  rows: [
    ["Design, development and SEO in one team", "Usually one skill", "Yes", "Yes"],
    ["You talk to the person building it", "Yes", "Rarely", "Yes"],
    ["Fixed quote in writing before work starts", "Varies", "Yes", "Yes"],
    ["Custom CRM / ERP capability", "Rare", "Sometimes", "Yes"],
    ["SEO and schema built in from day one", "Rarely", "Often an add-on", "Yes"],
    ["Tells you straight when it won’t work", "Varies", "Rarely", "Always"],
  ],
};
export const trust = [
  { t: "Secure by design", d: "Role-based access, audit logging and sensible defaults on every system we build." },
  { t: "Privacy-aware", d: "Consent flows and data-request handling built with India’s DPDP Act 2023 in mind." },
  { t: "Fast by default", d: "Next.js, optimised images and Core Web Vitals tuning, so Google and users both stay happy." },
  { t: "You stay in control", d: "Clean code, handover documentation and no lock-in to us." },
];
