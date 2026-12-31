/** Soft slide-in on every route change. CSS only, no opacity change, so it never delays LCP. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-in">{children}</div>;
}
