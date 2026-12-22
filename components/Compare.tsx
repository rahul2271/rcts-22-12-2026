import { compare } from "@/lib/pillars";
const cell = (v: string, hero = false) => {
  const good = v === "Yes" || v === "Always";
  return <td className={`px-4 py-5 text-sm ${hero ? "bg-bone font-medium text-ink" : "text-bone/70"}`}>{good ? <span className={hero ? "text-ink" : "text-gold"}>✓ {v}</span> : v}</td>;
};
export default function Compare() {
  return (
    <div className="overflow-x-auto rounded-2xl border border-line">
      <table className="w-full min-w-[720px] border-collapse text-left">
        <thead><tr className="border-b border-line"><th className="px-4 py-5 text-[10px] font-normal uppercase tracking-[0.2em] text-mute">What matters</th>
          {compare.cols.map((c, i) => <th key={c} className={`px-4 py-5 font-display text-lg font-normal ${i === 2 ? "bg-bone text-ink" : ""}`}>{c}</th>)}</tr></thead>
        <tbody>{compare.rows.map((r) => <tr key={r[0]} className="border-b border-line last:border-0"><td className="px-4 py-5 text-sm">{r[0]}</td>{cell(r[1])}{cell(r[2])}{cell(r[3], true)}</tr>)}</tbody>
      </table>
    </div>
  );
}
