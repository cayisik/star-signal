# dsh-memory (灵枢 / Lingshu) — DSH memory infrastructure that turns agent conversations into an auditable plain-markdown memory graph

**Repo:** https://github.com/FuRongJun-1999/dsh-memory · **Language:** Python · **License:** MIT

## What does it do?
Lingshu is a memory infrastructure that writes conversations from DSH sessions into a "cognitive graph" (`md_cg/`) made of plain markdown files. Deterministic rules govern what gets saved and whether a write is allowed through. The same stdio MCP server (`python -m md_cg.mcp_server`) can plug into DSH, Codex CLI, Claude Code, and other MCP hosts; DSH includes hooks for automatic recording and recall.

## Use cases
- Cross-session decisions, preferences, and dates
- Shared memory across a multi-agent team (single brain via `--serve`)
- Auditing who wrote what and with what evidence (`cg(op=audit)`, `cg(op=verify)`)
- Recent turns via `contextWindow` in long sessions
- Tiering sensitive knowledge: `contextual` directly, `knowledge`/`structural`/`self` behind strict gates
- Inspecting nodes in the `/lingshu` panel

## Pros
- **Markdown as the single source of truth:** memory lives as human-readable md under `md_cg/`; indexes (`_refindex.json`, `_sources.json`) are derived accelerators that can be rebuilt. There is no SQLite/vector DB on the main path; `dbPath` is only for legacy role structure and does not store memory.
- **Deterministic write gate:** `mdcg_remember(gated=true)` returns one of ACCEPT/MERGE/DROP/DEFER; success is reported only with `committed`.
- **Layered permissions:** defaults to read-only `guest`; writing requires `MDCG_TOKEN`, `MDCG_WRITE_GATE` (`off`/`warn`/`enforce`), and layer gates. `MDCG_REVIEW_DUAL_CHECK=1` enables dual review; `importance >= 0.7` is automatically marked `protected`.
- **Configurable auto-recording:** defaults to real user messages only (`userMessage: true`); assistant replies and tool outputs are off. Subagent sessions (when fields are present) are filtered out entirely, and `relay` messages are filtered at the message level; `desensitize`/`dedupe` are on.
- **Automatic recall:** on every system-prompt assembly, this session's timeline (`autoRecallLimit: 4`) is injected; the identity block is optional (3 entries/160 chars). Injection is wrapped with an "untrusted historical text" boundary and `{{` escaping.
- **Performance claim:** zero-dependency search engine written in Rust; in the author's `hive-memory-bench` run, writes took 0.013–0.020 s vs. 75.7–658.5 s for competitors. This is the project's own benchmark, with claims of two third-party verifications.

## Cons
- **Privacy overhead:** user messages are written by default as plain-text md under `~/.dsh/.dsh-memory/data/mdcg` with no encryption. Even though `desensitize` masks data, keys, client names, or internal paths may persist on disk. DSH session files are read for session IDs; without `zstandard`, this feature is disabled—the function returns `None` and records the reason in `reason`.
- **Limited auto-recall:** injection only pulls the current session's timeline; the `knowledge` layer from another session does not appear on its own. Contradicting the README's claim of "automatic recall in new sessions," this remains open in #749; unless the agent calls `mdcg_recall`, the knowledge is invisible.
- **Re-injection causes text repetition:** re-supplying the same memory block on every turn caused long verbatim repetitions from the second turn onward in a five-arm test (#739).
- **Recall gaps:** no filtering by tag (#721), no workspace isolation (#694), `time_window` can fall into the past due to inherited `created_at` (#768), and duplicate nodes occur under nested roots (#770). End-to-end sensitive-data testing (#773) is incomplete.
- **DSH version fragility:** the README badge lists 0.2.1-rc.2 as verified; on rc.3, `/lingshu` consistently returns 503 (#699). In 0.9.9, the `lingshu_` prefix was removed from tool names (BREAKING); automation using old names gets "unknown tool"; 0.9.12+ offers optional aliases.
- **Heavy and complex:** npm package is 8.3 MB / 1,830 files (27.4 MB unpacked); 30+ settings; includes a Rust engine, swarm, compiler, and hive layers. Requires Node 22.19+, Python, and a Rust toolchain for full benchmarks. Docs are Chinese-first; the README header still says v0.9.17 (latest release is 0.9.22), the discipline list has 18 items in one place and 19 in another; 2,160 commits belong to the author and 69 to the second contributor.

## Repo health
- **Live (2026-12-03):** Stars: **772** · Forks: **76** · Open issues/PRs: **3** · Last push: 2026-12-03 · Latest release: **v0.11.3** (2026-12-02)
- Last commit: **November 5, 2026** · Stars: **601** · Open issues: **11** (+1 PR) · Latest release: **v0.9.22** (November 3, 2026, 34 releases)
- Assessment: **active** — commit two days after the latest release; 62 forks and 35 contributors; most open issues are product decisions, and DSH rc compatibility is fragile.

## Best practices
- **Scenario:** Initial setup → **How to use:** Run `npx @furongjun1999/dsh-memory init` and answer the three prompts; run `python -m md_cg.mcp_server` and verify the `initialize` response. Default `guest` is read-only; writing requires a token.
- **Scenario:** Storage/backup → **How to use:** Point `MDCG_ROOT` to a separate directory outside the project; back up md files with git or regular backups. Do not back up indexes—if corrupted, they rebuild from the md files, which are the real data.
- **Scenario:** Write gate → **How to use:** Start with `MDCG_WRITE_GATE=warn` and monitor the `cg(op=info).write_gate` counter; switch to `enforce` once stable. Give the `designer` token only to the writing agent.
- **Scenario:** Write verification → **How to use:** Pass `aliases` and `content_kind` in `cg(op=write)` calls; never treat a write as successful without seeing `committed`. `importance >= 0.7` protects a node; deletion requires `override=True`.
- **Scenario:** Cross-session retrieval → **How to use:** Do not rely on auto-injection; search explicitly with `mdcg_recall`/`cg(op=read)`. Avoid re-injecting the same block on every turn (#739).
- **Scenario:** DSH upgrade → **How to use:** Restart, check `/lingshu` and tool names; migrate pre-0.9.9 `lingshu_*` calls and pin the version.

## Alternatives
- **DSH session history + AGENTS.md** — persistent rules/preferences only; no semantic search or layered gates.
- **dsh-memento / dsh-auto-memory** — lighter DSH memory plugins; less config, less auditing.
- **mem0 / Zep** — LLM-extracted, vector-based, typically cloud; easy setup, different privacy/cost profile.
- **Basic Memory / Obsidian + MCP** — plain markdown notes; no deterministic write gate or auditing.
- **Custom SQLite/vector solution** — full control and scale; you carry the maintenance and evaluation burden.

## Verdict summary
- ✅ **Use if:** Local, auditable, plain-text memory; multi-host agent setup; layered permissions and "write-with-evidence" discipline.
- ❌ **Skip if:** Zero-config, automatic cross-session recall, or encrypted sensitive memory; bleeding-edge DSH rc; or if an 8 MB package and Chinese docs are a problem.
