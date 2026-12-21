# avenoxbeyin — A "second brain" that turns an Obsidian vault into cited persistent memory for Claude Code / Codex

**Repo:** https://github.com/avenoxai/avenoxbeyin · **Language:** Python (~97%, 53 modules / ~33k lines) + Shell/PowerShell installer · **License:** MIT

## What does it do?
Your notes remain Markdown files inside your Obsidian vault; in every session, the agent (Claude Code, Codex, Antigravity, Kiro, OpenCode, OMP, Pi, Hermes) pulls relevant sources into context and writes work outcomes back as records linked to their sources. There is no daemon, account, API key, or cloud: only the Python 3.11+ standard library, a local SQLite index, and `beyin.py` installed inside the vault. The goal is not to memorize chat transcripts, but to carry forward "which decision was made and why" with file + date + source links.

## Use cases
- Bringing a personal knowledge base kept in Obsidian into Claude Code / Codex sessions (decisions, people notes, active topics).
- Consulting/agency work: a separate vault per client, the same engine, project-scoped rules.
- Team decision archive: notes in Markdown under git, index on the machine; `recap --days 7` to answer "what did we do last week".
- Consistent behavior across mixed Windows + macOS teams (PowerShell installer + CI across three OSes).
- Capture flow: sending a browser tab/article/video link into the vault via `Control+Option+B` for the agent to process.
- Low-risk, no-code trial of "agent memory": previewing what will be written first with `--plan`.

## Pros
- **Genuinely one-command, fast installation:** in an empty directory, `install_v3.py` wrote 76 files in 0.6 seconds and `doctor` returned clean JSON. It does not overwrite an existing `CLAUDE.md`; it appends a managed `<!-- beyin-v3:start -->` block at the end without touching user notes. I verified this in a separate test vault.
- **Zero external dependencies:** all source modules use stdlib (`sqlite3`, `http`, `urllib`, `hashlib`…). No `pip install`, Node, Mem0, or vector database; supports offline install/rollback via ZIP package + SHA-256.
- **Works end-to-end:** `note-create` → `sync` → `context "hangi veritabanı seçildi"` returned the note with a `citations` field; an unrelated query returned `records: []` + `abstained: true`. Per-query hook latency on this machine was ~70 ms (3 measurements).
- **Exceptional test discipline:** 180 test files, ~59.5k lines (1.8x the source code). I ran the full suite on this machine: **2,908 tests, 13 minutes, 45 skipped, 0 failures**. CI runs a three-OS × Python 3.11/3.13 matrix. I ran the semantic gate (`scripts/evaluate_v3.py`): 10/10 development, 6/6 holdout, 0.4 seconds.
- **Honest benchmarking culture:** issue #480 openly tabulates that its optional advisor (Jev) scored only 3/22 top-1 across 22 questions and states "confidence scores are not calibrated". The README also explicitly states that search is keyword matching with no claim of semantic understanding.
- **Eight clients, one engine:** the same vault is read by Claude, Codex, Kiro, Pi, OMP, OpenCode, Antigravity, and Hermes plugins; no separate memory copies per client.

## Cons
- **Search is not semantic:** it relies on keyword matching. On a completely unrelated query like `"kuantum hata düzeltme"` ("quantum error correction"), a single-word overlap (`"düzeltme"`) pulled the template file `Kurallar.md` into context. Recall drops on multilingual or synonym-heavy queries; not suitable if you need embeddings.
- **Turkish-first, no English:** the README, 40+ docs, issue/PR templates, and code comments are in Turkish. English-speaking teams face both a language and terminology barrier.
- **Single-maintainer dependency:** 1,096 of 1,506 commits (73%) are by `avenoxai`, including all of the last 100 commits. External contributions arrive via PRs (13 by `bakiabaci` and 6 by `Kutadelios` in the last 50 merges), but sustainability depends on one maintainer's time.
- **Rapid release cadence = frequent updates:** 19 stable releases in 5 weeks (v3.0.0 → v3.12.0), with `main` 2.5 weeks ahead of the latest stable release. Each update requires a new client session and sometimes re-approving hook trust prompts.
- **Hooks require absolute paths and OS permissions:** a Python subprocess runs on six events (SessionStart, UserPromptSubmit, Stop, PostToolUse, PreCompact, SessionEnd) with a 5s timeout; the hook command embeds an absolute interpreter path, so moving the interpreter or vault causes hooks to invoke the stale path (vault relocation issue #618 is open). The capture feature requests macOS Accessibility (+ Automation) permissions.
- **Secrets are not masked by default:** `secret_filter` ships disabled; when enabled, an `sk-…` value became `[REDACTED]`, whereas when disabled it was written as plaintext in the note file. If the vault is synced via iCloud/git, this is a serious risk.
- **Large maintenance surface:** 53 modules, including the 8.2k-line `beyin_v3_yakala.py` alone; the full test suite takes 13 minutes and the CI macOS/Ubuntu timeout is 15 minutes — tight headroom that could break on a slower runner. Debugging requires reading Turkish documentation.

## Repo health
- **Live (2026-12-03):** Stars: **938** · Forks: **106** · Open issues/PRs: **88** · Last push: 2026-12-03 · Latest release: **v3.20.0** (2026-12-01)
- Last commit: **November 7, 2026** · Stars: **368** · Forks: 68 · Open issues: **30** (+31 open PRs) · Latest release: **v3.12.0 (October 20, 2026)**
- Created on June 29, 2026 → 1,506 commits in ~4.5 months (~11/day). Weekly commits: 88 → 158 → 115 → 295 → 268 → 258 → 161 → 123 (last 8 weeks).
- 164 closed issues, 394 closed/merged PRs. Tests: `evaluate_v3.py` 10/10 + 6/6; full `unittest` suite 2,908 tests / 13 min / 0 failures (this machine, Python 3.13). Median time to first response on closed issues is ~52 hours (13-sample check); some responses come from the community rather than the maintainer.
- `CONTRIBUTING.md` is detailed (risk-tier reviews, RED→GREEN test expectations, RFC thresholds). Conversely, `SECURITY.md` and `CODE_OF_CONDUCT.md` are missing.
- **Assessment: active and disciplined, but solo-led and fast-changing.** Code and test maturity far exceed the star count; governance documents and release stabilization are still missing for enterprise adoption.

## Best practices
- **Scenario:** You have an existing Obsidian vault and use Claude Code → **How to use:** Preview the 76 files to be written with `install_v3.py --vault <vault> --plan` first; after installation, run `git status` to verify only `CLAUDE.md`, `AGENTS.md`, and paths under `.agents/` and `.claude/` changed.
- **Scenario:** Decision notes are piling up, and the agent forgets older decisions → **How to use:** Write the note under `knowledge/v3/<topic>.md` with a "Decision + date + source" line, run `beyin.py sync`, and verify the source is actually returned with `beyin.py context "<query>"`; if not, adjust the heading to share keywords with the query (search is keyword-based).
- **Scenario:** `Last-Session.md` has bloated and every session is slowing down → **How to use:** Preview the plan with `beyin.py companion-compact --dry-run`, then run it; no text is deleted—it is moved verbatim under `Arşiv/`. Adjust limits via `preferences --last-session-chars/--threads-chars`.
- **Scenario:** Token costs are high → **How to use:** Set `beyin.py preferences --profile economical` (2,000 chars per session, 15 min interval) or `--profile manual`; hooks never call an LLM, so cost comes solely from context injected into the agent.
- **Scenario:** Vault is synced via iCloud/Dropbox/git → **How to use:** Enable `preferences --secret-filter on`, exclude `.beyin-*` and state directories from sync, and inspect `pending_events`/`hook-health` in `doctor` output after updates.
- **Scenario:** Hooks broke after an update → **How to use:** Check the version with `beyin.py update --check`, open a new session after updating; if `doctor` reports `"never_seen"`, approve the client's hook trust prompt (the installer cannot do this for you).

## Alternatives
- **Basic Memory** — exposes Obsidian notes to tools over MCP; if you prefer English docs and a smaller scope.
- **claude-mem** — plugin locked to Claude Code that summarizes session logs; for quick trials without multi-client setup overhead.
- **Mem0 / OpenMemory** — cloud or self-hosted vector-based memory; when semantic search and multilingual matching are critical and staying local is not mandatory.
- **Letta (MemGPT)** — if you want to embed memory management into your own agent; when you want a framework rather than ready-made client integrations.
- **Khoj** — self-hosted document Q&A; if you want an Obsidian-independent setup with a web UI.
- **None (`CLAUDE.md` + organized notes)** — if you only run a few sessions per week, hook permissions and release churn may outweigh the benefit.

## Verdict summary
- ✅ **Use:** If you use Obsidian, rely on Claude Code/Codex daily, require notes to remain local Markdown files, work in Turkish, and value "remembering with citations" over semantic search quality.
- ❌ **Skip:** If semantic/multilingual search is mandatory, you want a one-command set-and-forget tool, you cannot manage macOS permissions/hook approvals, your organization requires `SECURITY.md`/`CODE_OF_CONDUCT.md`, or you do not want frequent release changes.
