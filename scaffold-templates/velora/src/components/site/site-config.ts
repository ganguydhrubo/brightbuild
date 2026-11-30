/** Brand name and navigation, shared by the header, mobile menu and footer. */
export const site = {
  name: "Nimbus",
  tagline: "The workspace that keeps your team in flow.",
  email: "hello@nimbus.example",
};

export const navLinks = [
  { href: "/#features", label: "Features" },
  { href: "/#testimonials", label: "Customers" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
