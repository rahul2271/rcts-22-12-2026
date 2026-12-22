export type GuideSection = { id: string; h: string; p: string[]; list?: string[] };
export type Guide = { title: string; intro: string; sections: GuideSection[] };

export const serviceGuides: Record<string, Guide> = {
  "web-development": {
    title: "Web development: the practical guide",
    intro: "A website is not an expense line. It is the one salesperson that works every hour you do not. Here is how we think about building one that earns its keep.",
    sections: [
      { id: "what", h: "What a business website is actually for", p: ["Most sites fail because they try to say everything. A business website has three jobs: make a stranger trust you in seconds, answer the question that brought them, and make the next step obvious.", "If a visitor cannot tell what you do, who it is for and what to do next within five seconds, the design does not matter. We start with that, not with colours."] },
      { id: "how", h: "How we build it", p: ["We build in Next.js because it gives you speed, security and clean SEO without the baggage of heavy page-builder themes. Content-heavy sections, like blogs, can run on headless WordPress so your team keeps an easy editor.", "Every build includes the parts people forget: metadata, structured data, sitemap, redirects, analytics, spam-protected forms and a launch checklist."], list: ["Messaging and page structure first, design second", "Mobile-first layouts tested on real devices", "Core Web Vitals tuned before launch, not after", "Forms wired to your CRM or sheet, with spam protection", "Documentation and a clean handover"] },
      { id: "mistakes", h: "Mistakes we fix again and again", p: ["The same problems show up on almost every site we audit. None of them are hard to fix, which is exactly why leaving them is expensive."], list: ["Slow pages caused by oversized images and plugin bloat", "No clear call to action above the fold", "Pages with no unique title, description or heading structure", "Forms that email to an inbox nobody checks", "A redesign that ignores old URLs and loses existing rankings"] },
      { id: "cost", h: "What affects cost and timeline", p: ["Price follows scope. The big drivers are the number of unique page types, custom features such as booking or payments, how much content we write, and integrations with other tools.", "A focused marketing site usually takes three to six weeks. We give you a fixed quote and a timeline in writing after a short call, so you know both before we start."] },
    ],
  },
  "crm-erp-development": {
    title: "Custom CRM and ERP development: what to know before you build",
    intro: "Software should fit your process, not the other way round. Here is when custom makes sense, and how we keep it from becoming a money pit.",
    sections: [
      { id: "when", h: "When custom beats off-the-shelf", p: ["If an existing tool fits, use it. We will tell you. Custom starts to win when your process is genuinely specific, when per-seat pricing eats your margin, or when the software itself is the product you want to own.", "The warning sign is a team that keeps working around its tools: spreadsheets on the side, copy-pasting between systems, WhatsApp as a database."] },
      { id: "approach", h: "How we approach it", p: ["We map your real process before writing code, then build the module that hurts most first. You get something usable early, and the system grows from real use rather than guesses.", "We have built this way for our own products and for clients. VAIDYA ERP, our clinic management SaaS, covers records, pharmacy, payments and compliance. TeleAlle is a telecalling CRM for hospital teams."], list: ["Process mapping and a clear scope", "Role-based access, so people see only what they need", "Audit logs and sensible data protection by default", "Integrations with WhatsApp, payments, email and accounting", "Training, documentation and support after rollout"] },
      { id: "mistakes", h: "Where custom projects go wrong", p: ["Most failures are not technical. They come from unclear scope, no owner on the client side, and trying to build everything in version one."], list: ["Building every feature before proving the core workflow", "Skipping user testing with the people who will use it daily", "Ignoring data migration until the end", "No plan for support and change after launch"] },
      { id: "cost", h: "Cost and timeline", p: ["Cost depends on modules, user roles, integrations and data volume. A focused CRM often takes six to twelve weeks. A full ERP is staged in phases over several months.", "We quote by phase, so you can start small, see value and decide how far to go."] },
    ],
  },
  "ui-ux-design": {
    title: "UI/UX design: clear first, beautiful second",
    intro: "Design is not decoration. It decides where people look, what they trust and whether they act. Here is how we approach it.",
    sections: [
      { id: "what", h: "What good UI/UX does", p: ["UX is how it works. UI is how it looks and feels. Good design makes the right action obvious and the wrong action hard, without the visitor noticing.", "On a sales site that means a clear path to enquiry. In a product it means people finish tasks without asking for help."] },
      { id: "process", h: "Our process", p: ["We start with who the user is and what they are trying to do, then sketch flows before touching visual design. Layouts are designed mobile-first, because that is where most of your traffic sits."], list: ["Research and competitor review", "User flows and wireframes", "High-fidelity design in Figma", "Interactive prototype for feedback", "Design system and developer-ready handoff"] },
      { id: "mistakes", h: "Common design mistakes", p: ["Designers love options. Users love clarity. Most weak interfaces suffer from the same few issues."], list: ["Too many equal-weight buttons, so nothing stands out", "Low-contrast text that looks elegant and is unreadable", "Hidden navigation on desktop to look minimal", "Forms that ask for everything at once", "Inconsistent components that make a product feel unfinished"] },
      { id: "cost", h: "Cost and timeline", p: ["Scope drives price: number of screens, depth of research, and whether you need a full design system. A marketing site design often takes two to four weeks, a product UI longer.", "Because our developers sit in the same team, the design that gets approved is the design that gets built."] },
    ],
  },
  seo: {
    title: "SEO for businesses that want enquiries, not just traffic",
    intro: "Rankings are a means, not the goal. Here is how we plan SEO so it connects to leads and revenue.",
    sections: [
      { id: "what", h: "What SEO really is", p: ["SEO is making it easy for search engines to understand your business and for buyers to choose you once they land. It combines technical health, relevant content and trust signals.", "It compounds. Work done in month one keeps paying in month twelve, which is why it is one of the most cost-effective channels for patient businesses."] },
      { id: "approach", h: "How we approach it", p: ["We fix the technical base first, then target the searches that lead to revenue, then build content and authority around them. Everything is tracked against enquiries, not just positions."], list: ["Technical audit: crawling, indexing, speed, structure", "Keyword and intent mapping to each page", "On-page optimisation, schema and FAQ markup", "Content planned around real buyer questions", "Local SEO and Google Business Profile where it matters", "Monthly reporting tied to leads"] },
      { id: "mistakes", h: "SEO mistakes that cost months", p: ["Most wasted SEO effort comes from the same few habits."], list: ["Publishing thin articles to hit a posting schedule", "Targeting vague head terms instead of buyer-intent searches", "Ignoring technical issues because content feels more fun", "Buying links or using networks that risk penalties", "Changing site structure without redirects"] },
      { id: "cost", h: "How long it takes and what affects cost", p: ["Technical fixes can show movement in weeks. Competitive terms usually take four to six months. Anyone promising page one in thirty days is guessing or lying.", "Cost depends on competition, site size and how much content is needed. We scope after a short audit."] },
    ],
  },
  "social-media-marketing": {
    title: "Social media marketing that builds authority",
    intro: "Posting daily is not a strategy. Posting for the right buyer, consistently, with a point of view, is. Here is how we run it.",
    sections: [
      { id: "what", h: "What social media can and cannot do", p: ["Social builds familiarity and trust, which shortens sales cycles. It rarely closes deals alone. Treat it as the place people check you out after they hear your name.", "For B2B, LinkedIn is usually first. For visual and consumer brands, Instagram leads. We choose by where your buyers actually are."] },
      { id: "approach", h: "How we approach it", p: ["We define who you speak to and what you stand for, then build a content system around that: formats, themes, a calendar and a feedback loop from real engagement."], list: ["Positioning and platform strategy", "Content calendar with a consistent voice", "Posts, carousels, reels and stories", "Community management and replies", "Monthly review of what actually drove enquiries"] },
      { id: "mistakes", h: "Mistakes we see", p: ["Most accounts stall for predictable reasons."], list: ["Generic content that could belong to any company", "Chasing followers instead of the right audience", "Inconsistent posting that resets momentum", "No link between social and the website or CRM", "Ignoring comments and messages"] },
      { id: "cost", h: "Cost and commitment", p: ["Social works as a monthly engagement. Price depends on platforms, content volume and whether video is included. Expect momentum in two to three months, not days. We agree scope and terms upfront."] },
    ],
  },
  "video-production": {
    title: "Video and creative that holds attention",
    intro: "You have a couple of seconds before someone scrolls. Here is how we make video that earns the next ten.",
    sections: [
      { id: "what", h: "Why video matters now", p: ["Short-form video is the default way people discover brands. It also lifts landing page and ad performance when done well.", "Good video is not about expensive cameras. It is about a strong hook, clear structure and editing that respects attention."] },
      { id: "approach", h: "How we work", p: ["We plan the hook and structure first, then edit for pace, captions and sound. We can work from footage you already have or guide your shoots."], list: ["Hook-first scripting", "Editing, captions and sound design", "Formats for Reels, Shorts, LinkedIn and ads", "Motion graphics and explainers", "Batch delivery so you stay consistent"] },
      { id: "mistakes", h: "Common video mistakes", p: ["The same few errors weaken most brand videos."], list: ["Slow intros before any value", "No captions, though most people watch on mute", "One format forced onto every platform", "Great footage with no clear call to action"] },
      { id: "cost", h: "Cost and timeline", p: ["Price depends on length, complexity and volume. A batch of short edits often takes a few days. Motion graphics and explainers take longer. We agree revisions and delivery upfront."] },
    ],
  },
  "digital-marketing": {
    title: "Digital marketing and paid ads, done accountably",
    intro: "Ad platforms are expensive when you guess and profitable when you measure. Here is how we run campaigns you can actually audit.",
    sections: [
      { id: "what", h: "What paid marketing is good for", p: ["Ads buy speed. Search ads catch people ready to buy. Social ads create demand and retarget visitors. SEO and content build the long game alongside them.", "Without good tracking and a strong landing page, ads just burn money faster."] },
      { id: "approach", h: "How we approach campaigns", p: ["We fix tracking and the landing page before spending big, then test hooks, audiences and offers in a structured way, cutting losers and scaling winners."], list: ["Clean conversion tracking with GA4 and Tag Manager", "Campaign structure built around intent", "Creative testing with clear hypotheses", "Landing pages that match the ad", "Weekly reporting with cost per lead and revenue"] },
      { id: "mistakes", h: "Where ad budgets leak", p: ["Most wasted spend traces back to a short list of problems."], list: ["Broad keywords that attract the wrong clicks", "Sending traffic to a generic homepage", "No offline or CRM tracking, so quality is invisible", "Changing everything weekly so nothing is learned", "Judging success by clicks and impressions"] },
      { id: "cost", h: "Budget and management fees", p: ["You need enough budget to gather meaningful data, and we advise honestly even if that means starting smaller. You keep ownership of your ad accounts and see where every rupee goes."] },
    ],
  },
};

export const industryGuides: Record<string, Guide> = {
  "healthcare-clinics": { title: "Digital growth for clinics and hospitals", intro: "Patients search, compare and then call. Here is how a clinic wins at each step.", sections: [
    { id: "wrong", h: "What goes wrong online for clinics", p: ["Most clinic websites describe services but never help someone book. Appointments live in registers and phone calls, follow-ups slip, and records sit in different places.", "Search visibility often depends on a half-filled Google Business Profile and a site with no local pages."] },
    { id: "right", h: "What a strong setup looks like", p: ["A clear booking path, fast mobile pages, local search presence and a back-office system that tracks every enquiry through to treatment."], list: ["Local SEO and a complete Google Business Profile", "Service and doctor pages with schema", "Online booking and reminders", "Patient records with roles and audit logs", "Telecalling dashboards for follow-up"] },
    { id: "how", h: "How we work with healthcare", p: ["We built VAIDYA ERP and TeleAlle, so the workflows and roles are familiar. We build consent and data-request handling with India’s DPDP Act 2023 in mind, and we recommend your legal team review your policies."] } ] },
  "ayurveda-wellness": { title: "Growth for Ayurveda and wellness brands", intro: "Authenticity is your strength. The goal is to show it clearly and make it easy to act on.", sections: [
    { id: "wrong", h: "Where wellness brands lose trust", p: ["Generic stock imagery, vague claims and a clinic experience that does not translate online make real expertise look ordinary."] },
    { id: "right", h: "What works", p: ["Honest, educational content, a calm and credible design, and systems that keep patients coming back."], list: ["Educational content about treatments", "Calm, trustworthy brand and web design", "Local search for clinic visits", "Scheduling, pharmacy and follow-up software", "Instagram and video that show the real practice"] },
    { id: "how", h: "How we work", p: ["We built VAIDYA ERP for Ayurvedic clinics, and we help wellness brands with the website, brand and campaigns around them."] } ] },
  "ecommerce-d2c": { title: "Growth for e-commerce and D2C brands", intro: "Traffic is rented. Conversion and repeat purchase are what you own.", sections: [
    { id: "wrong", h: "Where stores leak revenue", p: ["Slow product pages, weak photography, confusing checkout and ads sent to the wrong pages quietly cap growth."] },
    { id: "right", h: "What a strong store does", p: ["Fast, persuasive product pages, a frictionless checkout and ads built around tested creative, all measured end to end."], list: ["Shopify or custom storefront built for speed", "Product pages that answer objections", "Indian payment gateways and shipping set up properly", "Abandoned cart and email flows", "Meta and Google campaigns with clean tracking"] },
    { id: "how", h: "How we work", p: ["We are currently rebranding and rebuilding a perfume store as it moves from shop and temple sales to individual luxury buyers, so brand, site and campaigns are designed together."] } ] },
  "real-estate": { title: "Lead generation for real estate", intro: "Enquiries are cheap to get and expensive to waste. Speed of follow-up decides who wins the deal.", sections: [
    { id: "wrong", h: "What goes wrong", p: ["Listings get views but leads arrive across portals, calls and chats with no single place to track them. Hours pass before anyone replies."] },
    { id: "right", h: "What a strong setup looks like", p: ["Focused landing pages per project, ads that match them, and a system that assigns and chases every lead."], list: ["Project landing pages built to convert", "Google and Meta campaigns with source tracking", "Lead capture into a CRM with auto-assignment", "Follow-up reminders and site-visit scheduling", "Local SEO for area searches"] },
    { id: "how", h: "How we work", p: ["We set up tracking first so you know which campaign brings serious buyers, then optimise towards cost per qualified lead."] } ] },
  "education-coaching": { title: "Admissions growth for institutes and coaches", intro: "Enquiries are not admissions. The gap is follow-up, proof and clarity.", sections: [
    { id: "wrong", h: "What goes wrong", p: ["Parents and students enquire, then hear nothing for a day. Counsellors track leads in spreadsheets. Content does not show the quality of teaching."] },
    { id: "right", h: "What works", p: ["A clear offer per course, fast follow-up and visible proof of results and teaching."], list: ["Course and batch landing pages", "Meta and Google campaigns for admissions", "A CRM for counsellors with reminders", "WhatsApp and email automation", "Short video that shows real teaching"] },
    { id: "how", h: "How we work", p: ["We connect the ad, the page and the follow-up so each enquiry has an owner and a next step."] } ] },
  "saas-startups": { title: "Building and growing a SaaS or startup", intro: "Ship something real, then make sure the right people can find it.", sections: [
    { id: "wrong", h: "Where startups stall", p: ["Months go into building before anyone validates the idea, and then the product launches with no marketing site, no SEO and no distribution plan."] },
    { id: "right", h: "What works", p: ["A tightly scoped MVP, a clear product UI and a marketing site built for search from the start."], list: ["MVP scoping and a fast first release", "Clean product UI and onboarding", "Marketing site with technical SEO", "LinkedIn and content for B2B reach", "Analytics wired in from day one"] },
    { id: "how", h: "How we work", p: ["VAIDYA ERP is our own multi-tenant SaaS, built with Next.js, NestJS and MongoDB, so we have been through the same decisions as our clients."] } ] },
  "professional-services": { title: "Visibility for professional firms and consultants", intro: "In your field, credibility decides who gets the call. Your online presence should prove it before the first meeting.", sections: [
    { id: "wrong", h: "What goes wrong", p: ["Dated sites undersell real expertise. Work comes through referrals only, so growth depends on who you happen to know."] },
    { id: "right", h: "What works", p: ["Authority-led pages for each service, content that demonstrates expertise, and a founder voice on LinkedIn."], list: ["Clear service and location pages", "Schema and FAQs for rich results", "Insight articles that show real expertise", "LinkedIn presence for you and the firm", "Enquiry forms that qualify leads"] },
    { id: "how", h: "How we work", p: ["We draft in your voice from your input, then you approve everything before it goes live."] } ] },
  "home-services-trades": { title: "Local visibility for home services and trades", intro: "When something breaks, people call whoever shows up first and looks trustworthy.", sections: [
    { id: "wrong", h: "What goes wrong", p: ["Incomplete Google profiles, no website or a slow one, and ads that generate clicks but not calls."] },
    { id: "right", h: "What works", p: ["A strong Google Business Profile, fast local pages for each service and area, and tracked calls."], list: ["Google Business Profile optimisation", "Service-area landing pages", "Search ads for emergency intent", "Call and WhatsApp tracking", "A simple process to ask happy customers for reviews"] },
    { id: "how", h: "How we work", p: ["We keep it practical and measurable: calls and booked jobs, not vanity metrics."] } ] },
};
