import { MadeWithBrightbuild } from "@/components/made-with-brightbuild";
import { Logo } from "./logo";
import { NavLink } from "./nav-link";
import { site } from "./site-config";

const groups = [
  {
    title: "Product",
    links: [
      { text: "Features", href: "/#features" },
      { text: "Integrations", href: "/#integrations" },
      { text: "Pricing", href: "/pricing" },
      { text: "FAQ", href: "/#faq" },
    ],
  },
  {
    title: "Company",
    links: [
      { text: "About", href: "/about" },
      { text: "Customers", href: "/#testimonials" },
      { text: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Get started",
    links: [
      { text: "Start free", href: "/pricing" },
      { text: "Book a demo", href: "/contact" },
      { text: "Talk to sales", href: "/contact" },
    ],
  },
];

const headingId = (title: string) =>
  `footer-${title.toLowerCase().replace(/[^a-z]+/g, "-")}`;

export function SiteFooter() {
  return (
    <footer className="border-t border-border/40 pt-14">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-8 gap-y-10 px-4 md:grid-cols-4 lg:grid-cols-[1.6fr_repeat(3,1fr)] lg:px-8">
        <div className="col-span-2 md:col-span-4 lg:col-span-1">
          <Logo />
          <p className="mt-3 max-w-xs text-sm text-muted-foreground">
            {site.tagline} Projects, reporting and integrations in one fast,
            beautiful workspace.
          </p>
          <a
            href={`mailto:${site.email}`}
            className="mt-4 inline-block text-sm font-medium text-primary hover:underline"
          >
            {site.email}
          </a>
        </div>
        {groups.map((group) => (
          <nav key={group.title} aria-labelledby={headingId(group.title)}>
            <h2 id={headingId(group.title)} className="text-sm font-semibold">
              {group.title}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              {group.links.map((link) => (
                <li key={link.text}>
                  <NavLink
                    href={link.href}
                    className="transition-colors hover:text-foreground"
                  >
                    {link.text}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="mx-auto mt-12 flex max-w-6xl flex-col items-center justify-between gap-2 border-t border-border/40 px-4 pt-6 text-center text-xs text-muted-foreground md:flex-row md:text-left lg:px-8">
        <span>
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </span>
        <span>Every animation respects prefers-reduced-motion.</span>
      </div>
      <MadeWithBrightbuild />
    </footer>
  );
}
