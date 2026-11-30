// Ported from Animata (MIT, Copyright (c) Animata) — https://github.com/codse/animata (blurry-blob)
import { cn } from "@/lib/utils";

export interface BlurryBlobProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Tailwind bg class for the first blob. @default "bg-blue-400" */
  firstBlobColor?: string;
  /** Tailwind bg class for the second blob. @default "bg-purple-400" */
  secondBlobColor?: string;
  /** Extra classes applied to both blobs. */
  blobClassName?: string;
}

/** Two soft, pulsing colour blobs — drop behind a hero heading as ambient light. */
export function BlurryBlob({
  className,
  blobClassName,
  firstBlobColor = "bg-blue-400",
  secondBlobColor = "bg-purple-400",
  ...props
}: BlurryBlobProps) {
  return (
    <div className={cn("pointer-events-none min-h-52 min-w-52", className)} aria-hidden {...props}>
      <div className="relative w-full max-w-lg">
        <div
          className={cn(
            "absolute -right-24 -top-28 h-72 w-72 animate-pop-blob rounded-sm p-8 opacity-[0.45] mix-blend-multiply blur-3xl filter motion-reduce:animate-none",
            firstBlobColor,
            blobClassName,
          )}
        />
        <div
          className={cn(
            "absolute -left-40 -top-64 h-72 w-72 animate-pop-blob rounded-sm p-8 opacity-[0.45] mix-blend-multiply blur-3xl filter motion-reduce:animate-none",
            secondBlobColor,
            blobClassName,
          )}
        />
      </div>
    </div>
  );
}
