export type Review = { name: string; rating: number; text: string; when: string; photo?: string; url?: string };
export type ReviewData = { rating: number; count: number; reviews: Review[]; writeUrl?: string; mapsUrl?: string; sample?: boolean };

/** Option A (recommended): set GOOGLE_PLACES_API_KEY + GOOGLE_PLACE_ID and real reviews load automatically.
 *  Option B: paste real reviews here exactly as they appear on Google. Never invent or edit them. */
export const manualReviews: Review[] = [];
export const manualSummary = { rating: 0, count: 0, writeUrl: "", mapsUrl: "" };

/** Design preview only (NEXT_PUBLIC_REVIEWS_PREVIEW=1). Labelled SAMPLE on the page. NEVER ship this to production. */
export const previewReviews: Review[] = [
  { name: "Sample Reviewer A", rating: 5, when: "2 weeks ago", text: "Sample text showing how a five-star review looks in this layout. Replace with real Google reviews." },
  { name: "Sample Reviewer B", rating: 5, when: "a month ago", text: "Another placeholder so you can judge spacing, line clamps and the scrolling animation. Not a real customer." },
  { name: "Sample Reviewer C", rating: 4, when: "2 months ago", text: "A shorter placeholder review." },
  { name: "Sample Reviewer D", rating: 5, when: "3 months ago", text: "This card exists only to preview the design. Real reviews load from Google when you add your Places API key and Place ID." },
  { name: "Sample Reviewer E", rating: 5, when: "4 months ago", text: "Placeholder text for layout testing only." },
  { name: "Sample Reviewer F", rating: 5, when: "5 months ago", text: "Placeholder text for layout testing only. Not a testimonial." },
];
