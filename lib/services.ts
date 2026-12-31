export type FAQ = { q: string; a: string };
export type Service = {
  slug: string; title: string; short: string; headline: string; intro: string;
  deliverables: string[]; faqs: FAQ[]; keywords: string[];
};

export const services: Service[] = [
  {
    slug: "web-development",
    title: "Web Development",
    short: "Fast, high-conversion websites built on Next.js. Built to sell, not to sit there.",
    headline: "A website is either making you money or costing you money.",
    intro: "Your website should bring enquiries, not just sit online. We plan the pages your buyers search for, write clear copy and build a fast Next.js site with calls to action that are easy to find.",
    deliverables: ["Custom Next.js build, no bloated page-builder themes", "Core Web Vitals tuned for Google", "Conversion-focused page structure and CTAs", "Headless WordPress for blogs and content", "Analytics, tracking and lead capture wired in", "Hosting, security and handover documentation"],
    keywords: ["web development company Mohali", "Next.js development agency India", "high conversion website development"],
    faqs: [
      { q: "How long does a business website take?", a: "A focused marketing website takes 3 to 6 weeks. Larger builds with custom features take longer. We give you a fixed timeline before work starts, not after." },
      { q: "Why Next.js and not WordPress or Wix?", a: "Next.js is faster, more secure and easier to scale. We still use WordPress where it is genuinely better, as a headless CMS for blogs, so your team gets an easy editor without a slow front end." },
      { q: "Will my website rank on Google?", a: "We build SEO into the foundation: clean structure, schema, fast loads, proper metadata. Rankings also depend on content and competition, and we will tell you honestly what to expect." },
    ],
  },
  {
    slug: "crm-erp-development",
    title: "CRM & ERP Development",
    short: "Custom software that runs your operations. Built around your process, not a template.",
    headline: "Stop forcing your business into software that was not built for it.",
    intro: "When leads live in chats and spreadsheets, follow-ups get missed. We build a CRM or ERP around how your team actually works, so every lead, task and order has an owner and a status.",
    deliverables: ["Requirement mapping before a single line of code", "Role-based dashboards and access control", "Lead, sales, billing and inventory modules", "Reports and analytics your team will actually use", "Integrations with payments, WhatsApp, email and more", "Training, support and ongoing improvement"],
    keywords: ["custom CRM development India", "ERP software development company", "healthcare CRM development"],
    faqs: [
      { q: "Custom CRM or an existing tool like Zoho?", a: "If an existing tool fits your process, use it. We will say so. Custom makes sense when your workflow is specific, when you need to own the product, or when per-user licence fees are bleeding you." },
      { q: "Do you build industry-specific systems?", a: "Yes. We have built clinic management and healthcare CRM products, and we design software around the workflow of the industry it serves." },
      { q: "What does custom ERP development cost?", a: "It depends entirely on scope. After a short discovery call we give you a fixed quote with phases, so you are never guessing." },
    ],
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    short: "Interfaces that look premium and guide people to act.",
    headline: "Pretty is cheap. Clear is what converts.",
    intro: "Good design removes doubt. We map what your visitor needs to decide, then design screens that answer it in order, from first view to enquiry or checkout.",
    deliverables: ["Brand-aligned design systems", "Wireframes and clickable prototypes", "Mobile-first responsive layouts", "Conversion-led landing page design", "Dashboard and SaaS product UI", "Developer-ready handoff in Figma"],
    keywords: ["UI UX design agency Mohali", "website design company Punjab", "SaaS UI design"],
    faqs: [
      { q: "Do you design only, or design and build?", a: "Both. You can hire our designers alone, or get design and development under one roof so nothing gets lost in translation." },
      { q: "How many revisions do I get?", a: "Reasonable rounds are included and defined upfront. We would rather get direction right early than burn weeks on endless tweaks." },
    ],
  },
  {
    slug: "seo",
    title: "SEO",
    short: "Technical, on-page and content SEO that pulls in buyers, not just traffic.",
    headline: "Traffic that does not buy is a vanity metric.",
    intro: "SEO is about being found by people ready to buy. We fix technical problems, match each page to real search intent, improve local presence and report what changed. No ranking guarantees.",
    deliverables: ["Full technical SEO audit and fixes", "Keyword and search-intent strategy", "On-page optimisation, schema and FAQ markup", "High-value content planning and writing", "Local SEO and Google Business Profile", "Monthly reporting tied to leads"],
    keywords: ["SEO company Mohali", "SEO services India", "technical SEO agency"],
    faqs: [
      { q: "How long before SEO shows results?", a: "Expect early movement in 8 to 12 weeks and meaningful growth in 4 to 6 months. Anyone promising page one in 30 days is lying to you." },
      { q: "Do you guarantee rankings?", a: "No, and nobody honest does. We guarantee the work, the transparency and the reporting." },
    ],
  },
  {
    slug: "social-media-marketing",
    title: "Social Media Marketing",
    short: "Content and management that builds authority and brings enquiries.",
    headline: "Posting daily is not a strategy.",
    intro: "Posting more is not a strategy. We plan content around your buyer’s questions and objections, produce it consistently and track which posts lead to conversations.",
    deliverables: ["Platform strategy and content calendar", "Post, carousel and reel creatives", "Copywriting in a consistent brand voice", "Community management", "Paid social campaigns", "Monthly performance reports"],
    keywords: ["social media management Mohali", "LinkedIn content agency India"],
    faqs: [
      { q: "Which platforms should my business be on?", a: "Where your buyers are. B2B usually means LinkedIn first. Consumer brands lean on Instagram. We recommend based on your audience, not trends." },
    ],
  },
  {
    slug: "video-production",
    title: "Video & Creative",
    short: "Video editing and creatives that stop the scroll and sell.",
    headline: "Attention is expensive. Earn it.",
    intro: "People decide quickly whether to keep watching. We script a clear hook, show the product or proof early and edit for the platform where the video will run.",
    deliverables: ["Reels and short-form edits", "Ad creatives and product videos", "Motion graphics and explainers", "Brand and testimonial films", "Thumbnails, banners and social assets"],
    keywords: ["video editing services India", "creative agency Mohali"],
    faqs: [
      { q: "Do you shoot footage or only edit?", a: "We edit and produce from your footage, and can plan and direct shoots for larger projects. Tell us the goal and we will scope it properly." },
    ],
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    short: "Performance campaigns measured on leads and revenue.",
    headline: "Every rupee tracked. Every campaign accountable.",
    intro: "Traffic without tracking is guesswork. We connect ads, landing pages and follow-up, so you can see which spend produces enquiries and cut what does not.",
    deliverables: ["Google and Meta ad campaigns", "Landing pages built for the campaign", "Conversion tracking and GA4 / GTM setup", "A/B testing and funnel optimisation", "Transparent weekly reporting"],
    keywords: ["digital marketing agency Mohali", "performance marketing India"],
    faqs: [
      { q: "What ad budget do I need?", a: "Enough to gather meaningful data. We assess your market and advise honestly, even if that means starting smaller." },
    ],
  },
];
export const getService = (slug: string) => services.find((s) => s.slug === slug);

export const homeFaqs: FAQ[] = [
  { q: "What does RC Tech Solutions do?", a: "We are a full-service digital agency in Mohali, Punjab. Our in-house team builds high-conversion websites, custom CRMs and ERPs, and handles UI/UX design, SEO, video, social media and digital marketing." },
  { q: "Who is behind RC Tech Solutions?", a: "Rahul Chauhan, a full-stack developer with 5+ years of experience, founded and leads the company. He is hands-on across architecture, SEO and delivery." },
  { q: "Do you work with clients outside Mohali and India?", a: "Yes. Most work happens remotely through video calls and project tools, with clients across India and overseas." },
  { q: "How much does a website cost?", a: "It depends on scope, pages and features. After a short call we give you a fixed quote with no hidden extras." },
  { q: "Why should I hire you over a cheaper freelancer?", a: "A freelancer is one person. You get developers, designers, SEO and marketing in one team, accountable to one lead. We are also upfront when something will not work." },
  { q: "Do you offer support after launch?", a: "Yes. We offer maintenance, security updates, performance monitoring and ongoing growth work." },
];
