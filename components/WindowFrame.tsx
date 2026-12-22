export default function WindowFrame({ title, children, className = "", dark = false }: { title: string; children: React.ReactNode; className?: string; dark?: boolean }) {
  return (
    <div className={`overflow-hidden rounded-2xl border ${dark ? "border-white/10 bg-[#0B1020] text-slate-200" : "border-line bg-ink"} shadow-[0_30px_80px_-40px_rgb(var(--accent)/.5)] ${className}`}>
      <div className={`flex items-center gap-2 border-b px-4 py-3 ${dark ? "border-white/10 bg-[#0E1530]" : "border-line bg-coal"}`}>
        <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" /><span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" /><span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
        <span className={`ml-3 truncate font-mono text-[11px] ${dark ? "text-slate-400" : "text-mute"}`}>{title}</span>
      </div>
      {children}
    </div>
  );
}
