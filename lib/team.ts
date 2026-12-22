/**
 * EDIT THIS FILE to match your real team.
 * - Add `name` for each person (leave it out to show just the role).
 * - Replace the photo by dropping a file at /public/team/<id>.jpg (4:5 portrait).
 * - Delete any role you do not have.
 */
export type Member = { id: string; role: string; name?: string; note?: string };
export type Department = { slug: string; title: string; summary: string; head: Member; members: Member[] };

export const founder = {
  id: "rahul", name: "Rahul Chauhan", role: "Founder & CEO",
  bio: [
    "Rahul is a full-stack developer with 5+ years of experience building high-conversion websites, CRMs and ERPs. He started RC Tech Solutions because he kept seeing agencies promise big and ship average.",
    "He still leads engineering and stays hands-on across web architecture, SEO strategy and content. He also builds products of his own, including VAIDYA ERP, a clinic management SaaS for Ayurveda.",
  ],
  linkedin: "https://www.linkedin.com/in/er-rahul-chauhan",
};

export const departments: Department[] = [
  {
    slug: "engineering", title: "Engineering",
    summary: "Websites, web apps, CRMs and ERPs. Next.js, Node, headless WordPress and Shopify, built clean and built to last.",
    head: { id: "rahul", role: "Head of Engineering", name: "Rahul Chauhan", note: "Also Founder & CEO" },
    members: [
      { id: "senior-developer", role: "Senior Full-Stack Developer" },
      { id: "frontend-developer", role: "Front-End Developer" },
      { id: "wordpress-developer", role: "WordPress & Shopify Developer" },
    ],
  },
  {
    slug: "design", title: "Design",
    summary: "Brand systems, UI/UX and conversion-led layouts. Clear first, beautiful second, both always.",
    head: { id: "design-lead", role: "Head of Design" },
    members: [{ id: "ui-ux-designer", role: "UI/UX Designer" }, { id: "graphic-designer", role: "Graphic Designer" }],
  },
  {
    slug: "seo-content", title: "SEO & Content",
    summary: "Technical SEO, schema, search strategy and writing that ranks and reads like a human wrote it.",
    head: { id: "seo-lead", role: "SEO Lead" },
    members: [{ id: "seo-specialist", role: "SEO Specialist" }, { id: "content-writer", role: "Content Writer" }],
  },
  {
    slug: "social-marketing", title: "Social & Marketing",
    summary: "Social media management, paid campaigns and funnels, tracked to leads and revenue.",
    head: { id: "social-lead", role: "Social Media Lead" },
    members: [{ id: "social-manager", role: "Social Media Manager" }, { id: "performance-marketer", role: "Performance Marketer" }],
  },
  {
    slug: "video", title: "Video & Creative",
    summary: "Reels, ad creatives, brand films and motion graphics that earn attention.",
    head: { id: "video-lead", role: "Video Lead" },
    members: [{ id: "video-editor", role: "Video Editor" }, { id: "motion-designer", role: "Motion Designer" }],
  },
];
