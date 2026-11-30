# Brightbuild — Handoff (30 Nov 2026, updated for v1.3.1)

## START HERE
- **What it is:** Brightbuild = Dyad (github.com/dyad-sh/dyad) forked and rebranded into a **free, website-only AI builder** with premium motion (GSAP, Lenis, Motion, Three.js). Windows desktop app (Electron). Owner's rules: no Dyad name, links or Pro anywhere a user can see; fully free; websites only. Owner talks in Bengali.
- **Repo (public):** https://github.com/ganguydhrubo/brightbuild (branch `main`, gh account `ganguydhrubo`)
- **Local folder:** `C:\Users\Dhrubo\claude code\dyad-src`
- **Downloads:** `https://github.com/ganguydhrubo/brightbuild/releases/download/v<version>/Brightbuild-Setup.exe`
  - v1.3.1 = current (released 30 Nov, CI passed). v1.3.0 = journey UI + Velora. v1.2.1 = template-id fix. v1.2.0 = free, no Dyad, plan logins.
  - v1.1.0 = website-only, but still showed Dyad templates/links/Pro. v1.0.0 = rebrand only.
- Not code-signed → SmartScreen: More info → Run anyway.
- **Commit identity:** Dhrubojyoti Gangopadhyay <gangulydhrubo@gmail.com>, no Co-Authored-By line.

## How to release
1. Change code, bump `"version"` in `package.json`.
2. Commit + `git push origin main`.
3. `gh workflow run release-windows.yml -R ganguydhrubo/brightbuild`
4. Wait ~20–30 min. CI (windows-2022) runs `npm ci`, a type check (report only), `npm run make`, then creates release `v<version>` with `Brightbuild-Setup.exe`, `RELEASES` and `*.nupkg`. The installed app auto-updates from these via update.electronjs.org, which needs a public repo and non-draft releases.
- Never full-build on this laptop (16 GB RAM, often ~3 GB free).
- Check type errors: `gh run view <id> --log | grep "error TS" | grep -v testing/fake-llm`. The ~205 errors in `testing/fake-llm-server/*` are harmless.

## Key design (read before changing)
- `src/lib/schemas.ts`: `isDyadProEnabled()` **always returns true** (every feature unlocked). `isDyadEngineEnabled()` = the real "has a Dyad Pro key" check. Use it for anything that calls Dyad's paid cloud (engine models, billing, subscription credits, compaction model, aux models, MCP auto-consent, model-picker paid models).
- Tools that need Dyad's engine are off (`isEnabled: () => false`): web_search, web_crawl, web_fetch, generate_image, code_search, explore_chat_history.
- Sub-agents (explorer/implementer/reviewer) use the **user's own selected model** when there is no Dyad key (`personaModelSettings` in `src/pro/.../subagents/subagent_manager.ts`).
- Upsell components return null at the top: ProBanner (all exports), DyadProTrialDialog, PromoMessage, FreeAgentQuotaBanner, PrivacyBanner, PortalMigrate, ProModeSelector, ReleaseChannelSelector, AnnotatorOnlyForPro.
- `src/lib/brightbuild.ts` → `WEBSITE_ONLY_MODE = true` hides Supabase/Neon/mobile UI.
- Website-only AI rules: `src/prompts/website_builder_prompt.ts`, put first in every system prompt (`constructSystemPrompt` wrapper in `system_prompt.ts`). It includes the Made-with-Brightbuild badge rule.
- Lower-case `dyad` NOT renamed on purpose: `<dyad-write>` AI tags, `dyad://` deep-link protocol, `@dyad-sh/*` npm packages (incl. the component tagger in generated projects).

## What each version changed
### v1.0.0 — rebrand
Name/logo (blue shield), light trust-blue theme (globals.css + purple→blue remap), package/forge config, upstream workflows removed, Windows release workflow.

### v1.1.0 — website-only
Website-only system prompt; motion starter in `scaffold/` (gsap, lenis, motion, three + helpers in `src/components/motion/`); website home screen and 16 website idea cards; DB/mobile UI hidden; "Publish" → "Go Live".

### v1.2.0 — fully free, no Dyad
- Every remaining word "Dyad" → "Brightbuild" (src + all locales). Dyad docs/buy links → own README. Help → Docs = README; Report a Bug → own GitHub issues, with no log or screenshot uploads.
- Removed: Upgrade to Pro (home), trial/promo/quota/credits banners, Pro labels in settings, the unlock-with-Pro dialog (now "Connect provider"), paid "auto" models and provider card.
- Templates: only "Motion Website" (cover `assets/templates/motion-website.png`). Community templates off. An old saved template id falls back to it.
- Auto-update → own repo. Release notes off. Telemetry never sent (PostHog `before_send` returns null; Telemetry settings removed).
- Unlocked free: Agent mode (no daily quota), visual editor, screenshot annotator.
- Hidden (paid cloud only): voice input (owner said not now), AI image generator, AI theme generator, shell tool, cloud sandbox, MCP auto-approve.
- **Plan logins without API keys:** `src/components/SubscriptionLogins.tsx` sits at the top of Settings → Model Providers.
  - "Sign in with ChatGPT": OpenAI OAuth like Codex CLI (auth.openai.com, localhost:1455), uses the Plus/Pro plan.
  - "Use Claude login": local Claude Code CLI login. `enableClaudeCodeSubscription` now defaults to true.
- Generated sites get `<MadeWithBrightbuild />` (scaffold `src/components/made-with-brightbuild.tsx`). The AI adds it to older projects too.

### v1.2.1 — template fix
"Template next has no GitHub URL": old saved template ids now fall back to the website starter (`createFromTemplate.ts` uses the resolved id; `schemas.ts` normalises `selectedTemplateId` to a known template).

### v1.3.0 — dead-simple journey (owner: prompt → preview → change → Go Live, gamified, no code)
- `src/components/chat/WebsiteJourney.tsx` (mounted in `ChatPanel.tsx`):
  - `WebsiteJourney` is a 4-step bar (Describe, Preview, Polish with a change count, Go Live). It has a progress bar, a pulse on the current step, toasts with a confetti burst on the first draft and on going live, and a Go Live button that opens the publish tab.
  - `QuickChanges` shows one-tap prompt chips above the chat box.
- Preview tabs are now only Preview and Go Live (`PreviewToolbar.tsx` TAB_ORDER).
- Removed: terminal button, uncommitted-files banner (`ChatHeader.tsx`) and the Build/Ask/Plan picker (`ChatInputControls.tsx`).
- Chat mode is always `local-agent` (`schemas.ts` normalisation).
- Sites folder `~/dyad-apps` → `~/brightbuild-sites`. `paths.ts` moves the old folder once; app paths are relative, so old sites keep working. The `.dyad/` folder inside each site is kept on purpose: it is wired into many internals.
- Velora SaaS template:
  - Fork: ganguydhrubo/velora-ui (MIT, Next.js).
  - Ported to React + Vite + Tailwind v4 as a complete project in `scaffold-templates/velora/`. It has Home, Pricing, About and Contact pages, 23 effects, the example brand "Nimbus", and LICENSE-VELORA.md (must keep).
  - Registered in `src/shared/templates.ts` (`BRIGHTBUILD_OVERLAY_TEMPLATE_IDS`).
  - `createFromTemplate.ts` copies a bundled template folder as-is if it has a package.json; otherwise it lays it over `scaffold/`.
  - Forge packages it because `/scaffold*` is not ignored.

### v1.3.1 — ready-made effects (fewer tokens, better sites)
- `scaffold/src/components/magicui/` has 28 Magic UI components and `scaffold/src/components/animata/` has 13 Animata components (both MIT; `scaffold/THIRD_PARTY_LICENSES.md` must be kept).
- Keyframes are in `scaffold/tailwind.config.ts`. New dependency: `cobe` (globe).
- They are listed in `scaffold/AI_RULES.md` ("Ready-made effects"), and `WEBSITE_ONLY_PROMPT` tells the AI to use them first.

### GitHub template research (30 Nov)
- The best-looking "award" repos have **no licence** (adrianhajdin, codebucks27, Fullstack-Empire, cruip), so they must not be used.
- The MIT ones are Next.js or component libraries.
- Usable MIT sources: Magic UI, Motion Primitives (not added yet), Animata, Velora, drei, r3f-scroll-rig.
- React Bits has an unclear licence, so skip it.

## Not done / next steps
0. Hand-test v1.3.1 in the real app:
   - The journey bar and its celebrations.
   - The quick-change chips.
   - Creating a site from the Velora template (pnpm may need build approvals; the runtime writes `allowBuilds`).
   - The old-folder move on a machine that has `~/dyad-apps`.
   - CI reported no type errors in the changed files. The tests in PreviewToolbar/ChatPanel that expect the old tabs will fail; they are not run in CI.
1. **Hand-test v1.2.0:**
   - Install it.
   - Settings: Sign in with ChatGPT (Plus), and the Claude login.
   - Build one website, then Go Live.
   - Check Help, templates and the model menu for anything Pro or Dyad.
2. **Gemini login (owner: later).** Plan: add the npm package `ai-sdk-provider-gemini-cli@2.0.1`, which matches AI SDK v6 and uses `createGeminiProvider({ authType: "oauth-personal" })` after the user runs `gemini` once.
   - Provider wiring: add `gemini-cli` to `CLOUD_PROVIDERS` + `MODEL_OPTIONS` in `language_model_constants.ts`, and a `case "gemini-cli"` in `get_model_client.ts`.
   - Setup state: on "Use Gemini login", set a placeholder key so `isProviderSetup` is true. Hide the provider from the API-key grid. Add a card to SubscriptionLogins.
   - Risk: `@google/gemini-cli-core` is large. It must bundle with vite main (forge `ignore` drops unlisted node_modules), so test the CI build.
3. Background calls still go to api.dyad.sh: model catalog, desktop config, MCP catalog, pnpm approve-builds list, and Supabase/Neon OAuth (hidden). None are visible. Turn off if the owner wants zero Dyad contact; check the fallbacks first.
4. Own hosting for Go Live (no Vercel account) — not started.
5. Non-English locales were name-swapped only.
6. Code signing needs a paid certificate.
7. Tests/e2e that expect "Dyad" or the old Pro behaviour will fail. They are not run in CI.

## Legal — must keep
Keep `LICENSE`, `NOTICE` (Dyad credit) and `src/pro/LICENSE`. `src/pro/` is FSL-1.1: free non-commercial use is fine, but rewrite or remove it before selling Brightbuild.
