<p align="center"><img src="assets/icon/logo.png" width="96" alt="Brightbuild logo"></p>

# Brightbuild

Brightbuild is a free AI app builder that runs on your own computer. Describe the app you want, and Brightbuild writes the code, shows a live preview, and keeps every change in Git so you can go back at any time.

- **Local and private** – your projects stay on your machine.
- **Bring your own AI key** – OpenAI, Anthropic, Google, OpenRouter or local models.
- **Clean light theme** – calm blues built for long working sessions.

## Download (Windows)

Get the latest installer from the [Releases page](https://github.com/ganguydhrubo/brightbuild/releases/latest) – download **Brightbuild-Setup.exe** and run it.

The installer is not code-signed yet. If Windows SmartScreen shows a warning, click **More info**, then **Run anyway**.

## Build from source

Needs Node.js 24.

```
npm ci
npm run make
```

The installer appears in `out/make/squirrel.windows/x64/`.

## Credits and licence

Brightbuild is a fork of [Dyad](https://github.com/dyad-sh/dyad) by Dyad Tech, Inc. and its contributors. It is not made by or endorsed by Dyad.

- Code outside `src/pro/` is under the Apache License 2.0 (see `LICENSE` and `NOTICE`).
- Code inside `src/pro/` is under the Functional Source License 1.1 (see `src/pro/LICENSE`). It does not allow selling this software as a commercial product that competes with Dyad.
- "Dyad Pro" features shown in the app are Dyad's own paid service.
