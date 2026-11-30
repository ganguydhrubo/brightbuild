# Brightbuild — Handoff (30 Nov 2026)

## START HERE
- **What it is:** Brightbuild = Dyad (github.com/dyad-sh/dyad) forked and rebranded into a **website-only AI builder** with premium motion (GSAP, Lenis, Motion, Three.js). Windows desktop app (Electron).
- **Repo (public):** https://github.com/ganguydhrubo/brightbuild (branch `main`, gh account `ganguydhrubo`)
- **Local folder:** `C:\Users\Dhrubo\claude code\dyad-src`
- **Latest download (v1.1.0):** https://github.com/ganguydhrubo/brightbuild/releases/download/v1.1.0/Brightbuild-Setup.exe (≈168 MB, not code-signed → SmartScreen: More info → Run anyway)
- **Older v1.0.0** (rebrand only, still general app builder): .../releases/download/v1.0.0/Brightbuild-Setup.exe
- **Commit identity used:** Dhrubojyoti Gangopadhyay <gangulydhrubo@gmail.com>, no Co-Authored-By line.

## How to release a new version
1. Change code, bump `"version"` in `package.json` (e.g. 1.2.0).
2. Commit + `git push origin main`.
3. `gh workflow run release-windows.yml -R ganguydhrubo/brightbuild`
4. Wait ~20–30 min. The workflow builds on GitHub (windows-2022), creates release `v<version>` and uploads `Brightbuild-Setup.exe`.
- Do **not** build the full app on this laptop (16 GB RAM, often only ~3 GB free). CI does it.
- The "Type check (report only)" step always shows ~205 errors from `testing/fake-llm-server/*` (missing express types). These are harmless. Only look for errors in `src/`. There were none in v1.1.0.

## What was changed from Dyad
### v1.0.0 — rebrand
- Name `Dyad` → `Brightbuild` in all user-facing text (src + all locales). Script: replaced the word `Dyad` except in `Dyad Pro`, `Dyad Free`, `Dyad Engine` (those are Dyad's own paid service).
- Lower-case `dyad` NOT touched on purpose: `<dyad-write>` etc. are the AI's code tags, and the `dyad://` deep-link protocol is used by Dyad's OAuth for Supabase/Neon/Vercel connects.
- `package.json`: name `brightbuild`, productName `Brightbuild`, licence Apache-2.0, repo → ganguydhrubo/brightbuild.
- `forge.config.ts`: protocol name, icon URL, GitHub publisher → ganguydhrubo/brightbuild.
- Issue links → ganguydhrubo/brightbuild (`ErrorBoundary.tsx`, `issueBody.ts`, `PromoMessage.tsx`).
- New logo: `assets/logo.svg` (blue shield + tick + spark) → `assets/icon/logo.png/.ico/.icns` (made by headless Chrome + PIL).
- Theme (`src/styles/globals.css`): light trust-blue palette (navy text, soft blue-white backgrounds, blue primary). Extra `@theme` block remaps all `purple/violet/indigo/fuchsia-*` Tailwind classes to blue.
- All upstream workflows deleted (needed Dyad's secrets). Only `.github/workflows/release-windows.yml` remains. `CLA.md` and `dependabot.yml` removed.

### v1.1.0 — website-only
- `src/prompts/website_builder_prompt.ts`: `WEBSITE_ONLY_PROMPT` (identity, scope, refusal of apps/SaaS/HRM with a website offer, award-level motion quality bar, responsive + reduced-motion rules, Go Live hint) and `WEBSITE_AI_RULES`.
- `src/prompts/system_prompt.ts`: `constructSystemPrompt` now wraps the original (`constructSystemPromptInner`) and puts `WEBSITE_ONLY_PROMPT` first, for every chat mode.
- Starter template `scaffold/`: added gsap, @gsap/react, lenis, motion, three, @react-three/fiber, @react-three/drei (+ pnpm lock updated). New `src/components/motion/` helpers: SmoothScroll, Reveal, SplitText, Marquee, Magnetic, Parallax, CountUp. App wrapped in `<SmoothScroll>`. New animated starter `Index.tsx`. "Made with Dyad" badge removed. `AI_RULES.md` = website rules. The starter was tested: tsc clean, vite build OK.
- Home screen: "What website shall we create?". The 16 idea cards are all premium website briefs (`src/prompts/inspiration_prompts.tsx`). Input placeholder: "Describe the website you want...". Preview tab "Publish" → "Go Live".
- `src/lib/brightbuild.ts` → `WEBSITE_ONLY_MODE = true`. Hides the Supabase/Neon cards and mobile (Capacitor) controls in `app-details.tsx`, and the Supabase/Neon integrations in `settings.tsx`.
- README credits section removed on owner's request (README now: "Licence: see LICENSE and NOTICE").

## AI models (owner asked)
- A Gemini free key (Google AI Studio) works: Gemini 3.5 Flash / 3.1 Pro / 2.5 Pro are built in. GPT 5.x and Claude keys work too. There is Claude Code CLI support in the code (`src/ipc/services/claude_code/`), but it has NOT been tested.
- Honest quality note: oryzo.ai-level sites need real 3D models and photos. AI gets ~70–80% there. Best results come from Claude Opus/Sonnet or Gemini 3.1 Pro. The free tier has daily limits.

## Legal — must keep
- Keep `LICENSE`, `NOTICE` (has the Dyad credit) and `src/pro/LICENSE`. Apache 2.0 requires them, and they never show in the app.
- `src/pro/` is FSL-1.1 (not Apache). Free/personal use is OK. Before **selling** Brightbuild, remove or rewrite `src/pro/` (it holds the local agent, turbo edits and Pro prompts).
- Telemetry (PostHog) and the Dyad Pro / Dyad Engine services still point to Dyad. They are unchanged.

## Not done yet / next steps
1. **Not tested by hand:** v1.1.0 has not been installed and clicked through yet. First check: install → add a Gemini key → build one website → Go Live with Vercel.
2. **Go Live** still uses the existing Vercel/Cloudflare integration, so each user must connect a Vercel account once. Option B (our own hosting at `*.brightbuild.site`, no user account) needs a domain plus a small upload/serve service (e.g. Cloudflare Worker + R2). Not started.
3. Non-English locales (es, fr, ko, pt-BR, tr, zh-CN) got the name change but not the new website wording.
4. Possible: hide more app-only UI (Nitro/server nudges, MCP, database tools in agent mode), add a style picker (minimal / bold / luxury / playful + motion level) on home, auto screenshot-review pass after each build.
5. Code signing (removes the SmartScreen warning) needs a paid certificate.
6. Tests/e2e that expect the word "Dyad" will fail. They are not run in CI.
