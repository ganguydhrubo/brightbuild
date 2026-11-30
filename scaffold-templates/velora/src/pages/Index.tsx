import { useNavigate } from "react-router-dom";
import {
  BarChart3Icon,
  CheckIcon,
  GaugeIcon,
  LayersIcon,
  LockIcon,
  MoonIcon,
  MousePointerClickIcon,
  PaletteIcon,
  RocketIcon,
  SparklesIcon,
  StarIcon,
  UsersIcon,
  ZapIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ActivityList } from "@/components/demo/activity-list";
import { CustomerLogo, customerLogos } from "@/components/demo/customer-logos";
import { HeroMockup } from "@/components/demo/hero-mockup";
import { IntegrationsBeam } from "@/components/demo/integrations-beam";
import { AnimatedGradientText } from "@/components/effects/animated-gradient-text";
import { AuroraBackground } from "@/components/effects/aurora-background";
import { AvatarCircles } from "@/components/effects/avatar-circles";
import { BentoCard, BentoGrid } from "@/components/effects/bento-grid";
import { BlurFade } from "@/components/effects/blur-fade";
import { BorderBeam } from "@/components/effects/border-beam";
import { Dock, DockIcon } from "@/components/effects/dock";
import { DotPattern, GridPattern } from "@/components/effects/grid-pattern";
import { Marquee } from "@/components/effects/marquee";
import { Meteors } from "@/components/effects/meteors";
import { NumberTicker } from "@/components/effects/number-ticker";
import { OrbitingCircles } from "@/components/effects/orbiting-circles";
import { Particles } from "@/components/effects/particles";
import { RetroGrid } from "@/components/effects/retro-grid";
import { ScrollProgress } from "@/components/effects/scroll-progress";
import { ShimmerButton } from "@/components/effects/shimmer-button";
import { SpotlightCard } from "@/components/effects/spotlight-card";
import { TextReveal } from "@/components/effects/text-reveal";
import { TiltCard } from "@/components/effects/tilt-card";
import { Typewriter } from "@/components/effects/typewriter";
import { NavLink } from "@/components/site/nav-link";
import { usePageMeta } from "@/lib/use-page-meta";

const stats = [
  { value: 12000, suffix: "+", prefix: "", label: "Teams on Nimbus" },
  { value: 99.99, suffix: "%", prefix: "", label: "Uptime last year", decimals: 2 },
  { value: 40, suffix: "+", prefix: "", label: "Native integrations" },
  { value: 5, suffix: " min", prefix: "", label: "To your first project" },
];

// Placeholder quotes — swap in real customer quotes.
const testimonials = [
  {
    quote:
      "We moved our whole team onto Nimbus in a week. Onboarding took an afternoon and nobody has asked to go back.",
    name: "Maya Chen",
    role: "Head of Design, Northwind",
  },
  {
    quote:
      "The reporting view alone replaced two spreadsheets and a weekly status meeting.",
    name: "Tom Okafor",
    role: "Engineering Lead, Summit",
  },
  {
    quote:
      "Setup was quick and painless. It fits the tools we already use instead of fighting them.",
    name: "Sofia Lindqvist",
    role: "Founder, Lark",
  },
  {
    quote:
      "Fast enough that I checked the numbers twice. Then I showed them to finance.",
    name: "Dan Romero",
    role: "CTO, Acme Labs",
  },
  {
    quote:
      "We launched in a day. Support answered every question before we finished asking it.",
    name: "Aisha Patel",
    role: "Operations Manager, Evergreen",
  },
  {
    quote: "The first tool in years our designers and engineers both like.",
    name: "Lukas Weber",
    role: "Product Designer, Hexa",
  },
];

const faqs = [
  {
    q: "Is there a free plan?",
    a: "Yes. The Starter plan is free forever for up to 3 people and 3 projects. Upgrade whenever your team grows; no credit card needed to start.",
  },
  {
    q: "Can I import my existing projects?",
    a: "Yes. Nimbus imports from spreadsheets, CSV files and the most popular project tools in a few clicks, keeping owners, dates and comments.",
  },
  {
    q: "How secure is my data?",
    a: "All data is encrypted in transit and at rest, backed up daily, and you control exactly who can see each project. Business plans add single sign-on and audit logs.",
  },
  {
    q: "Can I cancel any time?",
    a: "Of course. Plans are monthly or yearly and you can cancel or change plans from your settings at any time. Your data stays exportable.",
  },
];

const starterFeatures = [
  "Up to 3 team members",
  "3 active projects",
  "Board, list and calendar views",
  "Basic reporting",
  "Community support",
];

const proFeatures = [
  "Everything in Starter",
  "Unlimited members and projects",
  "Live dashboards and goals",
  "40+ integrations and automations",
  "Priority support",
];

export default function Index() {
  const navigate = useNavigate();
  usePageMeta(
    null,
    "Nimbus brings projects, reporting and integrations into one fast, beautiful workspace. Start free, set up in minutes and ship with your whole team."
  );

  return (
    <>
      <ScrollProgress />

      {/* Hero */}
      <section className="relative overflow-hidden pt-40 pb-24 lg:pt-48 lg:pb-28">
        <AuroraBackground intensity="subtle" />
        <GridPattern
          width={48}
          height={48}
          className="fill-transparent stroke-border/60 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]"
        />
        <div className="relative mx-auto max-w-6xl px-4 text-center lg:px-8">
          <BlurFade delay={0} direction="down">
            <span className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/60 px-4 py-1.5 text-sm backdrop-blur">
              <SparklesIcon className="size-3.5 text-primary" />
              <span className="font-medium">
                New: live dashboards for every team
              </span>
            </span>
          </BlurFade>

          <h1 className="mx-auto mt-8 max-w-4xl text-5xl font-semibold tracking-tight text-balance lg:text-7xl">
            <TextReveal text="The workspace that feels" />{" "}
            <AnimatedGradientText>
              <Typewriter words={["effortless.", "fast.", "like flow."]} />
            </AnimatedGradientText>
          </h1>

          {/* Not faded in: this is the Largest Contentful Paint element. */}
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground text-pretty">
            Nimbus brings projects, reporting and the tools you already use
            into one fast, beautiful workspace — so your team spends less time
            chasing updates and more time shipping.
          </p>

          <BlurFade delay={0.5}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <ShimmerButton onClick={() => navigate("/pricing")}>
                <RocketIcon className="size-4" />
                Start free — no card needed
              </ShimmerButton>
              <Button variant="ghost" size="lg" asChild>
                <a href="#features">See how it works</a>
              </Button>
            </div>
          </BlurFade>

          <BlurFade delay={0.6}>
            <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
              {[
                "Free for small teams",
                "Set up in minutes",
                "Cancel any time",
                "SOC 2 ready",
              ].map((fact) => (
                <li key={fact} className="flex items-center gap-1.5">
                  <CheckIcon className="size-4 text-primary" />
                  {fact}
                </li>
              ))}
            </ul>
          </BlurFade>

          {/* Product mockup */}
          <BlurFade delay={0.75} offset={32}>
            <HeroMockup className="mt-20" />
          </BlurFade>

          {/* Stats */}
          <div className="mx-auto mt-20 grid max-w-4xl grid-cols-2 gap-8 lg:grid-cols-4">
            {stats.map((stat, i) => (
              <BlurFade key={stat.label} delay={i * 0.1}>
                <div className="flex flex-col items-center gap-1">
                  <span className="text-4xl font-semibold tracking-tight">
                    <NumberTicker
                      value={stat.value}
                      prefix={stat.prefix}
                      suffix={stat.suffix}
                      decimalPlaces={stat.decimals ?? 0}
                    />
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {stat.label}
                  </span>
                </div>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      {/* Logo marquee */}
      <section className="border-y border-border/40 py-12">
        <div className="mx-auto max-w-6xl px-4 lg:px-8">
          <p className="mb-8 text-center text-sm text-muted-foreground">
            Trusted by fast-moving teams everywhere
          </p>
          <Marquee pauseOnHover className="[--duration:30s]">
            {customerLogos.map((logo) => (
              <CustomerLogo
                key={logo.name}
                name={logo.name}
                icon={logo.icon}
                className="mx-8 text-lg font-semibold tracking-tight text-muted-foreground transition-colors hover:text-foreground"
              />
            ))}
          </Marquee>
        </div>
      </section>

      {/* Bento features */}
      <section id="features" className="relative scroll-mt-16 py-24 lg:py-32">
        <div className="mx-auto max-w-6xl px-4 lg:px-8">
          <BlurFade>
            <h2 className="mx-auto max-w-2xl text-center text-3xl font-semibold tracking-tight text-balance lg:text-5xl">
              Everything your team needs to{" "}
              <span className="text-primary">ship faster</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-center text-muted-foreground">
              One place for plans, progress and people. No more tab-hopping
              between five tools to find out what's going on.
            </p>
          </BlurFade>

          <BlurFade delay={0.15}>
            <BentoGrid className="mt-16">
              <BentoCard
                name="Connected workflows"
                description="Your tools orbit one hub. Updates flow in automatically."
                className="md:col-span-1"
                background={
                  <div className="relative flex size-full items-center justify-center pb-20">
                    <ZapIcon className="size-8 text-primary" />
                    <OrbitingCircles radius={90} iconSize={28} duration={24}>
                      <LayersIcon className="size-5 text-muted-foreground" />
                      <PaletteIcon className="size-5 text-muted-foreground" />
                      <GaugeIcon className="size-5 text-muted-foreground" />
                    </OrbitingCircles>
                  </div>
                }
              />
              <BentoCard
                name="Live dashboards"
                description="See every project's health at a glance, updated in real time."
                className="md:col-span-2"
                background={
                  <div className="absolute inset-6 rounded-xl border bg-card/50">
                    <BorderBeam size={72} duration={7} />
                    <div className="flex h-full items-center justify-center gap-3 text-sm text-muted-foreground">
                      <BarChart3Icon className="size-5 text-primary" />
                      Revenue, velocity and goals — in one view
                    </div>
                  </div>
                }
              />
              <BentoCard
                name="Team feedback"
                description="Comments, approvals and kudos in one stream, right where work happens."
                className="md:col-span-2"
                background={
                  <div className="absolute inset-x-10 top-4 bottom-24">
                    <Marquee
                      vertical
                      pauseOnHover
                      className="h-full [--duration:24s]"
                    >
                      {[
                        "“Design approved — ship it!”",
                        "“Sprint goal hit two days early.”",
                        "“Love the new onboarding flow.”",
                        "“Client signed off on the launch plan.”",
                      ].map((quote) => (
                        <div
                          key={quote}
                          className="rounded-xl border bg-card/80 p-4 text-sm text-muted-foreground"
                        >
                          {quote}
                        </div>
                      ))}
                    </Marquee>
                  </div>
                }
              />
              <BentoCard
                name="Smart alerts"
                description="Only the updates that matter, the moment they happen."
                className="md:col-span-1"
                background={
                  <div className="absolute inset-0">
                    <DotPattern className="[mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
                    <Meteors number={10} />
                  </div>
                }
              />
            </BentoGrid>
          </BlurFade>
        </div>
      </section>

      {/* Integrations beam */}
      <section id="integrations" className="relative scroll-mt-16 py-24 lg:py-32">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 lg:grid-cols-2 lg:gap-20 lg:px-8">
          <BlurFade direction="right">
            <div>
              <span className="text-sm font-medium text-primary">
                Integrations
              </span>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance lg:text-4xl">
                Connect everything to{" "}
                <span className="text-primary">one workspace</span>
              </h2>
              <p className="mt-4 text-muted-foreground">
                Email, storage, code, billing and data — Nimbus pulls updates
                from the tools you already use, so your projects always show
                the real picture.
              </p>
              <ul className="mt-6 space-y-3 text-sm">
                {[
                  "40+ native integrations, set up in one click",
                  "Two-way sync keeps every tool up to date",
                  "Automations that run while you sleep",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="flex size-5 items-center justify-center rounded-full bg-primary/15 text-primary">
                      <CheckIcon className="size-3" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </BlurFade>
          <BlurFade direction="left" delay={0.15}>
            <IntegrationsBeam />
          </BlurFade>
        </div>
      </section>

      {/* Live activity */}
      <section className="relative overflow-hidden py-24 lg:py-32">
        <RetroGrid />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 lg:grid-cols-2 lg:gap-20 lg:px-8">
          <BlurFade direction="right" className="order-2 lg:order-1">
            <ActivityList />
          </BlurFade>
          <BlurFade
            direction="left"
            delay={0.15}
            className="order-1 lg:order-2"
          >
            <div>
              <span className="text-sm font-medium text-primary">
                Real-time activity
              </span>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance lg:text-4xl">
                Know what's happening{" "}
                <span className="text-primary">as it happens</span>
              </h2>
              <p className="mt-4 text-muted-foreground">
                Sign-ups, sales, deploys and reviews arrive in one live feed.
                Filter by team or project and never miss the moment that
                matters.
              </p>
              <p className="mt-4 text-muted-foreground">
                Hover the feed to pause it — it picks up right where you left
                off.
              </p>
            </div>
          </BlurFade>
        </div>
      </section>

      {/* Spotlight cards */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-6xl px-4 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                icon: <GaugeIcon className="size-6" />,
                title: "Built for speed",
                body: "Every view loads in milliseconds, even with thousands of tasks. Keyboard shortcuts for everything.",
              },
              {
                icon: <MousePointerClickIcon className="size-6" />,
                title: "Easy for everyone",
                body: "No training needed. New teammates are productive on day one, on desktop or phone.",
              },
              {
                icon: <LockIcon className="size-6" />,
                title: "Secure by default",
                body: "Encryption, daily backups and fine-grained permissions keep your work safe and private.",
              },
            ].map((card, i) => (
              <BlurFade key={card.title} delay={i * 0.12}>
                <SpotlightCard className="h-full p-8">
                  <div className="mb-4 w-fit rounded-xl bg-primary/10 p-3 text-primary">
                    {card.icon}
                  </div>
                  <h3 className="text-lg font-semibold">{card.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {card.body}
                  </p>
                </SpotlightCard>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="relative scroll-mt-16 py-24 lg:py-32">
        <div className="mx-auto max-w-6xl px-4 lg:px-8">
          <BlurFade>
            <h2 className="mx-auto max-w-2xl text-center text-3xl font-semibold tracking-tight text-balance lg:text-5xl">
              Loved by teams{" "}
              <span className="text-primary">that move fast</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-center text-muted-foreground">
              Thousands of teams plan, track and ship with Nimbus every day.
            </p>
          </BlurFade>
          <div className="mt-16 columns-1 gap-6 md:columns-2 lg:columns-3 [&>*]:mb-6">
            {testimonials.map((t, i) => (
              <BlurFade
                key={t.name}
                delay={(i % 3) * 0.1}
                className="break-inside-avoid"
              >
                <TiltCard>
                  <figure className="rounded-2xl border bg-card p-6">
                    <span className="flex gap-0.5 text-amber-400" aria-label="5 out of 5 stars">
                      {Array.from({ length: 5 }).map((_, s) => (
                        <StarIcon key={s} className="size-3.5 fill-current" aria-hidden />
                      ))}
                    </span>
                    <blockquote className="mt-4 text-sm text-card-foreground">
                      “{t.quote}”
                    </blockquote>
                    <figcaption className="mt-4 flex items-center gap-3">
                      <AvatarCircles
                        people={[t.name]}
                        className="[&>span]:size-8 [&>span]:text-[10px]"
                      />
                      <div>
                        <p className="text-sm font-medium">{t.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {t.role}
                        </p>
                      </div>
                    </figcaption>
                  </figure>
                </TiltCard>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="relative scroll-mt-16 py-24 lg:py-32">
        <div className="mx-auto max-w-6xl px-4 lg:px-8">
          <BlurFade>
            <h2 className="mx-auto max-w-2xl text-center text-3xl font-semibold tracking-tight text-balance lg:text-5xl">
              Start free. <span className="text-primary">Grow with Pro.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-center text-muted-foreground">
              Simple pricing that scales with your team. No hidden fees.
            </p>
          </BlurFade>

          <div className="mx-auto mt-16 grid max-w-4xl gap-6 md:grid-cols-2">
            <BlurFade>
              <div className="flex h-full flex-col rounded-2xl border bg-card p-8">
                <h3 className="text-lg font-semibold">Starter</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  For small teams getting organised.
                </p>
                <p className="mt-6 text-5xl font-semibold tracking-tight">
                  $0
                  <span className="text-base font-normal text-muted-foreground">
                    {" "}
                    forever
                  </span>
                </p>
                <ul className="mt-8 flex-1 space-y-3 text-sm">
                  {starterFeatures.map((f) => (
                    <li key={f} className="flex items-center gap-3">
                      <span className="flex size-5 items-center justify-center rounded-full bg-primary/15 text-primary">
                        <CheckIcon className="size-3" />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Button
                  variant="outline"
                  size="lg"
                  className="mt-8 w-full rounded-full"
                  asChild
                >
                  <NavLink href="/contact">Get started</NavLink>
                </Button>
              </div>
            </BlurFade>

            <BlurFade delay={0.12}>
              <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border bg-card p-8">
                <BorderBeam size={80} duration={8} />
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-primary">Pro</h3>
                  <span className="rounded-full bg-primary/15 px-3 py-1 text-xs font-medium text-primary">
                    Most popular
                  </span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  For growing teams that run on Nimbus.
                </p>
                <p className="mt-6 text-5xl font-semibold tracking-tight">
                  $12
                  <span className="text-base font-normal text-muted-foreground">
                    {" "}
                    per user / month
                  </span>
                </p>
                <ul className="mt-8 flex-1 space-y-3 text-sm">
                  {proFeatures.map((f) => (
                    <li key={f} className="flex items-center gap-3">
                      <span className="flex size-5 items-center justify-center rounded-full bg-primary/15 text-primary">
                        <CheckIcon className="size-3" />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Button size="lg" className="mt-8 w-full rounded-full" asChild>
                  <NavLink href="/pricing">Compare all plans</NavLink>
                </Button>
              </div>
            </BlurFade>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-16 py-24 lg:py-32">
        <div className="mx-auto max-w-3xl px-4 lg:px-8">
          <BlurFade>
            <h2 className="text-center text-3xl font-semibold tracking-tight lg:text-4xl">
              Frequently asked questions
            </h2>
          </BlurFade>
          <BlurFade delay={0.15}>
            <Accordion type="single" collapsible className="mt-12">
              {faqs.map((faq) => (
                <AccordionItem key={faq.q} value={faq.q}>
                  <AccordionTrigger className="text-left text-base">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </BlurFade>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden py-24 lg:py-32">
        <AuroraBackground intensity="subtle" />
        <Particles quantity={50} />
        <div className="relative mx-auto max-w-4xl px-4 text-center lg:px-8">
          <BlurFade>
            <h2 className="text-4xl font-semibold tracking-tight text-balance lg:text-6xl">
              Bring your team <span className="text-primary">into flow.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
              Join 12,000+ teams who plan, track and ship with Nimbus. Free to
              start, ready in minutes.
            </p>
            <div className="mt-10">
              <ShimmerButton
                className="h-14 px-10 text-base"
                onClick={() => navigate("/contact")}
              >
                <RocketIcon className="size-5" />
                Start building now
              </ShimmerButton>
            </div>
          </BlurFade>
          <BlurFade delay={0.2}>
            <div className="mt-16">
              <p className="mb-4 text-xs text-muted-foreground">
                Everything in one dock — hover it
              </p>
              <Dock>
                <DockIcon label="Projects">
                  <LayersIcon className="size-5" />
                </DockIcon>
                <DockIcon label="Dashboards">
                  <BarChart3Icon className="size-5" />
                </DockIcon>
                <DockIcon label="Team">
                  <UsersIcon className="size-5" />
                </DockIcon>
                <DockIcon label="Automations">
                  <ZapIcon className="size-5" />
                </DockIcon>
                <DockIcon label="Dark mode">
                  <MoonIcon className="size-5" />
                </DockIcon>
                <DockIcon label="Launch">
                  <RocketIcon className="size-5" />
                </DockIcon>
              </Dock>
            </div>
          </BlurFade>
        </div>
      </section>
    </>
  );
}
