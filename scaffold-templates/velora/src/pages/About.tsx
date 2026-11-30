import {
  AccessibilityIcon,
  GaugeIcon,
  HeartHandshakeIcon,
  ShieldCheckIcon,
} from "lucide-react";

import { BlurFade } from "@/components/effects/blur-fade";
import { NumberTicker } from "@/components/effects/number-ticker";
import { SpotlightCard } from "@/components/effects/spotlight-card";
import { PageHeader } from "@/components/site/page-header";
import { usePageMeta } from "@/lib/use-page-meta";

const principles = [
  {
    icon: <GaugeIcon className="size-6" />,
    title: "Speed is a feature",
    body: "Every screen should load instantly and every action should feel immediate. If it's slow, it's a bug.",
  },
  {
    icon: <AccessibilityIcon className="size-6" />,
    title: "Built for everyone",
    body: "Nimbus works with a keyboard, a screen reader or a phone on a bumpy train. Good design includes everyone.",
  },
  {
    icon: <ShieldCheckIcon className="size-6" />,
    title: "Your data is yours",
    body: "We encrypt everything, never sell data, and make it easy to export your work whenever you want.",
  },
  {
    icon: <HeartHandshakeIcon className="size-6" />,
    title: "Support from real people",
    body: "Every message is answered by someone who builds or uses Nimbus every day — usually within the hour.",
  },
];

const stats = [
  { value: 12000, suffix: "+", label: "Teams worldwide" },
  { value: 48, suffix: "", label: "Countries" },
  { value: 35, suffix: "", label: "People on the team" },
  { value: 2021, suffix: "", label: "Founded" },
];

export default function About() {
  usePageMeta(
    "About",
    "Why we built Nimbus: work tools should be fast, calm and a joy to use. Meet the principles behind the product."
  );

  return (
    <>
      <PageHeader
        eyebrow="About"
        title={
          <>
            Work tools should feel{" "}
            <span className="text-primary">calm, not chaotic</span>
          </>
        }
        description="Nimbus started with a simple observation: teams spend more time updating tools than doing the work. We set out to change that."
      />

      {/* Story */}
      <section className="pb-20">
        <div className="mx-auto max-w-3xl space-y-5 px-4 text-muted-foreground lg:px-8">
          <BlurFade>
            <p className="leading-7">
              Our founders spent years leading product teams where the real
              work was buried under status meetings, scattered spreadsheets and
              a dozen tabs that never agreed with each other. Everyone was busy;
              nobody was sure what was actually happening.
            </p>
          </BlurFade>
          <BlurFade delay={0.1}>
            <p className="leading-7">
              Nimbus is the workspace we wished we had: one fast, beautiful
              place where plans, progress and people come together, updates
              flow in from the tools you already use, and everyone can see the
              real picture at a glance. Today more than 12,000 teams use it to
              spend less time chasing updates and more time shipping.
            </p>
          </BlurFade>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-border/40 py-14">
        <div className="mx-auto grid max-w-4xl grid-cols-2 gap-8 px-4 lg:grid-cols-4 lg:px-8">
          {stats.map((stat, i) => (
            <BlurFade key={stat.label} delay={i * 0.08}>
              <div className="flex flex-col items-center gap-1 text-center">
                <span className="text-4xl font-semibold tracking-tight">
                  {stat.label === "Founded" ? (
                    stat.value
                  ) : (
                    <NumberTicker value={stat.value} suffix={stat.suffix} />
                  )}
                </span>
                <span className="text-sm text-muted-foreground">
                  {stat.label}
                </span>
              </div>
            </BlurFade>
          ))}
        </div>
      </section>

      {/* Principles */}
      <section className="py-24">
        <div className="mx-auto max-w-6xl px-4 lg:px-8">
          <BlurFade>
            <h2 className="text-center text-3xl font-semibold tracking-tight">
              What we stand for
            </h2>
          </BlurFade>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {principles.map((p, i) => (
              <BlurFade key={p.title} delay={i * 0.1}>
                <SpotlightCard className="h-full p-8">
                  <div className="mb-4 w-fit rounded-xl bg-primary/10 p-3 text-primary">
                    {p.icon}
                  </div>
                  <h3 className="text-lg font-semibold">{p.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{p.body}</p>
                </SpotlightCard>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
