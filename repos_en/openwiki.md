# openwiki — CLI that generates a source-grounded, self-updating Markdown wiki for agents from your codebase

**Repo:** https://github.com/langchain-ai/openwiki · **Language:** TypeScript · **License:** MIT

## What does it do?
OpenWiki turns a code repository (or your personal knowledge sources) into a linked Markdown wiki readable by coding agents and keeps it up to date as code changes. There are two usage paths: (1) it integrates with your existing coding agent (Claude Code, Codex, OpenCode, Cursor, Copilot, Kiro, Antigravity, Pi, etc.) and has the agent write the wiki using its own session model and repo tools; (2) it runs its own Deep Agents–based documentation agent via `openwiki --init` / `--update`. It links claims on each page ("Grounded Claims") to source file/line evidence; when the evidence changes, `--update` refreshes only affected pages. The output stays in your repo under `openwiki/` as plain Markdown + `.claims/` sidecar files, conforms to the OKF v0.3 format, generates Mermaid diagrams, and provides a navigable graph via `openwiki visualize`.

## Use cases
- Onboarding a coding agent to an unfamiliar large repository: the agent first finds relevant pages via `openwiki_search` / `openwiki_read` instead of stuffing the entire source into context
- Unifying multi-repo services (workspace via `openwiki link`) into a single search space (control plane + data plane + infrastructure)
- Running a scheduled CI job (`openwiki-update.yml`) to open docs PRs as code changes and prevent wiki staleness
- Personal knowledge base: synthesizing Notion, Gmail, Slack, X, HN, web search, and custom MCP sources under `~/.openwiki/wiki` with `openwiki personal --init`
- Presenting repository documentation to humans with Mermaid diagrams and a navigable graph (`openwiki visualize`, deployable to GitHub Pages via static `--export`)
- Attaching LangSmith traces to document "what it does at runtime" rather than just "what the code does"

## Pros
- Zero extra model accounts for agent-integrated setup: uses the host agent's session with a single `openwiki integrations install <host>` command
- Evidence-grounded maintenance: claims map to versioned evidence like `repo://src/server.ts#L40-L82`; clean updates skip without making model calls (no churn)
- Portable, ownable output: plain Markdown, versioned in git, OKF v0.3, read boundaries via `.openwikiignore`, scoping brief via `INSTRUCTIONS.md`
- Resilient execution: per-page durable queue, resume after interruption (`.run.json`), `OPENWIKI_PAGE_CONCURRENCY` 1–8 parallel page workers, rate-limit-aware concurrency backoff, Mermaid validation/repair
- 15 model providers (OpenAI, Anthropic, Gemini, Bedrock, Copilot, OpenRouter, Ollama/LM Studio OpenAI-compatible endpoints, etc.)
- Backed by the LangChain team, MIT license, fast release cadence (2026-12-16 v0.10.0 → 2026-12-20 v0.11.0), 9 built-in connectors

## Cons
- Community criticism: comments on Hacker News call it a "thin TypeScript wrapper around prompts" and "over-engineered; a good skill/prompt yields similar results"; there is no independent benchmark showing measurable quality improvement over agent-written docs (this question was also debated on r/LangChain)
- Setup and operational overhead: requires Node.js ≥22.22.0; on Windows, installing with `bun` requires Visual Studio Build Tools to compile `better-sqlite3`
- Initial `--init` and large `--update` runs can incur significant token costs (default OpenAI `gpt-5.6-terra`); agent integrations generate pages sequentially, while only the native CLI parallelizes
- Rapidly changing: major-minor jump in 4 days (v0.10.0 → v0.11.0), 264 open issues/PRs; config flags and MCP tool schemas can change across versions (e.g., fresh integration bugs like `openwiki_begin` timeout in Pi #1031)
- Limitations: Grounded Claims only apply to repository code; information from connectors/LangSmith is not grounded. `.openwikiignore` does not guarantee "a topic is never mentioned." The visualizer loads libraries from a CDN and does not work offline
- Personal mode only writes locally to `~/.openwiki/wiki`; team sharing and agent integrations do not yet support the personal brain

## Repo health
- **Data as of 2026-12-22:** Stars: **18,435** · Forks: **1,358** · Open issues/PRs: **265** · Last commit: **2026-12-20** · Latest release: **v0.11.0** (2026-12-20) · Last push: 2026-12-21 · Archived: no
- Assessment (2026-12-22): **active** — Last commit 2026-12-20, v0.11.0 released the same day and last push 2026-12-21; opened on 22 June 2026, the repo reached 18,435 stars and weekly release pace continues.

## Best practices
- **First trial (agent integration):** `npm i -g openwiki` → `openwiki integrations install claude` (or codex/opencode) → restart the agent → "Initialize this repository's OpenWiki from the current source and tests." This path requires no extra API keys and produces a clean wiki under `openwiki/` per repo. If you don't want a global install, use `pi install --local npm:openwiki` for Pi.
- **Narrow the scope:** Put priority topics in `openwiki/INSTRUCTIONS.md` (e.g., "service boundaries, error handling, auth flow; skip UI details"); exclude secrets/generated directories with `.openwikiignore` (`secrets/`, `*.log`). This cuts pages and token spend on the initial run.
- **Cost-controlled updates:** Don't run `openwiki --update` daily or per commit; set up a weekly scheduled CI job (`examples/openwiki-update.yml`). Clean runs make zero model calls. Start with `OPENWIKI_PAGE_CONCURRENCY=2`, or try 4 if provider limits allow.
- **PR automation:** If using the auto-merge example, create a separate `OPENWIKI_PR_TOKEN` (Contents + PR: read/write); PRs opened with `GITHUB_TOKEN` won't trigger required checks. Restrict `add-paths` to `openwiki/` and `AGENTS.md` only; never enable auto-merge on workflow files.
- **Multi-repo and personal use:** Create a workspace from a shared parent directory like `~/dev` with `openwiki link`, and have the agent search via `openwiki_search`. For a personal wiki, run `openwiki auth <source>` + `openwiki ingest all` after `openwiki personal --init`; move state to a backup-friendly directory via `OPENWIKI_CONFIG_DIR`.

## Alternatives
- **DeepWiki (Cognition)** — if a zero-setup web-based repo wiki is enough and you don't need evidence-grounded output written to your own repo
- **repomix / gitingest** — if the goal is packing/compressing a one-off context bundle into an agent prompt rather than building a wiki
- **Plain `AGENTS.md` / `CLAUDE.md` + an agent skill** — if you want zero dependencies, token cost, or maintenance overhead; the approach advocated by the HN "thin wrapper" critique
- **Aider repo map / Sourcegraph** — if you only need symbol/graph-based code access or enterprise code search
- **Mintlify / Docusaurus + hand-written docs** — if the output is human-facing documentation and automatic agent updates aren't desired

## Verdict summary
- ✅ **Use:** Your coding agents (Claude Code, Codex, OpenCode, etc.) frequently lose context in a large or multi-repo codebase; you want to use the agent's own model session without extra cost or account management; you value keeping the wiki as plain Markdown in git, grounded in evidence, and updated in CI.
- ❌ **Skip:** `AGENTS.md` is enough for a single small repo; you want to avoid token costs or Node 22 + native dependency setup; you need cross-version API/schema stability and a low issue load; you don't want to set up this infrastructure without an independent benchmark proving quality gains; team sharing of personal mode is a hard requirement.
