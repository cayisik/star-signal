# context-mode — Cross-agent context-saving plugin that processes tool output locally without flooding the context window

**Repo:** https://github.com/mksglu/context-mode · **Language:** JavaScript/TypeScript · **License:** Elastic License 2.0 (ELv2, source-available but not OSI "open source")

## What does it do?
Instead of dumping files read by a coding agent, command outputs, and fetched pages directly into the chat context (the text seen by the model), Context Mode runs the work locally in a sandbox (a controlled execution environment whose raw output stays out of context), stores the full output in an on-machine SQLite database (for local search), and returns only the small slice the agent asks for. Hooks (pre/post-tool callbacks) intercept large `Read`, `WebFetch`, or `curl` outputs and tell the agent the exact `ctx_*` call to make; an MCP server (Model Context Protocol, the agent–tool bridge) executes that call. During compaction (summarizing and shortening a long conversation), a 2 KB state block is preserved so the agent can pick up where it left off with `ctx_resume`. The plugin is free and local; the paid Context Mode Gateway of the same name is a separate, hosted service.

## Use cases
- Long debugging sessions: test outputs, logs, `git log`, and lint/CI results are processed before entering context and only the root cause is returned
- Large web/API data: 200 KB doc pages, 5,000-record JSON payloads, GitHub issue/PR lists, and browser snapshots are indexed and queried by keyword
- Picking up after compaction: when a multi-hour session gets summarized, full outputs aren't lost—they can be recalled via `ctx_resume` + `ctx_search`
- Uniform discipline across 11 agents: the same `ctx_execute`, `ctx_batch`, `ctx_index`, `ctx_search`, `ctx_resume`, `ctx_stats`, `ctx_doctor`, `ctx_upgrade`, and `ctx_purge` tools across Claude Code, Codex, Gemini CLI, Qwen Code, Pi, OMP, OpenCode, Copilot CLI, Kiro, VS Code, and ZCode
- Cost tracking: see how much output was kept out of context in a session via `ctx_stats`

## Pros
- **Measured, reproducible claims:** Across 36 benchmark rows over 10 KB (median of 5 runs each, macOS arm64, 2026-11-01), median 99.4% savings in bytes reaching context; sandbox 99.5%, hook routing 99.8%, externalization 98.3%, batching 93.1%, search 77.2%. `bench/run.mjs` runs offline, with every row's input and SHA-256 recorded. Token counts use a bytes/4 estimate—no real tokenizer is used.
- **Local and telemetry-free:** One `context.db` per project under `~/.context-mode`; the four network calls are listed in the README and checked in source by the `D-PRIVACY-NET-1` guard test. Works offline after installation.
- **Compaction continuity:** In a 442,893 B 40-output session + compaction scenario, the `ctx_resume` block was 2,019 B; a 666,796 B log returned in 3,380 B while keeping full text indexed. Full-text search queries Porter-stemmed + trigram (3-character substring) tables using BM25 + Reciprocal Rank Fusion.
- **Multi-agent setup and repair:** Each agent has its own install command; the universal path is `npm i -g context-mode` + `context-mode setup`. Setup backs up existing config and restores it on partial failure. `/ctx-doctor` prints PASS or a fix command for every check.
- **Adoption and pace:** 43,484 stars, 2,867 forks, 1.3M npm downloads (README, 2026-12-21); Hacker News front page 2026-02-28 (570+ points). Latest release v2.2.23 shipped today, with commits today.

## Cons
- **"Sandbox" is not isolation:** The README states this explicitly—`ctx_execute` runs code as your user with filesystem/network/environment access (only preload variables like `NODE_OPTIONS` are stripped). Turning off agent permission prompts does not replace a security boundary; a poorly written script will cheaply and silently return the wrong answer.
- **Can backfire on small tasks:** Outputs under 10 KB are excluded from the headline benchmark; independent reviews (December 2026) reported ~15K extra token overhead per turn in Pi, ~1,000 extra tokens/session on small tasks, and 2–3x API calls on git history/editing tasks. If the agent already narrows results with `grep`/short scripts, the gain is small.
- **ELv2 license:** Free to use at work, but you cannot offer the software to others as a hosted/managed service, remove license-key functionality, or strip notices. Not MIT/Apache; may conflict with corporate policies. The paid Gateway and free plugin share the same brand—easy to confuse during setup without intending to buy.
- **Single-maintainer heavy:** 4,189 commits by the primary author, next human contributor at 36 commits. Maintaining 11 agent adapters, hook formats, and rapid releases raises maintenance risk; bus factor is low.
- **Node ≥24.15.0 requirement:** Projects pinned to older Node versions can break hooks and leave only `ctx_doctor` (#1414). On Windows, past reports include hangs/orphan processes and uncancellable background jobs; current open issues still list unbounded output collection, proxy `%` errors, SSRF, and journal writer timeouts (#1611 and related, 2026-12-21).
- **Lexical search, not semantic:** FTS5 matches words, not meaning. Queries need to be written like `grep`; poor keyword choice yields noisy or incomplete results. Adding hooks+MCP+skills to every agent also adds another moving part to debug when an agent behaves oddly.

## Repo health
- Last commit: 2026-12-21 · Stars: 43,484 · Forks: 2,867 · Open issues: 34 · Latest release: v2.2.23 (2026-12-21)
- Assessment: **active** — launched in February 2026, with both a release and commits today, and CI testing all 11 agents against real binaries on Linux/macOS/Windows; however, a single main developer and very fast release cadence pose a risk.

## Best practices
- **Scenario:** Debugging large log/test outputs → **How to use:** Don't let the agent read the full output; have `ctx_execute` run a counting/filtering script (e.g., "count authentication failures, return top 3 hosts"), and verify the short reply with `ctx_search`. At the end of your first task, measure savings yourself with `/ctx-stats` (in OpenCode: "Call ctx_stats and show me the report"); keep in mind lines under 10 KB aren't counted in the headline metric.
- **Scenario:** Docs/API/large-file research → **How to use:** WebFetch and large `Read` calls are routed to the sandbox by hooks; if needed, index a page/file with `ctx_index` and write `ctx_search` queries like grep (exact phrases, field names). If results are noisy, narrow the query rather than dumping the whole output back into context.
- **Scenario:** Installation and health check → **How to use:** `npm i -g context-mode` (Node ≥24.15.0) + `context-mode setup --agents <agent>` (e.g., in OpenCode verify with doctor after `opencode plugin add context-mode`), restart the agent, and don't consider it done until `/ctx-doctor` reports PASS. Code updates vary by agent; re-approve hook trust every time after `ctx_upgrade` (Codex specifically prompts for this).
- **Scenario:** Long sessions and resuming after compaction → **How to use:** Call `ctx_resume` as the first step after compaction, then pull needed details with `ctx_search`. On multi-session work (like a Jest→Vitest migration), have the agent write and index the plan upfront; answer "where did we leave off yesterday" via search rather than summaries.
- **Scenario:** Privacy and cleanup → **How to use:** Keep `ctx_execute` permission prompts enabled on sensitive projects and avoid passing unnecessary credentials into the environment (the sandbox doesn't strip secrets). When finished, delete session/source/project indexes with `ctx_purge`; manage `~/.context-mode` deliberately, and only install the Gateway (paid, routes requests through its server) if you explicitly want it.

## Alternatives
- **claude-mem / agentmemory** — persistent cross-session memory; narrower compaction recovery than Context Mode and no sandbox savings.
- **Serena** — LSP-based semantic code navigation; Context Mode is a tool-output routing layer and does not resolve code semantics.
- **Context7** — up-to-date library docs; Context Mode is general session infrastructure and doesn't refresh docs.
- **Repomix** — packs a repo into a single prompt-ready bundle; does not manage live, changing outputs during a session.
- **Caveman / terse-output styles** — only shorten response formatting without sandboxing execution; enough if your team just wants terser prose, insufficient when context bloat comes from logs/APIs.
- **Raw grep/curl + disciplined subagents + AGENTS.md** — zero dependencies; in short, code-heavy sessions, Context Mode's fixed overhead can eat up the gains.

## Verdict summary
- ✅ **Use:** In macOS/Linux workflows where long, output-heavy sessions (tests, logs, browser, large JSON/API) bloat context and hit compaction; install it in one project and verify actual savings with `/ctx-stats` before rolling it out.
- ❌ **Skip:** For short, code-only sessions; on Windows if you have zero tolerance for hangs/cancellation bugs; if ELv2 conflicts with your licensing policy; if you mistake the sandbox for a real security boundary; or on projects pinned below Node 24.15.0 without upgrading.
