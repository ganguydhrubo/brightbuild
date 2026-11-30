// Ported from Animata (MIT, Copyright (c) Animata) — https://github.com/codse/animata (glowing-card)
import type React from "react";

import { cn } from "@/lib/utils";

export interface GlowingCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Starting gradient colour. */
  fromColor?: string;
  /** Middle gradient colour. */
  viaColor?: string;
  /** Ending gradient colour. */
  toColor?: string;
  /** Classes for the inner content panel (background, padding). */
  contentClassName?: string;
}

/** Card with a gradient rim that blooms into a soft glow on hover. */
export function GlowingCard({
  fromColor = "#4158D0",
  viaColor = "#C850C0",
  toColor = "#FFCC70",
  className,
  contentClassName,
  children,
  ...props
}: GlowingCardProps) {
  const gradient = `linear-gradient(to right, ${fromColor}, ${viaColor}, ${toColor})`;

  return (
    <div
      className={cn(
        "rounded-[2rem] p-0.5 shadow-[0_0_0_1px_rgb(0_0_0/0.04),0_1px_1px_rgb(0_0_0/0.03),0_4px_8px_-2px_rgb(0_0_0/0.05),0_16px_32px_-12px_rgb(0_0_0/0.12)] transition-[box-shadow,filter] duration-500 ease-in-out hover:shadow-[0_0_20px_rgba(255,204,112,0.7),0_0_40px_rgba(200,80,192,0.5),0_0_60px_rgba(65,88,208,0.3)] hover:brightness-125 dark:shadow-[0_0_0_1px_rgb(255_255_255/0.08),inset_0_1px_0_rgb(255_255_255/0.08),0_16px_32px_-12px_rgb(0_0_0/0.6)]",
        className,
      )}
      style={{ backgroundImage: gradient }}
      {...props}
    >
      <div className="relative h-full overflow-hidden rounded-[30px]">
        <div
          className={cn(
            "relative flex h-full flex-col gap-2 bg-slate-950 p-6 text-white",
            contentClassName,
          )}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
