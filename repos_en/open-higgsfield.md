# open-higgsfield — Self-hosted generation studio calling 38 image/video models from a single prompt bar

**Repo:** https://github.com/wide-trace/open-higgsfield · **Language:** TypeScript · **License:** none

## What does it do?
A Next.js 16-based web studio pitched as an open-source alternative to Higgsfield AI: from a single prompt box, it lets you pick from 8 image + 30 video models (Soul 2, Kling 3, Seedance 2.5, Flux, Wan, Ideogram, etc.) and generate media, reading each model's settings (aspect ratio, resolution, duration, audio, batch) from a catalog and adapting the UI accordingly. Results are collected in a gallery (Image/Video/Assets/Favorites) with 60 entries persisted in browser IndexedDB. However, the engine isn't in the repo: generation calls an external "platform" API pointed to by `HF_API_BASE_URL` using the user's own `id:secret` key.

**Setup.** See [package.json](https://github.com/wide-trace/open-higgsfield/blob/b16a0efe4d7e2707b56f8ccb02387fd2a9d2eddf/package.json) for the declared environment. The dependency list includes `@tanstack/react-virtual`, `@vercel/blob`, `next`, `react` and `react-dom`. Package scripts include `dev` and `build`. Inspect what these names invoke before testing a local change.

**Repository layout.** Of 105 files in the [inspected Git tree](https://github.com/wide-trace/open-higgsfield/tree/b16a0efe4d7e2707b56f8ccb02387fd2a9d2eddf), 9 sit at the root. Leading directories by file count include `src/` (78), `public/` (17) and `scripts/` (1). The most frequent extensions under `src/` account for 58 `.ts`, 16 `.tsx` and 2 `.css` files.

## Use cases
- Standing up a Higgsfield-style multi-model image/video generation UI on a single screen
- Generating with your own API key and storing favorite/archived outputs in the browser
- Restoring recurring prompts + settings with "Reuse" to generate variations
- Testing the hosted version (openhiggsfield.ai) for small teams and evaluating a move to your own server
- Using it as a code reference for a multi-model "model catalog" UI built with Next.js 16 / React 19 / Zustand

## Pros
- 38 models managed from a single catalog in one UI; adding a new model is as simple as adding a catalog entry
- Thoughtful studio UX: live generation lifecycle, batch download, 6-second undoable delete, empty-state suggestions
- No heavy browser infrastructure; clean state management using Zustand stores and IndexedDB
- Hosted demo (openhiggsfield.ai) can be tried with zero setup
- Keys are stored in an httpOnly cookie, so the browser doesn't talk directly to the generation API

## Cons
- **No license:** GitHub shows `license: null`; although the README calls it "open-source", the default is "all rights reserved"—forking or commercial use is legally ambiguous (issues #2 and #55 remain open)
- **Self-hosting is half-baked in practice:** `HF_API_BASE_URL` is missing from both the README and commit history; per issue #4, without knowing the right origin, `pnpm dev` boots up but can't submit any model jobs. Generation still relies on an external platform and paid API key
- **Unclear target platform:** the `id:secret` and `Authorization: Key` scheme points to a specific provider; only the UI layer is actually open source
- **Development has stalled:** only 3 commits (August 26 – September 17, 2026), a single contributor, and no release tags
- **Issue load and bugs:** 62 open issues/PRs; React #441 / HTTP 500 errors on video (December 2026), and requests for keyless "Local GPU/ComfyUI" support (#64) have gone unanswered
- Upload flow depends on Vercel Blob; deploying outside Vercel requires extra adaptation

## Repo health
- **Data as of 2026-12-22:** Stars: **12,080** · Forks: **1,863** · Open issues/PRs: **62** · Last commit: **2026-09-17** · Latest release: **none** · Last push: 2026-09-17 · Archived: no
- Assessment (2026-12-22): **stagnant** — Last commit and last push stuck on 2026-09-17, no GitHub release at all; despite 12,080 stars, development has been stopped for ~3 months and 62 issues accumulated.

## Best practices
- **Scenario:** You want to test locally → **How to use:** Test your key on the hosted version first; after running `pnpm install && pnpm dev` on your server, verify the right provider/gateway origin for `HF_API_BASE_URL`; generation won't work unless an endpoint implements the `POST {base}/{model}` + `GET {base}/requests/{id}/status` schema noted in issue #4.
- **Scenario:** Using it in a project with license risk → **How to use:** Wait for a response on issue #55 before forking or putting it into commercial work; treat it strictly as inspiration/code reference until a license is added.
- **Scenario:** Adding your own model → **How to use:** Add a new entry under `src/generation/catalog/`; allowlists, media roles, and settings propagate to the UI automatically without updating a separate list.
- **Scenario:** Long generation sessions → **How to use:** Result URLs have limited CDN lifetimes; download important outputs from the gallery immediately rather than relying on the 60-item IndexedDB history.
- **Scenario:** Team sharing → **How to use:** Since keys are stored per user in a cookie, each user enters their own key; to pin a shared key server-side, you'll need to modify the server actions.

**Worked example.** Match resolution, duration and count across models. Check billed calls after retries. Identical interface labels can hide different provider semantics.

Related source — [next.config.ts](https://github.com/wide-trace/open-higgsfield/blob/b16a0efe4d7e2707b56f8ccb02387fd2a9d2eddf/next.config.ts).

## Alternatives
- **synvia-corp/Open-Higgsfield** — a more comprehensive MIT-licensed fork claiming 240+ models, CLI + MCP, and local GPU execution if licensing and model count are priorities
- **ComfyUI** — if you want generation to run completely on a local GPU with no external platform keys
- **Official Higgsfield** — if an end-to-end managed experience on its own infrastructure and subscription model is enough
- **Open WebUI / your own Next.js UI** — if you just want a thin client wrapping a single provider's API

## Verdict summary
- ✅ **Use:** If you want ready-made, polished Next.js code for a multi-model generation UI; if you want to test the hosted version or pair it with a gateway whose `HF_API_BASE_URL` you know; if you're okay with the license ambiguity.
- ❌ **Skip:** If you want to run generation locally without paying an external platform or needing API keys; if you're planning a commercial product or fork (no license); if you expect active maintenance, releases, and bug fixes.
