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

## Ready-made effects (use these first)
Polished, tested effects are already in the project. PREFER these over writing new animation code: import them, pass props, style with className. Only write a new effect when nothing below fits. Keyframes are already in tailwind.config.ts; do not re-add them. Do not edit these files unless a bug needs fixing.

Magic UI — `import { Name } from "@/components/magicui"`:
- AnimatedGradientText — gradient that flows through text; hero keyword or badge.
- AnimatedShinyText — light sweep across muted text; "New feature" pill above a hero.
- AuroraText — colourful aurora fill for one or two words in a headline.
- WordRotate — swaps words in place (words={[...]}); "Build for ___" headlines.
- HyperText — letters scramble then settle; tech/dev-tool headings.
- TextAnimate — text enters by word/character/line (animation="blurInUp" etc.); section titles and taglines.
- TypingAnimation — typewriter with cursor, can cycle words; terminal or AI-product heroes.
- TextReveal — words light up as you scroll a tall section (children must be a string); manifesto/mission statements.
- BlurFade — blur + fade + slide in on view (inView, delay); stagger cards and images.
- NumberTicker — counts up to value on view; stats rows (prefer over CountUp when you want a spring feel).
- BorderBeam — light beam running around a card border; put inside a relative, rounded card.
- ShineBorder — animated gradient border; pricing cards and featured panels.
- MagicCard — card with a spotlight that follows the cursor; feature grids.
- ShimmerButton — dark button with a shimmering edge; main hero CTA.
- RainbowButton — rainbow-glow button (variant="default" | "outline"); bold CTA.
- Particles — interactive particle field (absolute inset-0 behind content); hero backgrounds.
- FlickeringGrid — canvas grid of flickering squares; subtle section backgrounds.
- DotPattern — SVG dot background (pair with a [mask-image:radial-gradient(...)] class); behind heroes.
- RetroGrid — synthwave perspective grid floor; hero bottoms.
- Meteors — falling meteor streaks (number={20}) inside a relative overflow-hidden box; dark heroes and cards.
- LightRays — soft light rays from the top; dark, cinematic heroes.
- Globe — interactive 3D dotted globe (uses the small "cobe" package); "global reach" sections.
- OrbitingCircles — icons orbiting a centre (radius, reverse); integrations sections.
- AnimatedBeam — animated line between two refs inside a container ref; "how it connects" diagrams.
- BentoGrid + BentoCard — bento feature layout with icon, text and CTA; features overview.
- ScrollProgress — thin progress bar fixed to the top of the page; long-form pages.
- Safari — browser-window mockup (url, imageSrc or videoSrc); product screenshots.
- Iphone — iPhone frame (src or videoSrc); mobile app showcases.

Animata — `import { Name } from "@/components/animata"`:
- WaveReveal — letters or words rise in a wave with blur (text, mode="letter" | "word"); big hero titles.
- GlitchText — RGB glitch on text (children is a string); bold, edgy headings.
- MirrorText — stacked echo slices that slide on hover; playful section labels.
- FlipCard (with FlipCard.Front and FlipCard.Back) — 3D flip on hover; team, services and before/after.
- GlowingCard — gradient-rim card that glows on hover; highlight one plan or feature.
- BlurryBlob — two pulsing colour blobs; ambient light behind a heading.
- ShootingStars — night sky with shooting stars, children render on top; dark heroes.
- ImagesReveal — fanned stack of tilted photos that pop in (images={[{ src, alt }]}); portfolio and about sections.
- TrailingImage — images trail the cursor (images={[...]}); creative portfolio heroes.
- Expandable — accordion-style image gallery that expands on hover (list={[{ image, title }]}); galleries and destinations.
- SlideArrowButton — pill button whose arrow fills the button on hover; secondary CTAs.
- AnimatedBorderTrail — light trail that circles a box border; callouts and featured items.
- StackedSections — each child pins and stacks like cards while scrolling; process steps and case studies.

Use real content and alt text with these too. Keep motion purposeful: one or two signature effects per section, not all at once.

## Quality rules
- Premium, award-level design: expressive hero, scroll reveals, smooth scrolling, micro-interactions.
- Fully responsive (375 / 768 / 1440). Respect prefers-reduced-motion.
- Real copy, real Unsplash images with alt text, sticky nav with mobile menu, proper footer.
- shadcn/ui components and lucide-react icons are available when useful.
- Keep the <MadeWithBrightbuild /> badge (src/components/made-with-brightbuild.tsx) at the very bottom of the footer on every page.
