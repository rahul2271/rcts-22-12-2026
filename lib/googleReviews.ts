import { manualReviews, manualSummary, previewReviews, type ReviewData } from "./reviews";

export async function getReviewData(): Promise<ReviewData | null> {
  const key = process.env.GOOGLE_PLACES_API_KEY, id = process.env.GOOGLE_PLACE_ID;
  if (key && id) {
    try {
      const r = await fetch(`https://places.googleapis.com/v1/places/${id}`, {
        headers: { "X-Goog-Api-Key": key, "X-Goog-FieldMask": "rating,userRatingCount,reviews,googleMapsUri" }, next: { revalidate: 86400 },
      });
      if (r.ok) {
        const j = await r.json();
        const reviews = (j.reviews || []).map((x: any) => ({ name: x.authorAttribution?.displayName || "Google user", rating: x.rating || 5, text: x.text?.text || x.originalText?.text || "", when: x.relativePublishTimeDescription || "", photo: x.authorAttribution?.photoUri, url: x.authorAttribution?.uri })).filter((x: any) => x.text);
        if (j.rating && reviews.length) return { rating: j.rating, count: j.userRatingCount || reviews.length, reviews, mapsUrl: j.googleMapsUri, writeUrl: `https://search.google.com/local/writereview?placeid=${id}` };
      }
    } catch { /* fall through */ }
  }
  if (manualReviews.length && manualSummary.rating) return { ...manualSummary, reviews: manualReviews, writeUrl: manualSummary.writeUrl || undefined, mapsUrl: manualSummary.mapsUrl || undefined };
  if (process.env.NEXT_PUBLIC_REVIEWS_PREVIEW === "1") return { rating: 5, count: 0, reviews: previewReviews, sample: true };
  return null;
}
