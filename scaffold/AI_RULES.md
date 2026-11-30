# Brightbuild website rules

- This project is a marketing WEBSITE (not a web app). No logins, databases or server code.
- React + TypeScript + Vite + Tailwind CSS. Pages in src/pages, components in src/components. Routes live in src/App.tsx.
- The main page is src/pages/Index.tsx. Always update it so new sections are visible.

## Motion toolkit (already installed)
- gsap + @gsap/react (useGSAP) + ScrollTrigger for scroll-driven animation.
- lenis for smooth scrolling (set up in src/components/motion/SmoothScroll.tsx).
- motion (import { motion } from "motion/react") for component animation and page transitions.
- Ready-made helpers in src/components/motion/: Reveal, SplitText, Marquee, Magnetic, Parallax, SmoothScroll, CountUp.
- three + @react-three/fiber + @react-three/drei are available for optional 3D hero scenes.

## Quality rules
- Premium, award-level design: expressive hero, scroll reveals, smooth scrolling, micro-interactions.
- Fully responsive (375 / 768 / 1440). Respect prefers-reduced-motion.
- Real copy, real Unsplash images with alt text, sticky nav with mobile menu, proper footer.
- shadcn/ui components and lucide-react icons are available when useful.
- Keep the <MadeWithBrightbuild /> badge (src/components/made-with-brightbuild.tsx) at the very bottom of the footer on every page.
