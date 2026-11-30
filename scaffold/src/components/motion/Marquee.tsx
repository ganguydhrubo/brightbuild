import type { ReactNode } from "react";

type Props = { children: ReactNode; speed?: number; className?: string };

/** Endless horizontal strip, for client logos or big words. */
export const Marquee = ({ children, speed = 30, className }: Props) => (
  <div className={`group flex overflow-hidden ${className ?? ""}`}>
    {[0, 1].map((n) => (
      <div
        key={n}
        aria-hidden={n === 1}
        className="flex shrink-0 items-center gap-12 pr-12 motion-safe:animate-[bb-marquee_var(--bb-speed)_linear_infinite] group-hover:[animation-play-state:paused]"
        style={{ ["--bb-speed" as string]: `${speed}s` }}
      >
        {children}
      </div>
    ))}
  </div>
);
