# i-have-adhd — An output skill that breaks coding agents' habit of burying answers in walls of text

**Repo:** https://github.com/ayghri/i-have-adhd · **Language:** Python (content-heavy `SKILL.md` + Node/sh/PowerShell hooks; TypeScript extension for Pi/OMP) · **License:** MIT

## What does it do?
Reshapes a coding agent's output with 10 rules in a single `SKILL.md` file: the first line is the action to take, multi-step work is numbered, status like "3/5 done" is repeated every turn, lists are capped at five items, and opening/closing filler pleasantries are stripped. The rules are derived from how an ADHD reader processes text (small working memory, starting is the hardest step, vague time estimates don't help, visible progress is motivating). The same rule set is distributed across 15 harnesses: Claude Code, Codex, Cursor/Amp, Gemini CLI, OpenCode, Qwen, Kimi, Grok, Copilot/Zed, Antigravity, Hermes, AstronClaw, Pi, and OMP.

## Use cases
- Ending the "which paragraph is the answer in?" hunt during daily coding sessions; getting the fix command or file path on line one
- Output that reminds you where you are on every turn during multi-step work (migrations, refactors, releases)
- Behavior that pauses a debugging loop after three turns to ask "which assumption is wrong?"
- Enforcing the same output standard from a single source across a team mixing Claude Code + Codex + Cursor + Pi
- A reference for anyone writing their own skill/package: multi-harness metadata, hook contracts, and a blind-judged eval suite
- Anyone without an ADHD diagnosis who simply doesn't want walls of text (the repo states this explicitly: "No ADHD diagnosis needed")

## Pros
- **One rule set, many harnesses:** 15 install paths, each with install/verify/update/uninstall steps in `INSTALL.md`; manifests and versions are kept in sync (checked with `claude plugin validate .`).
- **Opt-in by default:** `disable-model-invocation: true` — installing it doesn't alter behavior until you invoke `/i-have-adhd`. Exception: the SessionStart hook enabled via `touch ~/.claude/.i-have-adhd-always`.
- **Native in Pi:** `pi install https://github.com/ayghri/i-have-adhd` → `/i-have-adhd`; `● ADHD ON` shows in the footer, `pi --adhd` starts sessions with it enabled, and the rule is re-injected after compaction.
- **Evaluated with honestly published results:** 14 cases × 3 trials, blind judge, weighted score 4.045 → 4.473; concision +1.14, actionability +0.71, autonomy +0.41, correctness +0.19.
- **Escape hatches against being "too terse":** exceptions for explanation requests, confirmation before destructive actions, debug spirals, genuine ambiguity, rule–task conflicts, and rule–harness conflicts.
- **Accessible documentation:** README in 11 languages, INSTALL in 8 languages; `AGENTS.md` defines source-of-truth rules and a PR template for new contributions.

## Cons
- **The core value is a 7 KB markdown file:** most of the 100 files in the repo are manifests, hooks, tests, and docs in 28 languages. Issue #187 asks exactly this: "Could this just be an output-style?" On harnesses without package support, pasting the 10-rule block into `AGENTS.md` already suffices.
- **If you forget to invoke it, nothing happens:** off by default; the always-on hook depends on Node and silently no-oped in macOS desktop Claude Code (#129, `CLAUDE_PLUGIN_ROOT` is not exported).
- **Rule 9 is misapplied in practice:** instead of grouping lists into "now / later", models truncate flat at 5 items (#96 is still open). Rule 8 (calm error tone) sometimes fabricates unsupported causes; in evals, `partial-success` scored −0.63 and `agent-owned-edit` scored −0.33.
- **Fails its own release gate:** `RESULTS.md` explicitly states "gate FAILED"—3 blockers, regressions in 2 of 14 cases. So the "measured improvement" is real, but not an absolute quality guarantee.
- **Maintenance bottleneck:** 62 open PRs / 29 open issues; despite 59 contributors, most commits come from a single maintainer; latest release is v0.4.1 (Oct 19), leaving platform-specific silent hook fixes unreleased.
- **Exit trigger is in English:** disabling the mode requires saying "stop adhd mode" / "normal mode"; in a Turkish session it won't turn off unless you add your own phrase to the list in `SKILL.md`.
- **The time estimate rule (6) feels awkward on an agent:** the agent isn't the one estimating human duration; exception 6 partially mitigates this, but fabricated estimates like "15 minutes" can still appear on the first turn.

## Repo health
- **Live (2026-12-03):** Stars: **63,830** · Forks: **3,764** · Open issues/PRs: **91** (29 issues + 62 PRs) · Last push: 2026-12-01 · Latest release: **v0.4.1** (2026-10-19)
- Created May 13, 2026 · 59 contributors · 12 commits in the last 30 days · single tag (**v0.4.1**), single release
- Assessment: **active, with a growing PR backlog** — normal for a "single-file idea" that hit 63k stars in 7 months; release cadence is slow and review throughput is low

## Best practices
- **Scenario:** Trying the mode without setup hassle → **How to use:** In Pi, run `pi install https://github.com/ayghri/i-have-adhd`, start a new session, run `/i-have-adhd`; if `● ADHD ON` isn't in the footer, the mode isn't active. Run `/i-have-adhd off` to revert. ~2 minutes total.
- **Scenario:** Not wanting to remember to enable it every session in Claude Code → **How to use:** Install the plugin and enable always-on separately: `touch ~/.claude/.i-have-adhd-always`. If the hook silently fails (desktop app), paste the 10-rule block from `INSTALL.md` into `~/.claude/CLAUDE.md`—the package-free path gives the same behavior.
- **Scenario:** Customizing for yourself (Turkish, team tone) → **How to use:** Fork the repo, edit `skills/i-have-adhd/SKILL.md`, add "adhd modu kapat" to the exit phrases, then bump the version in `.claude-plugin/plugin.json` and `package.json`—`plugin update` skips the package if the version doesn't change.
- **Scenario:** Long analysis/planning/report sessions → **How to use:** Turn the mode off (`/i-have-adhd off`); rules 1 and 9 will truncate the body of that output. Keep it on for coding sessions and off for analysis sessions—don't leave it as a single global setting.
- **Scenario:** Validating before making it a team standard → **How to use:** Run `python3 scripts/run_evals.py validate` + add 5–10 of your own cases to `evals/cases.jsonl`, then `run --trials 3` (14 cases ≈ $3.6 on Opus)—base the "keep skill on" decision on numbers, not README claims.

## Alternatives
- **Claude Code output styles** (`/output-style`) — If you're only on Claude Code and don't want Node hooks; native, session-persistent, zero setup.
- **`AGENTS.md` / `CLAUDE.md` block** — The repo already provides this for Codex and Grok; zero setup, zero update overhead, though no auto-off or version tracking.
- **humanizer (blader)** — If the problem is "AI smell" and prose quality; i-have-adhd fixes structure, humanizer fixes style.
- **ponytail (DietrichGebert)** — If the problem is "the agent builds an overly complex solution"; enforces solution-selection discipline rather than output formatting.
- **Your own single-file rule set** — If 6 of the 10 rules are already your habit; zero maintenance burden, though without evals or multi-harness distribution.

## Verdict summary
- ✅ **Use:** If you get lost hunting for the answer in agent output, lose track of progress in multi-step tasks, want to align multiple harnesses on the same output rule, or use Pi (native package, `pi --adhd`).
- ❌ **Skip:** If long technical analyses/plans/reports are your primary output, if you require always-on mode in Node-less or desktop Claude Code, if you want zero setup and zero maintenance (`AGENTS.md` block is enough), or if you have a strict expectation like "never show more than five items" (#96).
