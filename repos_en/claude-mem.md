# claude-mem — memory system that records agent sessions, compresses them with AI, and injects relevant context into subsequent sessions

**Repo:** https://github.com/thedotmack/claude-mem · **Language:** TypeScript · **License:** Apache-2.0

## What does it do?
Aims to solve cross-session context loss for agents. It captures what an agent does while working, compresses and stores it with an AI, and injects the relevant parts into context when a new session starts. Instead of starting from scratch every time, you get an agent that remembers previous decisions, file changes, and preferences. Licensed under Apache-2.0 and backed by the Vercel OSS program and sponsors.

## Use cases
- Remembering prior session decisions in long-running projects.
- Sharing common context across multi-agent/multi-tool setups.
- Quickly answering "how did we solve this last week?" in recurring workflows.
- Helping someone new to a codebase learn project history through the agent.
- Extracting a decision log from session transcripts.
- Using past records so the agent learns from its own mistakes.

## Pros
- **Addresses a real pain point:** cross-session context loss is the most common complaint when using agents.
- **Automated:** requires no manual note-taking discipline; recording and injection happen in the background.
- **AI compression:** carries summaries rather than raw logs, using the context window more efficiently.
- **Active development:** 100 releases, latest v15.8.1 (November 1, 2026); fast bug-fix cadence.
- **Apache-2.0:** includes patent grant, suitable for commercial use.
- **Ecosystem backing:** Vercel OSS program and sponsors; multilingual documentation.

## Cons
- **Privacy and data locality are critical:** agent sessions can contain file paths, code snippets, and leaked keys/passwords. Should not be used in production until what is recorded, where it is stored, and who can access it are clear.
- **AI compression = information loss:** important details or edge cases can be dropped during summarization; a bad summary injects wrong context into future sessions.
- **Injection risk:** text recalled from memory can carry prompt injection; malicious content comes back as "context" in subsequent sessions.
- **Very high issue count:** 177 open issues; maturity and speed don't seem balanced yet.
- **v15 version number:** rapid major iterations; risk of API/behavior changes and breaking updates.
- **Heavy repo:** ~728 MB, 2,852 files — high setup and review overhead.
- **Token cost:** context injection and summarization calls in every session incur additional cost.
- **Lock-in/failure risk:** if the memory layer corrupts, agent behavior can become unpredictable; you need a clear way to disable it.

## Repo health
- **Live (2026-12-03):** Stars: **121,465** · Forks: **10,585** · Open issues/PRs: **109** · Last push: 2026-12-02 · Latest release: **v17.2.0** (2026-12-02)
- Last commit: **November 2, 2026** (`13e605a`) · Stars: **109,633** · Forks: 9,582 · Open issues: **177** · Latest release: **v15.8.1 (November 1, 2026)**, 100 total
- Created: August 31, 2025 · 2,852 files · ~728 MB · TypeScript
- Assessment: **very active** — fast release cadence; maturity and privacy story are still settling

## Best practices
- **Scenario:** Initial trial → **How to use:** Start on a personal/test project, inspect the files and directory it records, and verify whether it captures sensitive data before moving to a team project.
- **Scenario:** Privacy → **How to use:** Exclude `.env`, credentials, and directories containing customer data; define retention and deletion policies.
- **Scenario:** Reliability → **How to use:** Visually inspect injected context at the start of a session; fix or clear memory whenever you spot an inaccurate summary.
- **Scenario:** Cost → **How to use:** Limit compression frequency and retained history depth; enable only for relevant projects.
- **Scenario:** Exit plan → **How to use:** Configure the memory layer so it can be disabled with a single command; back up data and pin the version.

## Alternatives
- **CLAUDE.md / AGENTS.md** — manually maintained context at the project root; zero dependencies, full control, not automatic.
- **MCP memory servers** — memory over a standard protocol; vendor-agnostic.
- **mem0 / Letta (MemGPT)** — memory-layer libraries; more controlled integration.
- **Your own note files + grep** — simplest solution; agent context managed manually.

## Verdict summary
- ✅ **Use:** If you want cross-session continuity on long-running projects, can define your own privacy boundaries, and accept the extra token cost.
- ❌ **Skip:** If you work with sensitive data and cannot audit the data flow; if you expect auto-summaries to replace a decision log; if you cannot quickly isolate the agent when the memory layer breaks.
