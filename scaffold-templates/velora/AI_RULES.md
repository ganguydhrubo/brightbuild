# Brightbuild website rules

- This project is a marketing WEBSITE (not a web app). No logins, databases or server code.
- Forms (contact, sign-up) are frontend only: on submit they show a friendly thank-you state. Never add a backend, API route or secret key.
- React 19 + TypeScript + Vite + Tailwind CSS v4. Pages in src/pages, components in src/components. Routes live in src/App.tsx.
- The main page is src/pages/Index.tsx. Always update it so new sections are visible.
- The example brand is "Nimbus". Brand name, email and nav links live in src/components/site/site-config.ts.

## Project layout
- src/App.tsx: routes plus the shared Layout (SiteHeader, page, SiteFooter) and a ScrollManager that handles "/#section" links. Add new routes above the catch-all "*" route.
- src/pages/: Index (landing), Pricing, About, Contact, NotFound. Each page calls usePageMeta(title, description) from src/lib/use-page-meta.ts.
- src/components/site/: SiteHeader (fixed, blurred), MobileNav (slide-over sheet), SiteFooter, PageHeader (hero for inner pages), Logo, NavLink (router link that takes href).
- src/components/effects/: animated building blocks — BlurFade (scroll reveal), TextReveal, Typewriter, AnimatedGradientText, AuroraBackground, GridPattern/DotPattern, RetroGrid, Particles, Meteors, Marquee, BentoGrid/BentoCard, BorderBeam, OrbitingCircles, AnimatedBeam, AnimatedList, NumberTicker, SpotlightCard, TiltCard, Dock/DockIcon, ShimmerButton, ScrollProgress, AvatarCircles, BrowserMockup.
- src/components/demo/: assembled sections used on the landing page — HeroMockup, ActivityList, IntegrationsBeam, CustomerLogos.
- src/components/forms/: ContactForm, WaitlistForm (no network requests).
- src/components/ui/: shadcn-style Button, Accordion, Input, Label, Textarea, Sheet (built on the `radix-ui` package).

## Styling (Tailwind CSS v4)
- There is NO tailwind.config file. Tailwind v4 runs through @tailwindcss/vite; theme tokens, keyframes and custom variants live in src/globals.css (@theme inline + :root/.dark CSS variables in oklch).
- Rebrand by changing the tokens in src/globals.css: --primary, --brand-from, --brand-via, --brand-to (and their .dark versions). Never hardcode brand colours in components; use bg-primary, text-primary, from-brand-from etc.
- Dark mode follows the visitor's system setting (a small script in index.html toggles the .dark class). Check both themes.
- Fonts: Geist and Geist Mono from Google Fonts (link in index.html).
- Use the v4 syntax: size-4, bg-primary/15, [mask-image:...], text-balance. Do not add @tailwind directives or a PostCSS config.

## Motion
- motion (import { motion } from "motion/react") powers the effects. Prefer the ready-made components in src/components/effects before writing new animation code.
- Every animation must respect prefers-reduced-motion: use useReducedMotion() from motion/react or Tailwind's motion-safe:/motion-reduce: variants, and add new CSS animations to the reduced-motion block in src/globals.css.
- Avoid layout shift: reserve space for animated text and images.

## Quality rules
- Premium, polished design: expressive hero, scroll reveals, micro-interactions.
- Fully responsive (375 / 768 / 1440), no horizontal scroll on phones.
- Real copy, real Unsplash images with alt text when images are needed, sticky nav with mobile menu, proper footer.
- lucide-react icons are available.
- Keep the <MadeWithBrightbuild /> badge (src/components/made-with-brightbuild.tsx) at the very bottom of the footer on every page. It is rendered by SiteFooter, so every page that uses the shared Layout has it.
- Keep LICENSE-VELORA.md: the animated components are adapted from Velora UI under the MIT License.
