import { ArrowLeftIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { BlurFade } from "@/components/effects/blur-fade";
import { GridPattern } from "@/components/effects/grid-pattern";
import { Meteors } from "@/components/effects/meteors";
import { NavLink } from "@/components/site/nav-link";
import { usePageMeta } from "@/lib/use-page-meta";

export default function NotFound() {
  usePageMeta("Page not found");

  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden pt-24 pb-16">
      <GridPattern
        width={48}
        height={48}
        className="fill-transparent stroke-border/60 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_40%,black,transparent)]"
      />
      <div className="pointer-events-none absolute inset-0">
        <Meteors number={8} />
      </div>
      <div className="relative mx-auto max-w-xl px-4 text-center">
        <BlurFade direction="down">
          <p className="bg-gradient-to-br from-brand-from via-brand-via to-brand-to bg-clip-text text-8xl font-semibold tracking-tight text-transparent lg:text-9xl">
            404
          </p>
          <h1 className="mt-6 text-3xl font-semibold tracking-tight">
            This page drifted away
          </h1>
          <p className="mt-4 text-muted-foreground">
            The page you're looking for doesn't exist or has moved. Let's get
            you back on track.
          </p>
          <Button size="lg" className="mt-8 rounded-full px-6" asChild>
            <NavLink href="/">
              <ArrowLeftIcon className="size-4" />
              Back to home
            </NavLink>
          </Button>
        </BlurFade>
      </div>
    </section>
  );
}
