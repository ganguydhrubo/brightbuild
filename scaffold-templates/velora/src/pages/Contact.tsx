import { CalendarIcon, LifeBuoyIcon, MailIcon } from "lucide-react";

import { BlurFade } from "@/components/effects/blur-fade";
import { ContactForm } from "@/components/forms/contact-form";
import { PageHeader } from "@/components/site/page-header";
import { site } from "@/components/site/site-config";
import { usePageMeta } from "@/lib/use-page-meta";

const channels = [
  {
    icon: <MailIcon className="size-5" />,
    title: "Email",
    body: "For sales, billing and partnership questions.",
    detail: site.email,
  },
  {
    icon: <CalendarIcon className="size-5" />,
    title: "Book a demo",
    body: "A 20-minute walkthrough tailored to your team.",
    detail: "Mention “demo” in your message",
  },
  {
    icon: <LifeBuoyIcon className="size-5" />,
    title: "Help centre",
    body: "Guides, how-tos and answers to common questions.",
    detail: "Replies within one business day",
  },
];

export default function Contact() {
  usePageMeta(
    "Contact",
    "Questions about Nimbus, pricing or a demo for your team? Send us a message — a real person reads every one."
  );

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title={
          <>
            Talk to a <span className="text-primary">human</span>
          </>
        }
        description="Questions about Nimbus, pricing or a demo for your team? Send a message — we read everything."
      />

      <section className="pb-28">
        <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 lg:grid-cols-[1fr_1.3fr] lg:gap-16 lg:px-8">
          <BlurFade direction="right">
            <div className="space-y-4">
              {channels.map((channel) => (
                <div
                  key={channel.title}
                  className="flex items-start gap-4 rounded-2xl border bg-card p-6"
                >
                  <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    {channel.icon}
                  </span>
                  <div>
                    <h2 className="font-semibold">{channel.title}</h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {channel.body}
                    </p>
                    <p className="mt-2 text-sm font-medium text-primary">
                      {channel.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </BlurFade>
          <BlurFade direction="left" delay={0.12}>
            <ContactForm />
          </BlurFade>
        </div>
      </section>
    </>
  );
}
