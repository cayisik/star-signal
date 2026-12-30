# dsh-agent-conductor — One-way task handoff from a DSH session to 11 external agent CLIs (not orchestration)

**Repo:** https://github.com/MJorgin/dsh-agent-conductor · **Language:** JavaScript · **License:** MIT

## What does it do?
Lets a DSH agent dispatch a single self-contained task in headless mode to one of 11 CLIs—Codex, Claude Code, TraeCode, OpenCode, Gemini, Cursor, Kimi, Qwen, Copilot, WorkBuddy, or Grok—and receive stdout directly back as the response. Two installation options exist: a zero-dependency skill triggered by `SKILL.md` matching (`dispatch.py`), or a host-only bundle that registers the `conductor_dispatch` tool on the profile. This is not multi-agent management: one task goes to one CLI at a time, with no queuing, parallel dispatch, or result merging, and "squad" orchestration remains unchecked on the roadmap.

**Setup.** See [package.json](https://github.com/MJorgin/dsh-agent-conductor/blob/436acfbd2a96371293b4466156e27d67a4ecf8da/package.json) for the declared environment. Version constraint — `node >=22.19.0` and `dsh ^0.2.3-alpha.1 || ^0.3.0-alpha.1 || ^0.4.0-rc.1`. Package scripts include `test`. Inspect what these names invoke before testing a local change.

**Repository layout.** Of 131 files in the [inspected Git tree](https://github.com/MJorgin/dsh-agent-conductor/tree/436acfbd2a96371293b4466156e27d67a4ecf8da), 28 sit at the root. Leading directories by file count include `tests/` (49), `docs/` (22) and `assets/` (17). The most frequent extensions under `tests/` account for 48 `.mjs` and 1 `.py` files. 49 source files match test naming patterns, including [tests/format.test.mjs](https://github.com/MJorgin/dsh-agent-conductor/blob/436acfbd2a96371293b4466156e27d67a4ecf8da/tests/format.test.mjs) and [tests/refresh.test.mjs](https://github.com/MJorgin/dsh-agent-conductor/blob/436acfbd2a96371293b4466156e27d67a4ecf8da/tests/refresh.test.mjs). This counts files, not test cases or coverage. There is one GitHub Actions definition. See [.github/workflows/ci.yml](https://github.com/MJorgin/dsh-agent-conductor/blob/436acfbd2a96371293b4466156e27d67a4ecf8da/.github/workflows/ci.yml) for triggers and runner environments.

## Use cases
- Having Codex, Claude Code, and Gemini review the same design independently for a second opinion.
- Sequentially handing legacy code investigation to one agent and risk analysis to another.
- Delegating translation and Chinese documentation to TraeCode, Qwen, or Kimi.
- Checking which CLIs work on the machine with `dispatch.py doctor`.

## Pros
- 11 CLIs in a single registry; `--dry-run` shows the target, working directory, and argv without executing anything.
- Enforces a hard 10-minute timeout, terminates the entire process tree on cancellation, and truncates output at 20,000 characters.
- No web client code (`tools` + `subprocess` only), keeping the risk of breaking the DSH UI low.
- Includes `tests/test_dispatch.py` and GitHub Actions CI; version 0.3.1 is published on npm.

## Cons
- **No orchestration:** no parallel fan-out, task board, or result merging.
- The Copilot path runs with `--allow-all-tools`; the target agent can write files without prompting for approval.
- Each CLI requires its own session and quota; only Codex has been field-tested, while Cursor and WorkBuddy are unverified.
- `SKILL.md` advises retrying with `danger-full-access` on sandbox denial—effectively widening the permission boundary.
- There is an open PR (#2) for Windows PATH/PATHEXT and UTF-8 issues; the repo has not been tested on Windows.

## Repo health
- **Data as of 2026-12-22:** Stars: **22** · Forks: **5** · Open issues/PRs: **3** · Last commit: **2026-12-16** · Latest release: **v0.8.0** (2026-12-15) · Last push: 2026-12-16 · Archived: no
- Assessment (2026-12-22): **active** — Last commit 16 December (2026-12-16), latest release v0.8.0 came out on 15 December; four minor steps forward since v0.4.1 on 17 November and regular pace continues.

**Development history.** The [30 commits examined on the default branch](https://github.com/MJorgin/dsh-agent-conductor/commits/436acfbd2a96371293b4466156e27d67a4ecf8da/) span 2 distinct dates from 2026-12-29 through 2026-12-30. Of these, 10 have multiple parents. This window stops at the latest 30 entries. It cannot establish release cadence for older versions.

- [2026-12-30 · a4bdd65](https://github.com/MJorgin/dsh-agent-conductor/commit/a4bdd659dc2bf220431340bf4a8ded8cfb4ca636) — 68 additions and 8 deletions across 7 files. The largest line changes were in `tests/collaboration-ui.test.mjs` and `tests/native-delivery.test.mjs`.

- [2026-12-30 · aabecd9](https://github.com/MJorgin/dsh-agent-conductor/commit/aabecd9eda16de32e0f9f6cf20ad8c2231e1035c) — 184 additions and 6 deletions across 4 files. The largest line changes were in `tests/collaboration-ui.test.mjs` and `client.js`.

- [2026-12-30 · 7e751ef](https://github.com/MJorgin/dsh-agent-conductor/commit/7e751efc8cd974b0030634d04bacf18082d0e8f8) — 317 additions and 35 deletions across 8 files. The largest line changes were in `conductor-collaboration.js` and `tests/collaboration.test.mjs`.

## Best practices
- **Scenario:** Initial setup → **How to use:** Run `python3 skills/conductor/scripts/dispatch.py doctor`; only use the ones marked "✅", and ask the user before running `npm i -g` for any missing CLI.
- **Scenario:** Tasks that may write files → **How to use:** Verify argv and directory with `--dry-run` first; for Codex, add `sandbox_mode = "workspace-write"` to `~/.codex/config.toml`.
- **Scenario:** "Directory not trusted" → **How to use:** Set `CONDUCTOR_CWD=/path/to/git/repo` in `~/.dsh/secrets/media-tools.env`.
- **Scenario:** Long tasks → **How to use:** Provide context, constraints, and expected output in a single message; explicitly state "do not modify files" and review the output.

**Worked example.** Ask the receiving CLI for an opinion on one file. Record dispatch, completion and where the answer appears separately. The first event cannot establish the third. Calling two tools in succession does not create an automatic review chain unless someone or something carries the result forward.

Related source — [conductor-approval.js](https://github.com/MJorgin/dsh-agent-conductor/blob/436acfbd2a96371293b4466156e27d67a4ecf8da/conductor-approval.js).

**Scope.** We inspected [README.md](https://github.com/MJorgin/dsh-agent-conductor/blob/436acfbd2a96371293b4466156e27d67a4ecf8da/README.md) and the corresponding source tree on December 30, 2026. The worked example is a proposed evaluation. We did not run the project or measure performance. Additional documentation — [CONTRIBUTING.md](https://github.com/MJorgin/dsh-agent-conductor/blob/436acfbd2a96371293b4466156e27d67a4ecf8da/CONTRIBUTING.md).

## Alternatives
- **DSH's built-in subagent capability** — if you don't want external CLI setup and quota management.
- **Multica** — if you're looking for task-board and team-style multi-agent orchestration.
- **tmux + `codex exec` / `claude -p`** — more transparent for one-off tasks without a registry layer.

## Verdict summary
- ✅ **Use if:** You have multiple CLI subscriptions and want second opinions or one-off task handoffs.
- ❌ **Skip if:** You expect multi-agent orchestration or a task board, or don't want unapproved tool execution; you plan to use it daily on Windows.
