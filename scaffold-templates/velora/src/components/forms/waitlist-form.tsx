import { useId, useState } from "react";
import { CheckIcon, Loader2Icon, RocketIcon } from "lucide-react";

import { Input } from "@/components/ui/input";
import { ShimmerButton } from "@/components/effects/shimmer-button";
import { cn } from "@/lib/utils";

/**
 * Early-access / newsletter sign-up. Frontend only: nothing is sent.
 * Swap the submit handler for your form or email service when you go live.
 */
export function WaitlistForm({
  className,
  label = "Get product news and early access",
  buttonText = "Join the list",
}: {
  className?: string;
  label?: string;
  buttonText?: string;
}) {
  const id = useId();
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    // Small pause so the button state is visible; no network request.
    window.setTimeout(() => setStatus("done"), 600);
  }

  if (status === "done") {
    return (
      <div
        role="status"
        className={cn(
          "rounded-xl border border-primary/30 bg-primary/5 p-4 text-sm",
          className
        )}
      >
        <p className="flex items-center gap-2 font-medium">
          <CheckIcon className="size-4 text-primary" />
          Thank you, you're on the list!
        </p>
        <p className="mt-1 text-muted-foreground">
          We'll be in touch with early access and product news. No spam, ever.
        </p>
      </div>
    );
  }

  const describedBy = `${id}-note`;

  return (
    <form onSubmit={onSubmit} className={cn("space-y-3", className)}>
      <label htmlFor={`${id}-email`} className="text-sm font-medium">
        {label}
      </label>
      <Input
        id={`${id}-email`}
        name="email"
        type="email"
        required
        autoComplete="email"
        placeholder="you@company.com"
        aria-describedby={describedBy}
        className="h-11"
      />
      <ShimmerButton
        type="submit"
        className="w-full"
        disabled={status === "sending"}
      >
        {status === "sending" ? (
          <Loader2Icon className="size-4 motion-safe:animate-spin" />
        ) : (
          <RocketIcon className="size-4" />
        )}
        {status === "sending" ? "Joining…" : buttonText}
      </ShimmerButton>
      <p id={describedBy} className="text-xs text-muted-foreground">
        One email a month at most. Unsubscribe any time.
      </p>
    </form>
  );
}
