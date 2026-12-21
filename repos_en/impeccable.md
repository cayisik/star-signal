# impeccable — A design vocabulary for agents: catches AI slop before shipping with `polish`, `bolder`, `critique`, and `audit` commands

**Repo:** https://github.com/pbakaus/impeccable · **Language:** Rust (+JS/TS) · **License:** Apache-2.0

## What does it do?
A command set that gives coding agents a shared design language. Installed at the project root via `npx impeccable install`, then initialized with `/impeccable init` once the agent reloads. From there, `polish` and `bolder` steer implementation, while `critique` and `audit` handle review. The goal is to catch generic "AI slop" before it ships. Works with Claude Code, Cursor, Codex, Copilot, Devin, Replit, Gemini CLI, OpenCode, Kiro, Trae, Qoder, Pi, Hermes Agent, **DeepSeek Harness**, and more.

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
- **Live (2026-12-03):** Stars: **121,185** · Forks: **7,310** · Open issues/PRs: **67** · Last push: 2026-12-03 · Latest release: **engine-v0.1.36** (2026-12-03)
- Last commit: **Nov 16, 2026** (after `e89e3ad`) · Stars: **111,864** · Forks: 6,678 · Open issues: **33** · Latest release: **cli-v4.9.2 (Nov 16, 2026)**, 100+ releases
- Created: Nov 16, 2025 · ~903 MB · 62 contributors · Rust core + JS/TS wrapper
- Assessment: **active and versioned** — multiple commits and releases per day; keep an eye on repo size, telemetry, and audit overhead

## Best practices
- **Scenario:** Initial setup → **How to use:** Run `npx impeccable install` at the project root, reload the agent, and run `/impeccable init`; pin the version (`cli-v4.9.2`) and plan upgrades intentionally.
- **Scenario:** Pre-ship gate → **How to use:** Add `audit` to your PR checklist; pair `critique` output with human review rather than using it as a sole approval gate.
- **Scenario:** Steering → **How to use:** Run `critique` first to list issues, then run `polish` or `bolder` with a single target; asking for both at once muddies the result.
- **Scenario:** Team standard → **How to use:** Read the rule set in `docs` and select only the items your team agrees with; enabling rules blindly will filter out good design too.
- **Scenario:** Cost/context → **How to use:** Never load the full repo into agent context; only load the relevant skill files and rule list.

## Alternatives
- **hallmark** — Browser-linting alternative with 50 themes and Floor/Reflex layers; MIT.
- **frontend-design / anthropic-frontend-design** — More general aesthetic guidance; no command set or linter.
- **web-design-guidelines / vercel-web-design-guidelines** — Accessibility and UX auditing; inspection rather than generation.
- **Storybook + Chromatic** — Visual regression; a deterministic approach to measuring design quality.
- **Your own design tokens + lint set** — If you want strict adherence to your brand system.

## Verdict summary
- ✅ **Use:** If you use multiple agents/tools and want to tie design quality to repeatable commands; if versioned installation and broad agent support matter to you.
- ❌ **Skip:** If you don't want to delegate design decisions to tool heuristics; if you don't want to carry a 903 MB repo; if you expect "AI slop" detection to be measurably or independently verified.
