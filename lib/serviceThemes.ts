import type { CSSProperties } from "react";
/** Per-service accent colours (RGB triplets). The whole page re-colours from these. */
export const themes: Record<string, { a: string; b: string }> = {
  "web-development": { a: "79 70 229", b: "124 58 237" },
  "crm-erp-development": { a: "15 118 110", b: "14 116 144" },
  "ui-ux-design": { a: "162 28 175", b: "109 40 217" },
  seo: { a: "4 120 87", b: "77 124 15" },
  "social-media-marketing": { a: "190 18 60", b: "194 65 12" },
  "video-production": { a: "185 28 28", b: "180 83 9" },
  "digital-marketing": { a: "37 99 235", b: "14 116 144" },
};
export const themeStyle = (slug: string): CSSProperties => {
  const t = themes[slug] || themes["web-development"];
  return { ["--accent" as any]: t.a, ["--accent2" as any]: t.b };
};
