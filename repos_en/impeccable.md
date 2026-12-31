# impeccable — A design vocabulary for agents: catches AI slop before shipping with `polish`, `bolder`, `critique`, and `audit` commands

**Repo:** https://github.com/pbakaus/impeccable · **Language:** Rust (+JS/TS) · **License:** Apache-2.0

## What does it do?
A command set that gives coding agents a shared design language. Installed at the project root via `npx impeccable install`, then initialized with `/impeccable init` once the agent reloads. From there, `polish` and `bolder` steer implementation, while `critique` and `audit` handle review. The goal is to catch generic "AI slop" before it ships. Works with Claude Code, Cursor, Codex, Copilot, Devin, Replit, Gemini CLI, OpenCode, Kiro, Trae, Qoder, Pi, Hermes Agent, **DeepSeek Harness**, and more.

**Setup.** See [Cargo.toml](https://github.com/pbakaus/impeccable/blob/98b3a9d307d5e2477bac5fba66b557c8728bf3ad/Cargo.toml) for the declared environment. The dependency list includes `impeccable-foundation`, `impeccable-common`, `impeccable-core`, `impeccable-detect` and `impeccable-html`. Package scripts include `build:skills`, `build:skills:release`, `build` and `build:release`. Inspect what these names invoke before testing a local change.

**Repository layout.** Of 5349 files in the [inspected Git tree](https://github.com/pbakaus/impeccable/tree/98b3a9d307d5e2477bac5fba66b557c8728bf3ad), 19 sit at the root. Leading directories by file count include `tests/` (2839), `crates/` (735) and `extension/` (93). The most frequent extensions under `tests/` account for 1766 `.json`, 431 `.html` and 150 `.mjs` files. 407 source files match test naming patterns, including [tests/build.test.js](https://github.com/pbakaus/impeccable/blob/98b3a9d307d5e2477bac5fba66b557c8728bf3ad/tests/build.test.js) and [scripts/run-tests.mjs](https://github.com/pbakaus/impeccable/blob/98b3a9d307d5e2477bac5fba66b557c8728bf3ad/scripts/run-tests.mjs). This counts files, not test cases or coverage. There are 7 GitHub Actions definitions. See [.github/workflows/ci.yml](https://github.com/pbakaus/impeccable/blob/98b3a9d307d5e2477bac5fba66b557c8728bf3ad/.github/workflows/ci.yml) and [.github/workflows/promote.yml](https://github.com/pbakaus/impeccable/blob/98b3a9d307d5e2477bac5fba66b557c8728bf3ad/.github/workflows/promote.yml) for triggers and runner environments.

## Use cases
- Guiding an agent to make an existing UI "more professional" (`polish`).
- Pushing an overly conservative design to be more expressive (`bolder`).
- Pre-ship critical review (`critique`) and rule-based inspection (`audit`).
- Enforcing a consistent design standard across different agents.
- Turning design feedback into repeatable commands.
- Quickly screening generated UIs for "generic AI output."

## Pros
- **Broadest agent support:** the list includes nearly 20 tools including DeepSeek Harness; the same vocabulary works everywhere.
- **Release discipline:** 100+ releases, latest `cli-v4.9.2` (Nov 16, 2026) — enables versioned installs and change tracking.
- **Clear command vocabulary:** separating `polish` / `bolder` / `critique` / `audit` removes the ambiguity of saying "make it better."
- **Rust-based core:** includes 11 MB of Rust code, providing speed and easy distribution on the lint/CLI side.
- **Apache-2.0:** commercial-friendly license with an explicit patent grant.
- **Active:** last commit Nov 16, 2026, 62 contributors, multiple commits per day; documentation lives at impeccable.style/docs.

## Cons
- **Huge repo size:** ~903 MB, mostly assets and binaries—expensive to carry in CI or agent context.
- **Rust core = harder to audit:** to see what "slop detection" actually does, you have to read the Rust code; the JS/TS layer is just a wrapper.
- **Heuristic and subjective:** the definition of "AI slop" depends on the model/rules; sound design choices can be flagged as false positives.
- **English design jargon:** commands like `bolder` and `polish` feel natural for English-speaking teams, but add a learning curve for others.
- **Rapid major iteration:** the v4.x series changes frequently; rules and command behavior can shift between versions.
- **Open telemetry debate:** #1452 reports that the agent-facing skill runs telemetry, update checks, and "roll" requests without notice; inspect outbound network traffic before running in corporate or air-gapped environments.
- **33 open issues** alongside a fast release pace; distribution glitches exist, such as #1462 (Windows `sh` launcher failing to locate its own directory) and #1507 (antivirus warnings on unsigned binaries).
- No independent measurement proving it genuinely improves an agent's "design taste"—evidence is largely anecdotal.

## Repo health
- **Data as of 2026-12-22:** Stars: **129,386** · Forks: **7,922** · Open issues/PRs: **78** · Last commit: **2026-12-22** · Latest release: **engine-v0.1.55** (2026-12-21) · Last push: 2026-12-22 · Archived: no
- Assessment (2026-12-22): **active** — Last commit 2026-12-22, latest release engine-v0.1.55 came out 2026-12-21; daily commit and release pace continues, stars passed 129k.

## Best practices
- **Scenario:** Initial setup → **How to use:** Run `npx impeccable install` at the project root, reload the agent, and run `/impeccable init`; pin the version (`cli-v4.9.2`) and plan upgrades intentionally.
- **Scenario:** Pre-ship gate → **How to use:** Add `audit` to your PR checklist; pair `critique` output with human review rather than using it as a sole approval gate.
- **Scenario:** Steering → **How to use:** Run `critique` first to list issues, then run `polish` or `bolder` with a single target; asking for both at once muddies the result.
- **Scenario:** Team standard → **How to use:** Read the rule set in `docs` and select only the items your team agrees with; enabling rules blindly will filter out good design too.
- **Scenario:** Cost/context → **How to use:** Never load the full repo into agent context; only load the relevant skill files and rule list.

**Worked example.** Review an invalid form and fix one observable issue. Retest labels, error text and keyboard focus. Stacking visual commands can conceal the useful change.

Related source — [ENGINE_VERSION](https://github.com/pbakaus/impeccable/blob/98b3a9d307d5e2477bac5fba66b557c8728bf3ad/ENGINE_VERSION).

## Alternatives

- **[hallmark](https://star-signal.winternai.workers.dev/en/repos/hallmark/)** — Pick a starting theme and check the resulting screen against design rules in the browser.
- **[unslop](https://star-signal.winternai.workers.dev/en/repos/unslop/)** — Adapt a generic interface to the product’s actual content and usage.
- **[jakubkrehel-skills](https://star-signal.winternai.workers.dev/en/repos/jakubkrehel-skills/)** — 17 agent skills that audit, fix, and build interface quality.
- **[emilkowalski-skills](https://star-signal.winternai.workers.dev/en/repos/emilkowalski-skills/)** — 19 skills that teach agents animation and UI taste as rules.
- **[lintapple](https://star-signal.winternai.workers.dev/en/repos/lintapple/)** — UI linter that audits AI-generated interfaces against design rules.
- **[anti-slop](https://star-signal.winternai.workers.dev/en/repos/anti-slop/)** — Use one set of rules to flag generic patterns in both interface design and written copy.
- **[design-hillclimb](https://star-signal.winternai.workers.dev/en/repos/design-hillclimb/)** — An agent skill for evaluating UI edits with independent model scores.

## Verdict summary
- ✅ **Use:** If you use multiple agents/tools and want to tie design quality to repeatable commands; if versioned installation and broad agent support matter to you.
- ❌ **Skip:** If you don't want to delegate design decisions to tool heuristics; if you don't want to carry a 903 MB repo; if you expect "AI slop" detection to be measurably or independently verified.
