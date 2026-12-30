# dsh-memento — Approval-gated, budgeted, and auditable local SQLite memory for DSH

**Repo:** https://github.com/PerryLink/dsh-memento · **Language:** JavaScript · **License:** Apache-2.0

## What does it do?
A memory layer that persists facts that need to be remembered across DeepSeek Harness sessions. It provides a typed service named `ctx.memory`, a local database using `node:sqlite` (`$DSH_HOME/dsh-memento/memory.db`, WAL, `0600` file permissions), a `memory` tool, and a snapshot frozen once per session and injected into the system prompt. Memory is partitioned by two tracks (user/agent) × two scopes (user-global/workspace) × agent key; every write path (`add`/`replace`/`remove`/`seed`) passes through an approval waterfall inside the service.

**Setup.** See [package.json](https://github.com/PerryLink/dsh-memento/blob/8d936894fd177e8d85893007e5f72ebc4ff9103f/package.json) for the declared environment. Version constraint — `node >=24.9.0 <25 || >=26.13.1` and `dsh >=0.3.0-rc.4 <0.5.0-0 || >=0.4.0-alpha.1 <0.5.0-0`. Package scripts include `check`, `test`, `lint` and `check:coverage`. Inspect what these names invoke before testing a local change.

## Use cases
- Carry persistent facts such as "we made this decision in this project" across sessions.
- Avoid repeating user preferences (language, tool choices, code style) in every new session.
- Maintain shared project notes in a multi-session/multi-agent setup sharing the same SQLite file.
- Import from Claude Code `CLAUDE.md`, Hermes `memory.md`, and mem0 formats (`ctx.memoryAdapters`).
- Expose read-only memory search to other clients over MCP (`memory_search`, `memory_stats`).
- Test protocols by running the `dsh-memory-protocol v1` conformance suite against your own provider.

## Pros
- Local and offline: SQLite, `0600`, no credentials; `lib/` uses only Node built-ins, with the DSH dependency isolated to `index.mjs`.
- Approval gate lives in the service rather than the tool layer: cannot be bypassed by a late tool injection; `replace`/`remove` carry the full text they modify inside the approval payload.
- Hard budgets: 2,000 characters for the user layer and 4,000 for the agent layer. When full, it throws a `BUDGET_EXCEEDED` error with usage and limit details instead of silently truncating.
- Frozen snapshot: injected once during the session's initial prompt assembly and never changes mid-session; keeps "what did the model see" unambiguous and preserves prefix caching.
- Auditing: every write can be reconstructed from `approval/asked` + `approval/decided` + the plugin's own audit table; `/memory audit` explicitly reports what is missing.
- 36 releases, 187 tests, protocol conformance suite, lint and coverage gates; Apache-2.0 is friendly to commercial use.

## Cons
- **No semantic search:** No FTS5 index; search is a case-insensitive `instr` substring scan. The `retrieval.vector: true` option relies on "fake hash embedding"—not a real vector model, and won't deliver expected results at scale.
- **Session events are not written yet:** Because `memory/*` event types are not registered on the host, the session-log side of the audit trail stays empty; `/memory audit` flags this, though the "full audit" claim depends on host support.
- **Writes stall without an approval responder:** Without a UI/ACP answerer, the `ask` policy fails closed and writes nothing.
- Multi-process usage: two processes sharing the same `$DSH_HOME` directory write to the same file; under SQLite locking, last-writer wins.
- The manifest declares `network:egress` while the README claims "zero network"—this discrepancy between declaration and behavior will raise questions in enterprise reviews.
- Single developer (163 commits) and supporting a wide range of versions from `0.1.2`–`0.2.2` simultaneously creates significant maintenance overhead. Because the snapshot is frozen, memories added mid-session are not reflected in the prompt during that session.

## Repo health
- **Data as of 2026-12-22:** Stars: **147** · Forks: **4** · Open issues/PRs: **3** · Last commit: **2026-12-21** · Latest release: **v0.6.6** (2026-12-21) · Last push: 2026-12-21 · Archived: no
- Assessment (2026-12-22): **active** — last commit 21 December 2026 (2026-12-21) and v0.6.6 published the same day; near-daily release pace continues, 3 open issues/PRs.

## Best practices
- **Scenario:** Initial setup → **How to use:** `dsh plugin --profile web add dsh-memento`; verify the entry with `dsh --profile web --dump-config | grep -A3 'id: memento'` and confirm `$DSH_HOME/dsh-memento/memory.db` has `0600` permissions.
- **Scenario:** Write policy → **How to use:** Start with `writePolicy: ask`; as confidence grows, use `writePolicies` to set `auto` only for `agent/workspace`.
- **Scenario:** Budget management → **How to use:** Use `replace` for long architectural notes instead of fragmenting them with `add`; if you hit `BUDGET_EXCEEDED`, check `/memory budgets` to see which layer is full.
- **Scenario:** Migration → **How to use:** `/memory import <path>` (approval-gated `seed`) and the `claude-code-memory-md` adapter for Claude Code; back up first with `/memory export`.
- **Scenario:** Auditing → **How to use:** Treat the "session-log side not written" line in `/memory audit` as expected behavior; rely on the `approval/asked` + `approval/decided` pair as the source of truth for enterprise audits.

**Worked example.** Decline a temporary memory and check recall in a fresh session. Compare with deletion of a previously approved record.

Related source — [PRIVACY.md](https://github.com/PerryLink/dsh-memento/blob/8d936894fd177e8d85893007e5f72ebc4ff9103f/PRIVACY.md).

## Alternatives
- **CLAUDE.md / AGENTS.md** — if human-edited plain text in a single repo is enough; zero dependencies and full transparency.
- **dsh-mnemon / @openviking/dsh-memory-plugin** — hosted mem0/Honcho or Volcengine side; if you want cloud memory (per the README's own comparison).
- **Official MCP memory servers** — if you need shared memory with clients outside DSH.
- **dsh-auto-memory** — if you want automatic, model-driven recall without manual authoring (larger and more ambitious).
- **Plain SQLite + your own script** — if you want full control over the memory schema and lifecycle.

## Verdict summary
- ✅ **Use:** You want local, auditable, bounded memory; you require human approval for writes; or you want to bring your `CLAUDE.md`/`AGENTS.md` workflow into DSH.
- ❌ **Skip:** You expect semantic or vector search; you want immediate in-session recall; you run a multi-process setup sharing the same `$DSH_HOME`; or you want zero maintenance overhead.
