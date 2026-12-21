# chat-demo — Serverless static chat UI built to talk directly to the DeepSeek API

**Repo:** https://github.com/deepseek-ai/chat-demo · **Language:** TypeScript (React 18 + rspack) · **License:** MIT

## What does it do?
DeepSeek's official web chat client published for its own API. There is no application server: the browser connects directly to `${apiOrigin}/anthropic/v1`, the API key lives in `localStorage`, and conversations and attachments are stored in IndexedDB. `pnpm build` outputs a static `dist/` bundle; it is live on GitHub Pages, or you can download the v0.1.1 zip and double-click `index.html` to open it with zero installation. The UI is surprisingly thorough: branching conversations, streaming, deep thinking, web search/link reading, citations, file attachments, voice input and read-aloud, KaTeX/Mermaid, two languages, and light/dark themes.

## Use cases
- Getting a working reference before building your own chat UI from scratch
- Reading the actual DeepSeek API wire protocol (SSE events, thinking signatures, server tool blocks, citations) straight from code
- Publishing a backend-free demo or prototype with near-zero hosting cost
- Spinning up a quick "our own ChatGPT" for an internal team (accepting the risks)
- Adapting its Markdown/KaTeX/Mermaid/Prism rendering layer and IndexedDB chat store into your own project
- Inspecting how details like mobile voice recording + live audio spectrum are implemented

## Pros
- **Official and fresh:** launched on November 12, 2026, with v0.1.1 the next day. Protocol types (`src/services/api/types.ts`, 260 lines) are documented field by field; you can read directly from the types what search, link reading, citations, and `safety_check` extensions expect.
- **Dependency discipline:** React 18.3 + zustand + rspack; versions are pinned (`katex 0.16.22`, `mermaid 11.10.1`), with oxlint/oxfmt in devDeps. CI runs typechecking and linting, and GitHub Actions are pinned to commit SHAs — good supply-chain hygiene for a repo this young.
- **Product-grade details:** message branching (`branches.ts`), `latestReminder` (system info snapshot), encrypted `read_link` page signatures, ZIP history import/export (`fflate` + `idb`), i18n, and theming. Not things you find in a typical "hello world" demo.
- **Tiny output:** the v0.1.1 zip is just 1.9 MB; no backend, database, or containers. Runs for free on static hosting.
- **MIT and easy to repoint:** forking and pointing it to your own endpoint via `createConfig({ apiOrigin })` in `rspack.config.ts` is a one-line change.
- **Quiet official reference:** searches on HN return 0 results — not inflated by hype; the docs and code speak for themselves.

## Cons
- **No tests:** across 166 files, there is not a single `.test` or `.spec` file; CI only runs typecheck + lint + build. Zero regression safety on the riskiest parts like history ZIP compatibility, branching, and stream interruption.
- **One person, two commits:** "Initial commit" + "release v0.1.1"; history is squashed, 1 contributor (`brickmaker`), 0 open issues, discussions disabled. Clearly not planned as a long-lived dependency.
- **Client-side key:** the API key is stored in plaintext in `localStorage`. On a publicly accessible deployment, that means key theft; for team use, putting a proxy in front to hold the key is mandatory. Opening via `file://` hits browser storage and CORS restrictions (the README explicitly acknowledges this).
- **Provider-locked:** the API origin is fixed at build time; there is no base URL field in Settings, only an API key input. Model names are also hardcoded (`deepseek-flash`, `deepseek-v4-pro`). Switching to another provider or gateway requires a rebuild.
- **Server-dependent capabilities:** search, link reading, title generation, and `safety_check` require a service supporting the `deepseek_web_search` / `deepseek_read_url` extensions; on another Anthropic-compatible API, these buttons may silently do nothing.
- **Adaptation cost:** 166 files, lots of CSS modules and `.css.d.ts` twins. Reskinning the UI to match your design isn't "editing three files"—porting the logic and rewriting the visual layer is more realistic.
- **No claim to maturity:** it's literally named "demo" and versioned v0.1.x. No SLA, security audit, accessibility statement, or performance budget; the only protection against data loss is manual export.

## Repo health
- **Live (2026-12-03):** Stars: **5,624** · Forks: **1,365** · Open issues/PRs: **1** · Last push: 2026-11-24 · Latest release: **v0.1.4** (2026-11-24)
- Last commit: **November 13, 2026** (v0.1.1) · Stars: **89** · Open issues: **0** · Latest release: **v0.1.1**
- Opened on November 12, 2026; gained 89 stars / 34 forks in one day. 2 commits, 1 contributor. Assessment: **new and lively, but single-author and unversioned** — valuable as a reference, not mature enough as a daily dependency.
- Verification boundary: numbers reflect the November 13, 2026 snapshot; the live site and CI definition were checked, the full codebase was not executed, and there are no independent reviews or HN threads.

## Best practices
- **Scenario:** Building your own chat client → read only `src/services/api/` first (`sse.ts`, `parseEvent.ts`, `types.ts`). The protocol itself lives in those three files; you can port it to your own client without touching the UI.
- **Scenario:** Verifying DeepSeek API behavior → run `pnpm dev`, enter your key, and compare the SSE events in the browser's Network panel side by side with `types.ts`. Fastest way to spot undocumented field differences.
- **Scenario:** Publishing a static demo → point `apiOrigin` to your own endpoint, run `pnpm build`, and drop `dist/` onto a static host. If distributing via `file://`, warn users up front about storage and CORS limits so they don't come back saying "it doesn't work."
- **Scenario:** Adapting the UI to your product → keep branching (`branches.ts`), `latestReminder`, and the history ZIP format (`src/services/chat/history/README.md`) intact; these are the easiest pieces to break. Rewriting the `*.module.css` layer from scratch is cheaper than trying to restyle it.
- **Scenario:** Internal team use → never give the key to the browser; write a thin proxy that holds your key and point `apiOrigin` there. Otherwise the key sits on every user's disk.
- **Scenario:** Depending on a fork → pin to a commit SHA and track `main` via your own diffs; in a 2-commit history, there's no such thing as a "small change."

## Alternatives
- **Open WebUI** — multi-user, server-side, with RAG and tool plugins, if you're willing to host your own infrastructure.
- **LibreChat** — team usage, multi-model and agent features, for enterprise needs.
- **LobeChat / Chatbox** — multi-provider desktop/mobile clients, if you want provider independence.
- **NextChat** — lightweight, single-page, multi-provider, for quick setup and broad model support.
- **Vercel AI Chatbot / AI SDK** — Next.js-based, if you want to build your own front-end on a modern stack.
- **anthropics/claude-quickstarts** — official API integration examples, if you're looking for protocol samples rather than a chat UI.

## Verdict summary
- ✅ **Use it if:** You want a reference before building a DeepSeek API chat UI, want to study the wire protocol and product details, or need a quick static demo for an internal team. Since it's MIT, you're free to fork and adapt it—just plan to move the API key behind a proxy from day one.
- ❌ **Skip it if:** You need a customer-facing or production product (key sits on the client, no tests, single-maintainer), a provider-agnostic client, multi-user enterprise auth/permissions, or an SLA, security audit, or accessibility statement.
- ↻ **2026-12-03 check:** scale changed: 89 → **5,624** stars, v0.1.1 → **v0.1.4** (November 24), 1 open issue/PR. The "unversioned" remark no longer applies; the "single-author, not production-ready" assessment still stands. A spike in stars is not proof of code maturity.
