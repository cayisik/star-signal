# OpenFactory — the open standard for AI factories on the AI plans you already pay for (Claude Code, Codex, Grok and more in one terminal, where one AI builds, another reviews, and you decide)

**Repo:** https://github.com/AgentlyLabs/OpenFactory · **Language:** JavaScript · **License:** MIT

## What does it do?
OpenFactory brings coding agents such as Claude Code, Codex, Grok Build, Antigravity/Gemini CLI and OpenCode together on one terminal screen: one agent builds, tests check, and a second agent reviews, while you make the decisions. Risky steps (money, access, deleting, production and merging) never pass without you; the "factory" definitions — roles, workflows, checks, limits, a standard and numbers — are plain files you own in your repo. It needs no account or password of its own and has no dependencies or install scripts; each tool signs in by itself, and plan limits (five-hour/weekly) are visible at a glance.

## Use cases
- Multi-agent software work: let one model build and another review, sending findings back for fixes (`run "<task>" --workflow feature`)
- Watching plans from one screen: see several Claude/Codex accounts' five-hour and weekly use, reset times and near-limit warnings
- Catching the quiet agent (`w`): who is doing what, who is asking a question, who has been silent for minutes; hand over to another account with one key
- Setting up a factory in a project: `setup` adds roles/workflows under `factory/` plus a CI job where relevant, fitted by your agent
- Auditing against the nine-row "must always be true" standard: `openfactory .`, `check` in CI, and `fix` to repair a broken setup
- Defining your own factory: say "add a security reviewer for payments" or "I approve every release" and change a page to change behavior

## Pros
- Free and open: MIT-licensed, zero dependencies, no install scripts or server account; `npx @agentlylabs/openfactory` or a global install, with Node 18+ and Git enough
- Humans stay at the gate: production, deletion, money and merge never proceed without you; risky calls wait in a "needs you" list
- Model/agent independence: Claude Code and Codex are run through the authors' own tests; Grok, Antigravity, Gemini and OpenCode join with a few lines of configuration
- Account fluidity: when a plan runs out, the account with the most room is offered and inherits the conversation and work; models and presets switch between messages
- Safe start: `setup` only adds files, never runs or deletes your code; usage is counted on your computer and stays there, with no telemetry
- Honest measurements: the README does not hide its own numbers — setup takes 1–5 minutes and reached 5–7 of 9 rows on small projects — and admits CI/merging is untested

## Cons
- Very new and single-contributor: created December 24, 2026, with no GitHub release tag yet; it advances on npm versions (1.19.x), so maintenance rests with one team/person
- Setup is partly agent work: your agent fits the added files to the project and you must review `git diff`; "leave app code alone" is instructed, not enforced
- Proven with one user setup: Claude Code and Codex are first-hand; the others were added from their docs, and the authors say they have not signed in with them yet
- Measurement warning: in a small test Claude Code checked its work more but took almost four times as long without being right more often, and Codex skipped the review; PRs, CI and merging are untested
- Terminal habits required: all control is keyboard shortcuts (`a/t/s/w/f`, `?`) on one screen; terminal-free teams are pointed to the separate Agently Rooms product
- Third-party sign-ins are fragile: each tool's own session and limit reporting is separate, so what's shown may lag if plan rules change

## Repo health
- **Data as of 2026-12-27:** Stars: **288** · Forks: **25** · Open issues: **1** · Last commit: [2026-12-27](https://github.com/AgentlyLabs/OpenFactory/commit/8e84d6cdd46e840e35397b4b15d7b79c035b2f37) · Latest release: none · Last push: 2026-12-27 · Archived: no · [GitHub](https://github.com/AgentlyLabs/OpenFactory)
- Assessment (2026-12-27): **active but very young** — created December 24 and still committing today (December 27); it advances via npm rather than GitHub releases, with single-contributor risk.

## Best practices
- **Scenario:** First setup in a new project → **How to use:** Tell your agent "Set up OpenFactory in this project: https://github.com/AgentlyLabs/openfactory" or run `npx --yes github:AgentlyLabs/openfactory setup`; preview with `--plan` first, then check `git diff` to confirm app code is untouched
- **Scenario:** Sending a task through the factory → **How to use:** Run `openfactory run "Let people export their notes" --workflow feature`; the work happens in its own worktree, review findings go back for fixes, and merge waits in front of you — nothing merges without you
- **Scenario:** Plan limits and a quiet agent → **How to use:** Open `s` to check five-hour/weekly use and reset times; in the `w` list, hand a long-silent agent's work to the account with the most room with one key
- **Scenario:** Tailoring rules to your team → **How to use:** Tell your agent ("add a security reviewer for payments"); the change lands in `factory/` pages, not code — then audit the nine rows with `openfactory .` and repair with `openfactory fix` if needed

## Alternatives
- **Claude Code / Codex / OpenCode directly** — if a single agent and single account are enough; no multi-plan handover, factory roles or second-reviewer loop
- **Multi-agent boards like Orca/Herdr** — if managing parallel sessions in visual/terminal layouts comes first; no factory standard or nine-row audit
- **Agently Rooms (same company's product)** — if you want terminal-free, non-software work (sales/support/marketing) and one shared memory for the whole company; nothing to install in a repo
- **Agent frameworks like CrewAI/LangGraph** — if you want to embed agents in your own app and drive flows programmatically; they do not ship ready build–check–review factory files

## Verdict summary
- ✅ **Use:** If you want to gather the Claude/Codex/Grok plans you already pay for in one terminal and install "one builds, another reviews, I call the risky shots" discipline in your project as plain files.
- ❌ **Skip:** If you would wire a three-day-old tool with no release tag alone into a critical production line; if you assume the CI/merge flow is proven; or if your team must stay terminal-free.
