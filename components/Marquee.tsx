import type { ReactNode } from "react";

/** Seamless auto-scrolling strip. The second copy is hidden from screen readers and keyboard. Pauses on hover/touch; becomes a manual scroller with reduced motion. */
export default function Marquee({ children, speed = 40, reverse = false, className = "" }: { children: ReactNode; speed?: number; reverse?: boolean; className?: string }) {
  return (
    <div className={`mq ${className}`}>
      <div className="mq-track" style={{ animationDuration: `${speed}s`, animationDirection: reverse ? "reverse" : "normal" }}>
        <div className="mq-set">{children}</div>
        <div className="mq-set mq-copy" aria-hidden="true" inert>{children}</div>
      </div>
    </div>
  );
}
