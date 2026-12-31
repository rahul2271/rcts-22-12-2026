export default function Tilt({ children, className = "" }: { children: React.ReactNode; max?: number; className?: string }) {
  return <div className={className}>{children}</div>;
}
