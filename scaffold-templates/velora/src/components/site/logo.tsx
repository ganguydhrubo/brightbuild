import { CloudIcon } from "lucide-react";
import { Link } from "react-router-dom";

import { cn } from "@/lib/utils";
import { site } from "./site-config";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      to="/"
      className={cn("flex items-center gap-2 font-semibold", className)}
      aria-label={`${site.name} home`}
    >
      <span className="flex size-7 items-center justify-center rounded-lg bg-gradient-to-br from-brand-from to-brand-to text-white">
        <CloudIcon className="size-4" />
      </span>
      {site.name}
    </Link>
  );
}
