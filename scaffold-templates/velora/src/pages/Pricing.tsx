import { CheckIcon, MinusIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { BlurFade } from "@/components/effects/blur-fade";
import { BorderBeam } from "@/components/effects/border-beam";
import { WaitlistForm } from "@/components/forms/waitlist-form";
import { NavLink } from "@/components/site/nav-link";
import { PageHeader } from "@/components/site/page-header";
import { cn } from "@/lib/utils";
import { usePageMeta } from "@/lib/use-page-meta";

type Plan = {
  name: string;
  price: string;
  unit: string;
  blurb: string;
  features: string[];
  cta: { label: string; href: string };
  featured?: boolean;
};

const plans: Plan[] = [
  {
    name: "Starter",
    price: "$0",
    unit: "forever",
    blurb: "For individuals and small teams",
    features: [
      "Up to 3 team members",
      "3 active projects",
      "Board, list and calendar views",
      "Basic reporting",
      "Community support",
    ],
    cta: { label: "Start free", href: "/contact" },
  },
  {
    name: "Team",
    price: "$8",
    unit: "per user / month",
    blurb: "For teams getting organised",
    features: [
      "Everything in Starter",
      "Unlimited projects",
      "Shared dashboards",
      "10 integrations",
      "Email support",
    ],
    cta: { label: "Start 14-day trial", href: "/contact" },
  },
  {
    name: "Pro",
    price: "$12",
    unit: "per user / month",
    blurb: "For growing teams that run on Nimbus",
    features: [
      "Everything in Team",
      "Live dashboards and goals",
      "40+ integrations and automations",
      "Guest access",
      "Priority support",
    ],
    cta: { label: "Start 14-day trial", href: "/contact" },
    featured: true,
  },
  {
    name: "Business",
    price: "Custom",
    unit: "",
    blurb: "For larger organisations",
    features: [
      "Everything in Pro",
      "Single sign-on (SSO)",
      "Audit logs and data residency",
      "Dedicated success manager",
      "99.99% uptime SLA",
    ],
    cta: { label: "Talk to sales", href: "/contact" },
  },
];

const comparison: {
  feature: string;
  starter: boolean | string;
  pro: boolean | string;
}[] = [
  { feature: "Team members", starter: "3", pro: "Unlimited" },
  { feature: "Active projects", starter: "3", pro: "Unlimited" },
  { feature: "Board, list and calendar views", starter: true, pro: true },
  { feature: "Live dashboards", starter: false, pro: true },
  { feature: "Integrations", starter: "2", pro: "40+" },
  { feature: "Automations", starter: false, pro: true },
  { feature: "Guest access", starter: false, pro: true },
  { feature: "Mobile apps", starter: true, pro: true },
  { feature: "Data export", starter: true, pro: true },
  { feature: "Support", starter: "Community", pro: "Priority" },
];

const faqs = [
  {
    q: "Is there really a free plan?",
    a: "Yes. Starter is free forever for up to 3 people and 3 projects. No credit card needed.",
  },
  {
    q: "How does the free trial work?",
    a: "Team and Pro come with a 14-day free trial with every feature switched on. If you don't upgrade, you move to Starter automatically — nothing is lost.",
  },
  {
    q: "Can I change plans later?",
    a: "Any time. Upgrades take effect immediately; downgrades apply at the end of your billing period.",
  },
  {
    q: "Do you offer discounts?",
    a: "Yearly billing saves 20%. We also offer special pricing for non-profits, schools and early-stage start-ups — just get in touch.",
  },
  {
    q: "Which payment methods do you accept?",
    a: "All major credit and debit cards. Business plans can also pay by invoice.",
  },
];

function Cell({ value }: { value: boolean | string }) {
  if (value === true)
    return (
      <span className="inline-flex size-5 items-center justify-center rounded-full bg-primary/15 text-primary">
        <CheckIcon className="size-3" />
        <span className="sr-only">Included</span>
      </span>
    );
  if (value === false)
    return (
      <>
        <MinusIcon
          className="inline size-4 text-muted-foreground/50"
          aria-hidden
        />
        <span className="sr-only">Not included</span>
      </>
    );
  return <span className="text-sm font-medium tabular-nums">{value}</span>;
}

export default function Pricing() {
  usePageMeta(
    "Pricing",
    "Simple Nimbus pricing: free forever for small teams, with Team, Pro and Business plans as you grow. 14-day free trial, cancel any time."
  );

  return (
    <>
      <PageHeader
        eyebrow="Pricing"
        title={
          <>
            Simple pricing.{" "}
            <span className="text-primary">Start free, grow any time.</span>
          </>
        }
        description="Every paid plan comes with a 14-day free trial. No credit card needed, cancel whenever you like."
      />

      {/* Plans */}
      <section className="pb-12">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 md:grid-cols-2 lg:px-8 xl:grid-cols-4">
          {plans.map((plan, i) => (
            <BlurFade key={plan.name} delay={i * 0.08}>
              <div
                className={cn(
                  "relative flex h-full flex-col overflow-hidden rounded-2xl border bg-card p-8",
                  plan.featured && "border-primary/40"
                )}
              >
                {plan.featured && <BorderBeam size={80} duration={8} />}
                <div className="flex items-center justify-between">
                  <h2
                    className={cn(
                      "text-lg font-semibold",
                      plan.featured && "text-primary"
                    )}
                  >
                    {plan.name}
                  </h2>
                  {plan.featured && (
                    <span className="rounded-full bg-primary/15 px-3 py-1 text-xs font-medium text-foreground">
                      Most popular
                    </span>
                  )}
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  {plan.blurb}
                </p>
                <p className="mt-6 text-5xl font-semibold tracking-tight tabular-nums">
                  {plan.price}
                  {plan.unit && (
                    <span className="block text-base font-normal text-muted-foreground">
                      {plan.unit}
                    </span>
                  )}
                </p>
                <ul className="mt-8 flex-1 space-y-3 text-sm">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-3">
                      <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                        <CheckIcon className="size-3" />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Button
                  variant={plan.featured ? "default" : "outline"}
                  size="lg"
                  className="mt-8 w-full rounded-full"
                  asChild
                >
                  <NavLink href={plan.cta.href}>{plan.cta.label}</NavLink>
                </Button>
              </div>
            </BlurFade>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section id="updates" className="scroll-mt-24 pb-24">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <div>
            <h2 className="font-semibold">Not ready to decide yet?</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Get product news, tips and the occasional discount.
            </p>
          </div>
          <WaitlistForm className="w-full sm:max-w-sm" />
        </div>
      </section>

      {/* Comparison table */}
      <section className="pb-24">
        <div className="mx-auto max-w-4xl px-4 lg:px-8">
          <BlurFade>
            <h2 className="text-center text-3xl font-semibold tracking-tight">
              Compare plans
            </h2>
            <div className="relative mt-10 overflow-x-auto rounded-2xl border">
              <table className="w-full min-w-[32rem] border-collapse text-left">
                <thead>
                  <tr className="border-b bg-muted/40 text-sm">
                    <th className="p-4 font-medium">Feature</th>
                    <th className="w-32 p-4 text-center font-medium">
                      Starter
                    </th>
                    <th className="w-32 p-4 text-center font-medium text-primary">
                      Pro
                    </th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {comparison.map((row) => (
                    <tr key={row.feature} className="border-b last:border-0">
                      <td className="p-4 text-muted-foreground">
                        {row.feature}
                      </td>
                      <td className="p-4 text-center">
                        <Cell value={row.starter} />
                      </td>
                      <td className="p-4 text-center">
                        <Cell value={row.pro} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </BlurFade>
        </div>
      </section>

      {/* FAQ */}
      <section className="pb-28">
        <div className="mx-auto max-w-3xl px-4 lg:px-8">
          <BlurFade>
            <h2 className="text-center text-3xl font-semibold tracking-tight">
              Pricing questions
            </h2>
            <Accordion type="single" collapsible className="mt-10">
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
    </>
  );
}
