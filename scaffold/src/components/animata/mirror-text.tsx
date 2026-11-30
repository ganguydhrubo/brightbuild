// Ported from Animata (MIT, Copyright (c) Animata) — https://github.com/codse/animata (mirror-text)
import { cn } from "@/lib/utils";

export interface MirrorTextProps {
  text: string;
  className?: string;
  /**
   * The direction the echo layers slide on hover.
   * @default "up"
   */
  direction?: "up" | "down" | "left" | "right";
  containerClassName?: string;
}

/** Big uppercase word with stacked "echo" slices that slide apart on hover. */
export function MirrorText({
  text,
  className,
  direction = "up",
  containerClassName,
}: MirrorTextProps) {
  const animation = cn(
    "transition-transform duration-500 [transition-timing-function:cubic-bezier(0.405,0,0.025,1)] motion-reduce:transition-none",
    {
      "group-hover/mirror:-translate-y-4": direction === "up",
      "group-hover/mirror:translate-y-4": direction === "down",
      "group-hover/mirror:-translate-x-4": direction === "left",
      "group-hover/mirror:translate-x-4": direction === "right",
    },
  );

  const content = (
    <div className={cn("inline-block text-4xl font-light uppercase leading-none", className)}>
      {text}
    </div>
  );

  return (
    <div
      className={cn(
        "group/mirror relative w-fit justify-end overflow-hidden p-6 text-foreground",
        containerClassName,
      )}
    >
      <div aria-hidden className={cn("h-3 overflow-hidden delay-200", animation)}>
        {content}
      </div>
      <div aria-hidden className={cn("h-3 overflow-hidden delay-100", animation)}>
        {content}
      </div>
      <div aria-hidden className={cn("h-3 overflow-hidden delay-75", animation)}>
        {content}
      </div>
      <div className={animation}>{content}</div>
    </div>
  );
}
