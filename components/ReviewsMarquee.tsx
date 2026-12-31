"use client";
import Marquee from "./Marquee";
import type { Review } from "@/lib/reviews";

export function Stars({ n, size = 16 }: { n: number; size?: number }) {
  return <span className="inline-flex gap-0.5" aria-label={`${n} out of 5 stars`}>{[1, 2, 3, 4, 5].map((i) => <svg key={i} width={size} height={size} viewBox="0 0 24 24" aria-hidden><path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" fill={i <= Math.round(n) ? "#FBBC04" : "#E3E7F3"} /></svg>)}</span>;
}
export const GoogleG = ({ s = 18 }: { s?: number }) => (
  <svg width={s} height={s} viewBox="0 0 48 48" aria-label="Google"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.800 2.400 30.300 0 24 0 14.600 0 6.500 5.400 2.600 13.200l7.900 6.100C12.400 13.600 17.700 9.500 24 9.500z" /><path fill="#4285F4" d="M46.500 24.500c0-1.600-.1-3.100-.4-4.500H24v9h12.700c-.6 3-2.200 5.500-4.700 7.200l7.600 5.900c4.400-4.100 6.900-10.100 6.900-17.600z" /><path fill="#FBBC05" d="M10.500 28.700c-.5-1.400-.8-3-.8-4.700s.3-3.200.8-4.700l-7.900-6.100C.9 16.500 0 20.100 0 24s.9 7.500 2.600 10.800l7.900-6.100z" /><path fill="#34A853" d="M24 48c6.500 0 11.900-2.100 15.900-5.800l-7.600-5.900c-2.100 1.400-4.900 2.300-8.300 2.300-6.300 0-11.600-4.100-13.500-9.800l-7.900 6.100C6.500 42.600 14.600 48 24 48z" /></svg>
);
function Card({ r }: { r: Review }) {
  return (
    <figure className="flex h-full w-[280px] shrink-0 flex-col justify-between rounded-2xl border border-line bg-ink p-6 shadow-[0_10px_40px_-25px_rgba(11,16,32,.35)] md:w-[360px]">
      <div>
        <div className="flex items-center gap-3">
          {r.photo ? <img src={r.photo} alt="" referrerPolicy="no-referrer" className="h-10 w-10 rounded-full object-cover" /> : <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] font-display text-sm font-semibold text-white">{r.name.charAt(0)}</span>}
          <div className="min-w-0"><p className="truncate font-medium">{r.name}</p><p className="text-xs text-mute">{r.when}</p></div>
          <span className="ml-auto"><GoogleG /></span>
        </div>
        <div className="mt-4"><Stars n={r.rating} /></div>
        <blockquote className="mt-3 line-clamp-5 text-[15px] leading-7 text-bone/80">{r.text}</blockquote>
      </div>
    </figure>
  );
}
export default function ReviewsMarquee({ reviews }: { reviews: Review[] }) {
  // repeat short lists so one set is always wider than the screen
  const list = Array.from({ length: Math.max(1, Math.ceil(5 / Math.max(1, reviews.length))) }, () => reviews).flat();
  return <Marquee speed={list.length * 7}>{list.map((r, i) => <Card key={i} r={r} />)}</Marquee>;
}
