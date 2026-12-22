export type Extra = {
  statement: string; timeline: string; forYou: string[]; notFor: string[];
  fields: { name: string; label: string; options: string[] }[];
};
export const steps = [
  { n: "01", t: "Talk", d: "A direct call. We ask what you actually want to achieve and tell you if we are the right team." },
  { n: "02", t: "Plan", d: "Scope, timeline and price, fixed and in writing. No surprises later." },
  { n: "03", t: "Build", d: "Design and development in focused sprints. You see progress, not excuses." },
  { n: "04", t: "Grow", d: "We launch, track and keep improving what moves your numbers." },
];
export const budgets = ["Under ₹50k", "₹50k – ₹2L", "₹2L – ₹5L", "₹5L – ₹10L", "₹10L+", "Not sure yet"];
export const timelines = ["ASAP", "1 – 2 months", "3+ months", "Just exploring"];

export const extras: Record<string, Extra> = {
  "web-development": {
    statement: "Your website is your best salesperson. Most of them are asleep on the job.",
    timeline: "3 – 6 weeks",
    forYou: ["You want leads or sales from your site, not compliments.", "You are ready to give feedback fast and make decisions.", "You want one team accountable for design, code and SEO."],
    notFor: ["You want the cheapest template with your logo on it.", "You need it live in three days.", "You want to decide the design by committee of twelve."],
    fields: [{ name: "pages", label: "Approx. pages", options: ["1 – 5", "6 – 15", "15+"] }, { name: "existing", label: "Existing website?", options: ["Yes, rebuild it", "No, brand new"] }],
  },
  "crm-erp-development": {
    statement: "If your team lives in spreadsheets and WhatsApp, you do not have a system. You have a habit.",
    timeline: "6 – 16 weeks",
    forYou: ["Your process is specific and off-the-shelf tools keep failing you.", "You want to own the product, not rent seats forever.", "You can give us access to the people who actually use the process."],
    notFor: ["You have not figured out your process and want us to invent it from nothing.", "You want a clone of a famous tool at a tenth of the price.", "You will not involve your team in testing."],
    fields: [{ name: "team", label: "Team size", options: ["1 – 10", "11 – 50", "50+"] }, { name: "industry", label: "Industry", options: ["Healthcare", "Retail / D2C", "Services", "Education", "Other"] }],
  },
  "ui-ux-design": {
    statement: "Pretty gets compliments. Clear gets customers.",
    timeline: "2 – 4 weeks",
    forYou: ["You have a product or site that looks fine but does not convert.", "You want a design system, not one-off screens.", "You value a clear user flow over decoration."],
    notFor: ["You want us to copy a competitor pixel for pixel.", "You want unlimited revisions with no direction.", "You only need a logo."],
    fields: [{ name: "type", label: "What are we designing?", options: ["Website", "Web app / SaaS", "Mobile app", "Landing page"] }, { name: "figma", label: "Existing designs?", options: ["Yes", "No"] }],
  },
  "seo": {
    statement: "Page one in 30 days is a lie. Page one that actually pays is a plan.",
    timeline: "Results in 3 – 6 months",
    forYou: ["You can wait months for compounding results.", "You will let us fix the site, not just write blogs.", "You measure success in enquiries, not rankings alone."],
    notFor: ["You want guaranteed rankings in a month.", "You want thousands of junk backlinks.", "You will not publish good content."],
    fields: [{ name: "site", label: "Current website", options: ["Live site", "Under development", "No site yet"] }, { name: "goal", label: "Main goal", options: ["More leads", "Online sales", "Local visibility", "Brand authority"] }],
  },
  "social-media-marketing": {
    statement: "Posting daily is not a strategy. Posting for the right buyer is.",
    timeline: "Monthly retainer",
    forYou: ["You want authority and enquiries, not just followers.", "You can give us access to your expertise and stories.", "You will commit for at least three months."],
    notFor: ["You want viral overnight.", "You want to buy followers.", "You expect results without sharing real stories or proof."],
    fields: [{ name: "platform", label: "Priority platform", options: ["LinkedIn", "Instagram", "Facebook", "Not sure"] }, { name: "posting", label: "Currently posting?", options: ["Yes, regularly", "Sometimes", "Not at all"] }],
  },
  "video-production": {
    statement: "Attention is expensive. Earn it in the first two seconds.",
    timeline: "3 – 10 days per batch",
    forYou: ["You have footage or ideas and need them cut to perform.", "You want a repeatable monthly content engine.", "You are fine giving clear references."],
    notFor: ["You want a feature film on a reel budget.", "You want trending audio spam with no strategy.", "You cannot give approvals on time."],
    fields: [{ name: "format", label: "Format", options: ["Reels / Shorts", "Ad creatives", "Brand film", "Motion graphics"] }, { name: "footage", label: "Footage ready?", options: ["Yes", "Need shoot guidance"] }],
  },
  "digital-marketing": {
    statement: "If you cannot trace a rupee to a lead, you are not marketing. You are donating.",
    timeline: "Setup 1 – 2 weeks, then ongoing",
    forYou: ["You have an offer that sells and want to scale it.", "You will let us fix tracking and landing pages first.", "You can commit a real, testable ad budget."],
    notFor: ["You want sales with a tiny budget and no landing page.", "You judge success by impressions.", "You will switch strategy every week."],
    fields: [{ name: "channel", label: "Channel", options: ["Google Ads", "Meta Ads", "Both", "Not sure"] }, { name: "spend", label: "Monthly ad budget", options: ["Under ₹30k", "₹30k – ₹1L", "₹1L+", "Not decided"] }],
  },
};
