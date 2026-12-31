import type { ReactNode } from "react";

/** Shared form controls: visible boxed fields with labels on top, compact enough for one phone screen. */
type FieldProps = {
  name: string; label: string; type?: string; required?: boolean; area?: boolean; autoComplete?: string;
  value?: string; onChange?: (v: string) => void; error?: string; className?: string;
};

export function Field({ name, label, type = "text", required, area, autoComplete, value, onChange, error, className = "" }: FieldProps) {
  const props = {
    id: undefined, name, required, autoComplete, "aria-invalid": !!error,
    className: `f-input ${error ? "f-error" : ""}`,
    ...(onChange ? { value, onChange: (e: { target: { value: string } }) => onChange(e.target.value) } : {}),
  };
  return (
    <label className={`block min-w-0 ${className}`}>
      <span className="f-label">{label}{required ? " *" : ""}</span>
      {area ? <textarea rows={2} {...props} /> : <input type={type} {...props} />}
      {error && <span role="alert" className="mt-1 block text-xs text-red-600">{error}</span>}
    </label>
  );
}

export function Select({ label, options, value, onChange, placeholder = "Select", className = "" }: {
  label: string; options: { v: string; t: string }[]; value: string; onChange: (v: string) => void; placeholder?: string; className?: string;
}) {
  return (
    <label className={`block min-w-0 ${className}`}>
      <span className="f-label">{label}</span>
      <select className="f-input" value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">{placeholder}</option>
        {options.map((o) => <option key={o.v} value={o.v}>{o.t}</option>)}
      </select>
    </label>
  );
}

/** Optional questions stay folded so the main form fits on one screen. */
export function More({ children }: { children: ReactNode }) {
  return (
    <details className="f-more">
      <summary className="flex min-h-[40px] items-center justify-between rounded-xl border border-dashed border-[#C3CAE0] px-3 text-sm font-medium">
        <span>Add more details <span className="font-normal text-mute">(optional)</span></span>
        <span className="plus text-lg text-gold transition-transform" aria-hidden>+</span>
      </summary>
      <div className="mt-3 grid grid-cols-2 gap-3">{children}</div>
    </details>
  );
}
