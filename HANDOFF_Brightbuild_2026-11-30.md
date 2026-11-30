# Brightbuild — Handoff (30 Nov 2026, updated for v1.2.0)

## START HERE
- **What it is:** Brightbuild = Dyad (github.com/dyad-sh/dyad) forked and rebranded into a **free, website-only AI builder** with premium motion (GSAP, Lenis, Motion, Three.js). Windows desktop app (Electron). Owner's rules: no Dyad name, links or Pro anywhere a user can see; fully free; websites only. Owner talks in Bengali.
- **Repo (public):** https://github.com/ganguydhrubo/brightbuild (branch `main`, gh account `ganguydhrubo`)
- **Local folder:** `C:\Users\Dhrubo\claude code\dyad-src`
- **Downloads:** `https://github.com/ganguydhrubo/brightbuild/releases/download/v<version>/Brightbuild-Setup.exe`
  - v1.2.0 = current (free, no Dyad, plan logins). The build was started 30 Nov (run 46362912738). Check it finished and the release has the exe + RELEASES + .nupkg.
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

## Not done / next steps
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
