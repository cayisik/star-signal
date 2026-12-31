# claude-mem — memory system that records agent sessions, compresses them with AI, and injects relevant context into subsequent sessions

**Repo:** https://github.com/thedotmack/claude-mem · **Language:** TypeScript · **License:** Apache-2.0

## What does it do?
Aims to solve cross-session context loss for agents. It captures what an agent does while working, compresses and stores it with an AI, and injects the relevant parts into context when a new session starts. Instead of starting from scratch every time, you get an agent that remembers previous decisions, file changes, and preferences. Licensed under Apache-2.0 and backed by the Vercel OSS program and sponsors.

**Setup.** See [package.json](https://github.com/thedotmack/claude-mem/blob/ebc64221d3ad6179044cc97aecfdda150b4bd7c3/package.json) for the declared environment. Version constraint — `node ^20.19.0 || >=22.12.0` and `bun >=1.2.16`. The dependency list includes `@better-auth/api-key`, `better-auth` and `sharp`. Package scripts include `dev`, `build`, `build-and-sync` and `build:binaries`. Inspect what these names invoke before testing a local change.

**Repository layout.** Of 5775 files in the [inspected Git tree](https://github.com/thedotmack/claude-mem/tree/ebc64221d3ad6179044cc97aecfdda150b4bd7c3), 16 sit at the root. Leading directories by file count include `tests/` (2681), `src/` (1612) and `plugin/` (398). The most frequent extensions under `tests/` account for 2419 `.ts`, 72 `.json` and 57 `.mjs` files. 2582 source files match test naming patterns, including [tests/preload.ts](https://github.com/thedotmack/claude-mem/blob/ebc64221d3ad6179044cc97aecfdda150b4bd7c3/tests/preload.ts) and [tests/fake-stdin.ts](https://github.com/thedotmack/claude-mem/blob/ebc64221d3ad6179044cc97aecfdda150b4bd7c3/tests/fake-stdin.ts). This counts files, not test cases or coverage. There are 16 GitHub Actions definitions. See [.github/workflows/ci.yml](https://github.com/thedotmack/claude-mem/blob/ebc64221d3ad6179044cc97aecfdda150b4bd7c3/.github/workflows/ci.yml) and [.github/workflows/claude.yml](https://github.com/thedotmack/claude-mem/blob/ebc64221d3ad6179044cc97aecfdda150b4bd7c3/.github/workflows/claude.yml) for triggers and runner environments.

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
- **Data as of 2026-12-22:** Stars: **123,768** · Forks: **10,909** · Open issues/PRs: **108** · Last commit: **2026-12-22** · Latest release: **v17.18.1** (2026-12-21) · Last push: 2026-12-22 · Archived: no
- Assessment (2026-12-22): **active** — last commit 2026-12-22, latest release v17.18.1 came out on 2026-12-21; daily release and commit pace continues.

**Development history.** The [30 commits examined on the default branch](https://github.com/thedotmack/claude-mem/commits/ebc64221d3ad6179044cc97aecfdda150b4bd7c3/) fall on a single date, 2026-12-30. Of these, 0 have multiple parents. Initial upload fixes are a weak predictor of future response times.

## Best practices
- **Scenario:** Initial trial → **How to use:** Start on a personal/test project, inspect the files and directory it records, and verify whether it captures sensitive data before moving to a team project.
- **Scenario:** Privacy → **How to use:** Exclude `.env`, credentials, and directories containing customer data; define retention and deletion policies.
- **Scenario:** Reliability → **How to use:** Visually inspect injected context at the start of a session; fix or clear memory whenever you spot an inaccurate summary.
- **Scenario:** Cost → **How to use:** Limit compression frequency and retained history depth; enable only for relevant projects.
- **Scenario:** Exit plan → **How to use:** Configure the memory layer so it can be disabled with a single command; back up data and pin the version.

**Worked example.** Make a temporary decision, revoke it in another session and ask for the current rationale in a third. Inspect dates and source links when conflicting summaries resurface.

Related source — [bunfig.toml](https://github.com/thedotmack/claude-mem/blob/ebc64221d3ad6179044cc97aecfdda150b4bd7c3/bunfig.toml).

## Alternatives

- **[agentmemory](https://star-signal.winternai.workers.dev/en/repos/agentmemory/)** — local memory server providing persistent cross-session memory for AI coding agents.
- **[avenoxbeyin](https://star-signal.winternai.workers.dev/en/repos/avenoxbeyin/)** — A "second brain" that turns an Obsidian vault into cited persistent memory for Claude Code / Codex.
- **[cera](https://star-signal.winternai.workers.dev/en/repos/cera/)** — local-first shared memory for MCP agents with a compact project map, searchable archive and task handoffs.
- **[atel](https://star-signal.winternai.workers.dev/en/repos/atel/)** — Project-local SQLite logs for coding agents.

## Verdict summary
- ✅ **Use:** If you want cross-session continuity on long-running projects, can define your own privacy boundaries, and accept the extra token cost.
- ❌ **Skip:** If you work with sensitive data and cannot audit the data flow; if you expect auto-summaries to replace a decision log; if you cannot quickly isolate the agent when the memory layer breaks.
