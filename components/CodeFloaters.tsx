const tokens = [["{ }", "6%", "14%", 0], ["</>", "88%", "10%", 1], ["=>", "92%", "46%", 2], ["npm i", "3%", "58%", 1.5], ["01", "50%", "4%", 0.5], ["async", "80%", "78%", 2.2], ["#!", "12%", "86%", 1.2]] as const;
/** Faint floating code tokens behind the hero. Pure CSS animation (compositor), fewer on mobile. */
export default function CodeFloaters() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 select-none overflow-hidden font-mono text-sm text-gold/30">
      {tokens.map(([t, x, y, d], i) => <span key={t} className={`float-tok absolute ${i > 3 ? "hidden sm:block" : ""}`} style={{ left: x, top: y, animationDuration: `${6 + i}s`, animationDelay: `${d}s` }}>{t}</span>)}
    </div>
  );
}
