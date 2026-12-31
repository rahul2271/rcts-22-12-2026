import MSwiper from "./MSwiper";
import { compare } from "@/lib/pillars";
const cell = (v: string, hero = false) => {
  const good = v === "Yes" || v === "Always";
  return <td className={`px-4 py-5 text-sm ${hero ? "bg-bone font-medium text-ink" : "text-bone/70"}`}>{good ? <span className={hero ? "text-ink" : "text-gold"}>✓ {v}</span> : v}</td>;
};
export default function Compare() {
  return (
    <>
    <div className="md:hidden">
      <MSwiper label="Compare options">
        {[2, 0, 1].map((c) => (
          <div key={c} className={`rounded-2xl border p-5 ${c === 2 ? "border-bone bg-bone text-ink" : "border-line bg-ink"}`}>
            <p className="font-display text-xl font-semibold">{compare.cols[c]}</p>
            <dl className="mt-3">{compare.rows.map((r) => <div key={r[0]} className={`flex items-start justify-between gap-4 border-t py-2.5 text-[13px] leading-5 ${c === 2 ? "border-ink/15" : "border-line"}`}><dt className="opacity-70">{r[0]}</dt><dd className="shrink-0 text-right font-medium">{r[c + 1]}</dd></div>)}</dl>
          </div>
        ))}
      </MSwiper>
    </div>
    <div className="hidden overflow-x-auto rounded-2xl border border-line md:block">
      <table className="w-full min-w-[720px] border-collapse text-left">
        <thead><tr className="border-b border-line"><th className="px-4 py-5 text-[10px] font-normal uppercase tracking-[0.2em] text-mute">What matters</th>
          {compare.cols.map((c, i) => <th key={c} className={`px-4 py-5 font-display text-lg font-normal ${i === 2 ? "bg-bone text-ink" : ""}`}>{c}</th>)}</tr></thead>
        <tbody>{compare.rows.map((r) => <tr key={r[0]} className="border-b border-line last:border-0"><td className="px-4 py-5 text-sm">{r[0]}</td>{cell(r[1])}{cell(r[2])}{cell(r[3], true)}</tr>)}</tbody>
      </table>
    </div>
    </>
  );
}
