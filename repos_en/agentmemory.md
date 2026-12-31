# agentmemory — local memory server providing persistent cross-session memory for AI coding agents

**Repo:** https://github.com/rohitg00/agentmemory · **Language:** TypeScript · **License:** Apache-2.0

## What does it do?
Coding agents (Claude Code, Cursor, Codex, Gemini CLI, OpenCode, Copilot CLI, etc.) forget everything every session. Running as a background local server, agentmemory automatically captures what the agent does via hooks, compresses it into searchable memory, and injects relevant context in the next session. All agents share the same memory over MCP/REST; data stays local (SQLite + iii engine) with no external database needed. Install: `npx -y @agentmemory/agentmemory@latest` (Node.js 20+).

## Use cases
- Preserving project context across sessions in agents like Claude Code, Cursor, Codex, and OpenCode ("why we chose jose for JWT", "token validation is covered by tests")
- Sharing the same project knowledge across multiple agents (single server, 20+ adapters)
- Importing old Claude Code JSONL transcripts for retrospective search and session replay
- Auditing agent memory within a team: seeing what is remembered in the viewer (port 3113), deleting entries, and audit trails
- Adding a memory layer to your own app: programmatic access via REST API (3111) and iii SDK (Python/Rust/Node)

## Pros
- Zero manual work: no `add()` calls like in mem0; 12 lifecycle hooks capture automatically
- Local-first and free: no external DB; BM25 in keyless mode, on-device embeddings with `EMBEDDING_PROVIDER=local` → ~$0/year
- Hybrid search: BM25 + vector + graph RRF fusion; 95.2% R@5 on LongMemEval-S (self-measured, harness reproducible in the repo)
- Transparency tools: real-time viewer, session replay, audit log, Obsidian export, secret scrubbing prior to storage
- Memory lifecycle: 4-tier consolidation (working→episodic→semantic→procedural), decay curve, and supersession
- Very active development: 3,300+ tests, nearly daily commits, monthly releases, CI

## Cons
- High issue load: 572 open issues; a Reddit user shared opening 9 issues and giving up (a single data point, but a maintenance signal)
- Fast-moving + breaking changes: v0.9.30 made the REST API require auth by default; hand-written curl/requests break
- Not a simple library: daemon + 4 ports + pinned iii engine v0.22.1 (will not connect to another engine version); native Windows requires WSL2/Docker/manual setup
- Benchmark debate: 95.2% is self-measured; competitor numbers come from different datasets. In an independent benchmark, a plain Markdown wiki tied for the highest score among 12 memory systems—a "memory tool" is not automatically a net win
- Risk of wrong/stale memory: an erroneous memory returns in every session until deleted; for this reason, automatic context injection is off by default
- 54 MCP tools + automatic capture = broad permission surface; auditing what gets captured is essential in sensitive repos

## Repo health
- **Data as of 2026-12-22:** Stars: **31,050** · Forks: **2,782** · Open issues/PRs: **303** · Last commit: **2026-12-21** · Latest release: **v0.9.39** (2026-12-20) · Last push: 2026-12-21 · Archived: no
- Assessment (2026-12-22): **active** — last commit 2026-12-21, v0.9.39 came out on 2026-12-20; daily development continues but the load of 303 open issues/PRs is high.

## Best practices
- **Pilot setup (single non-sensitive repo):** Start the server → verify recall with the `demo` command → monitor captured items in the viewer (3113) for a week → delete inaccurate memories. Enable automatic injection (`AGENTMEMORY_INJECT_CONTEXT`) only once memory proves reliable.
- **Free semantic search:** In keyless mode, search falls back to BM25; put `EMBEDDING_PROVIDER=local` in `~/.agentmemory/.env` and restart. On the first request, the all-MiniLM-L6-v2 model downloads, and afterward it is offline and free.
- **Claude Code setup:** Run the server in a separate terminal, then `/plugin marketplace add rohitg00/agentmemory` + `/plugin install agentmemory`. The plugin path automatically installs 12 hooks + 17 skills + MCP; in the MCP-standalone path, hook paths break across versions and are fixed with `agentmemory connect claude-code --with-hooks`.
- **Training the agent to use memory:** Install the 17 native skills into the agent's directory via `npx skills add rohitg00/agentmemory -y` so the agent knows when to call remember/recall.
- **Security and data location:** v0.9.30+ manual REST calls require `-H "Authorization: Bearer $(cat ~/.agentmemory/secret)"`. Keep data outside the repo with `--data-dir` or `AGENTMEMORY_DATA_DIR`; pass the same directory on every restart.

Test how decisions change across sessions. Save the old test command in one session and replace it in another. Start a fresh session and check which command it recommends and which record it cites.

## Alternatives

- **[claude-mem](https://star-signal.winternai.workers.dev/en/repos/claude-mem/)** — memory system that records agent sessions, compresses them with AI, and injects relevant context into subsequent sessions.
- **[avenoxbeyin](https://star-signal.winternai.workers.dev/en/repos/avenoxbeyin/)** — A "second brain" that turns an Obsidian vault into cited persistent memory for Claude Code / Codex.
- **[cera](https://star-signal.winternai.workers.dev/en/repos/cera/)** — local-first shared memory for MCP agents with a compact project map, searchable archive and task handoffs.
- **[atel](https://star-signal.winternai.workers.dev/en/repos/atel/)** — Project-local SQLite logs for coding agents.

## Verdict summary
- ✅ **Use:** If you use multiple coding agents and cross-session context loss slows down your daily workflow; if you want local-first, auditable, zero-cost memory; and if you care about inspecting what is remembered via viewer/audit.
- ❌ **Skip:** If you do not want extra daemon/port infrastructure; if CLAUDE.md is enough for a single agent + single repo; if you look for maturity signals like API stability and low issue counts; or if running natively on Windows without WSL2/Docker is a requirement.
