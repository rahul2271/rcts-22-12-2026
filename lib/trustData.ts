/** EDIT to match what you really offer. Anything you cannot stand behind, delete. */
export const commitments = [
  { t: "Fixed scope and price, in writing", d: "You know what you get, when you get it and what it costs before we start. No surprise invoices." },
  { t: "You own what we build", d: "Code, designs and data are handed over to you with documentation. No lock-in to us." },
  { t: "Progress you can see", d: "Work moves in short sprints with regular check-ins, so nothing is a mystery until launch day." },
  { t: "Straight talk, including “no”", d: "If an idea will not work or the budget cannot support it, we tell you on day one." },
];
export const engagement = [
  { t: "Fixed-scope project", for: "Websites, apps, CRMs and ERPs with a clear brief", pts: ["Fixed quote and timeline", "Design, build, launch", "Handover and post-launch support"], cta: "Plan a project" },
  { t: "Growth retainer", for: "SEO, social, content, video and paid campaigns", pts: ["Monthly plan and reporting", "Dedicated specialists", "Tracked to leads and revenue"], cta: "Discuss growth", featured: true },
  { t: "Dedicated team", for: "Larger or long-running product and platform work", pts: ["Developers, designers and QA embedded in your roadmap", "Founder-level oversight", "Scales up or down with you"], cta: "Talk to the founder" },
];
export const fit = {
  yes: ["You see your website or software as a revenue tool, not a cost.", "A decision-maker can join the conversation.", "You have a real budget for real work.", "You want a partner who will push back when needed."],
  no: ["You want the cheapest possible quote.", "You need everything live in days.", "You want to be told only what you want to hear.", "You are not ready to share access, content or feedback."],
};
/** Add real client logos: { name: "Acme", src: "/clients/acme.svg", href?: "https://..." } and drop files in /public/clients. Hidden while empty. */
export const clients: { name: string; src: string; href?: string }[] = [];
/** Add your real review profiles, e.g. { label: "Google reviews", href: "https://g.page/...", note: "4.9 · 32 reviews" }. Hidden while empty. */
export const reviewLinks: { label: string; href: string; note?: string }[] = [];
