import {
  AtomIcon,
  BirdIcon,
  BoxesIcon,
  CompassIcon,
  FlameIcon,
  HexagonIcon,
  LeafIcon,
  MountainIcon,
  type LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";

/**
 * Placeholder customer wordmarks (fictional companies). Drawn in
 * currentColor so the row reads as one even greyscale strip.
 * Swap these for your real customers' logos.
 */
export const customerLogos: { name: string; icon: LucideIcon }[] = [
  { name: "Northwind", icon: CompassIcon },
  { name: "Acme Labs", icon: AtomIcon },
  { name: "Summit", icon: MountainIcon },
  { name: "Hexa", icon: HexagonIcon },
  { name: "Evergreen", icon: LeafIcon },
  { name: "Blaze", icon: FlameIcon },
  { name: "Stackwise", icon: BoxesIcon },
  { name: "Lark", icon: BirdIcon },
];

export function CustomerLogo({
  name,
  icon: Icon,
  className,
}: {
  name: string;
  icon: LucideIcon;
  className?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <Icon className="size-6 shrink-0" aria-hidden />
      {name}
    </span>
  );
}
