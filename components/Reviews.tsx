import { getReviewData } from "@/lib/googleReviews";
import ReviewsMarquee, { GoogleG, Stars } from "./ReviewsMarquee";
import Words from "./Words";

export default async function Reviews({ compact = false }: { compact?: boolean }) {
  const d = await getReviewData();
  if (!d) return null;
  return (
    <section className={`relative overflow-hidden border-y border-line bg-coal ${compact ? "py-16" : "py-24 md:py-32"}`} aria-label="Google reviews">
      {d.sample && <p className="mx-auto mb-8 w-fit rounded-full bg-amber-100 px-4 py-1.5 font-mono text-xs text-amber-800">SAMPLE DATA · design preview only · not real reviews</p>}
      <div className="container-x mb-12 flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <div>
          <p className="eyebrow mb-4">Reviews</p>
          {compact ? <h2 className="h-display text-3xl md:text-4xl">What clients say on Google</h2> : <Words as="h2" text="Don’t take our word. *Take theirs.*" className="h-display text-4xl md:text-6xl" />}
        </div>
        <div className="flex items-center gap-5 rounded-2xl border border-line bg-ink px-6 py-4">
          <GoogleG s={34} />
          <div><div className="flex items-center gap-2"><span className="font-display text-3xl font-semibold">{d.sample ? "5.0" : d.rating.toFixed(1)}</span><Stars n={d.rating} size={18} /></div>
            <p className="text-xs text-mute">{d.count ? `Based on ${d.count} Google review${d.count === 1 ? "" : "s"}` : "Google reviews"}</p></div>
          {d.writeUrl && <a href={d.writeUrl} target="_blank" rel="noopener noreferrer" className="btn !px-4 !py-2.5 text-xs">Write a review</a>}
        </div>
      </div>
      <ReviewsMarquee reviews={d.reviews} />
      {d.mapsUrl && <p className="container-x mt-8 text-xs text-mute"><a href={d.mapsUrl} target="_blank" rel="noopener noreferrer" className="underline">See all reviews on Google Maps</a></p>}
    </section>
  );
}
