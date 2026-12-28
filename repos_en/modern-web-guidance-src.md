# modern-web-guidance-src — the source repo for Google Chrome's skills that give coding agents modern web platform guidance

**Repo:** https://github.com/GoogleChrome/modern-web-guidance-src · **Language:** TypeScript · **License:** Apache-2.0 (code) + CC-BY 4.0 (`guides/` content)

## What does it do?
Modern Web Guidance is a skill and CLI set that gives coding agents expert-curated guidance on modern browser APIs, CSS/HTML features, performance and accessibility. This repo is the source of the distributed skill: guides for 284 web features, a Chrome extensions pack, the search/retrieve CLI that lets agents find them, a legacy-pattern scanner (`legacy-scan`), and the quality measurement infrastructure (eval/grading). It is stewarded by the Chrome, Edge, Firefox and MDN teams.

## Use cases
- Steering a coding agent (Claude Code, Codex, Copilot CLI, Antigravity, Gemini, etc.) toward native CSS/JS APIs instead of old jQuery/polyfill patterns
- Feeding the correct, up-to-date pattern into the agent's context when building a new UI component (dialog, popover, anchor positioning, view transitions) with an agent
- Scanning an existing codebase with `legacy-scan .` to find patterns worth modernizing
- Getting practical guidance on accessibility, form validation and Core Web Vitals/INP optimization
- Using the separate `chrome-extensions` skill pack while building a Chrome extension (Manifest V3)
- As a contributor, authoring new guides, adding eval scenarios/grading and tracking results on the dashboard

## Pros
- Stewarded jointly by Google Chrome, Microsoft Edge, Mozilla Firefox and MDN teams; close to a neutral platform reference
- The CLI can run fully offline: a self-contained, zero-dependency npm package using local embeddings + BM25, with no API keys required
- Guides are token-efficient; evals prune content models already know (284 features, two separate skill packs)
- The README eval table shows concrete gains: task pass rates for the same agents rose from ~49–58% to ~85–98% (varies by model/version)
- Useful CLI commands such as `search`, `retrieve`, `legacy-scan`, `.mwgrc` configuration and pack selection with `--choose`
- Code is Apache-2.0 and guide content is CC-BY 4.0; contribution and governance processes are documented

## Cons
- **This repo is not the install target:** `package.json` is private; this is the engine source, eval and publishing infrastructure. What users install is the separate `GoogleChrome/modern-web-guidance` repo/npm package
- **Running the source repo is heavy:** Node >= 22.18, pnpm, Playwright and eval harness dependencies (onnxruntime-node, sharp, etc.) require a developer setup
- **Telemetry is on by default:** Anonymous usage data (installations, agent name, guide/search queries) goes to Google; opt out via `.mwgrc` or `DISABLE_TELEMETRY=1`
- **Fast-moving, opinionated content:** Coverage keeps growing, experimental/volatile features are off by default; guides may be Chrome-first and new versions can change install paths (e.g., installs from the `claude-plugins-official` marketplace stranded at v0.0.194, issue #3533)
- **High open workload:** 402 open issues/PRs (325 issues + 77 PRs); heavy contribution traffic and triage delays can occur
- **Eval results are context-dependent:** Percentage gains are for specific agents/models and dates; the same improvement is not guaranteed on every project

## Repo health
- **Data as of 2026-12-23:** Stars: **13,077** · Forks: **712** · Open issues/PRs: **402** (325 issues + 77 PRs) · Last commit: **2026-12-22** · Latest version: **v1.0.5** (2026-12-14) · Last push: 2026-12-22 · Archived: no
- Assessment (2026-12-23): **active** — opened in January 2026; last commit/push on 2026-12-22 (the day before); v1.0.5 tag on 2026-12-14; many contributions and weekly eval updates.

## Best practices
- **New agent setup:** Run `npx modern-web-guidance@latest install`; if you only need modern web guidance, pick the `modern-web-guidance` pack with `--choose` (add `chrome-extensions` if you also build Chrome extensions). Remember Node 22+ is required.
- **Modernizing an existing codebase:** First run `npx modern-web-guidance@latest legacy-scan .` for a pattern scan; fix the findings one by one with the agent, preferring native APIs + lightweight fallbacks over a polyfill stack.
- **Privacy-sensitive team:** Put `"telemetry": false` in a `.mwgrc` at the project root and commit it; or use `--telemetry=false` on each command / the `DISABLE_TELEMETRY=1` env var.
- **Offline/stable setup:** Cache the guides at a fixed version and run with `npx --offline`; use the cloned repo so the team shares the same guide set. Use `npx modern-web-guidance@latest update` to update.
- **Contributing:** Follow `GOVERNANCE.md`, `CONTRIBUTING.md` and `guides/CONTRIBUTING.md`; test a new guide with eval scenarios/grading and verify results on the Eval Dashboard. Per the license, keep CC-BY 4.0 attribution when sharing `guides/` content.

## Alternatives
- **MDN / web.dev / Web Platform Baseline** — When you need an authoritative reference a human reads and decides on; no automatic injection into agent context and no token-efficient patterns.
- **Context7 or similar docs MCP servers** — When you need current API docs specific to library/framework versions; they don't provide platform-level modern patterns and accessibility guidance.
- **Baseline status CLI / browserslist / eslint-plugin-compat** — When you only want browser compatibility checks or lint integration; no narrative guidance or agent steering.
- **The agent's own web search** — When you need up-to-date/news-like information; it is not curated, verified, deterministic or offline.

## Verdict summary
- ✅ **Use:** When you have a coding agent building web UIs and want it to produce modern platform APIs instead of legacy patterns; when you have a Node 22+ environment and can configure telemetry.
- ❌ **Skip:** If you expect to install and use only this source repo (installing requires `GoogleChrome/modern-web-guidance`), if you're in an environment where default telemetry can't be turned off, or if you only need library/framework API docs.
