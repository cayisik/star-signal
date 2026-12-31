# 101-percent-of-astra-6.3 — 16 Codex skills and a separate Astra profile

**Repo:** https://github.com/51bodila/101-percent-of-astra-6.3 · **Language:** PowerShell · **License:** MIT

## What does it do?
This package installs 16 skills, 10 short AGENTS.md rules and a separate profile to run Codex in a more orderly way with GPT-6.3 Astra. Steps such as clarifying a task, planning big work, verifying results, reviewing code and checking an interface come ready. It neither supplies nor changes the model; it only tells Codex how to work. The 101 percent in the name is not a measurement.

Skills form two groups. Codex can choose seven for large interface, review or security work. The other nine open only when you type their name with `$`. A tiny text fix therefore need not call the full package.

The side profile opens with `codex -p astra`. It selects medium effort but does not grant access to Astra. If your account lacks the model, installing the package does not make the command work.

## Use cases
- Turn a vague request into a workable brief.
- Plan big work before coding.
- Have work called "done" checked with tests and evidence.
- Trim a bloated AGENTS.md file.
- Improve one success measure overnight.
- Turn an unclear design request into a task with an acceptance rule.
- Leave a short lesson after one error happens three times.
- Review a PR by the project's own rules.

## Pros
- **Not intrusive:** nine of the skills open only when you type their name.
- **Known sources:** rules are linked in `SOURCES.md`, with the project's own views marked.
- **It does not overwrite your settings:** it uses a separate Astra profile instead of the main `config.toml`.
- **Removable:** the installer adds a marked block and there is an uninstaller.
- **Windows and Ubuntu** are tested automatically on every change.
- **Setup is readable:** the README asks an agent to read its installer first and show changes afterward.
- **Stopping is included:** overnight work needs a measured number and finish rule, not only a goal.
- **You can test a skill:** `astra-evals` reminds you to measure on the same tasks whether a rule changes results.
- **Security has its own check:** a separate skill also covers keeping keys and sensitive files out of agent context.
- **The task table is clear:** go from a goal to a skill name without opening 16 files, then choose briefing, review or interface guidance.

## Cons
- **You need Astra access:** the package gives no account, model or quota.
- **Better results are not proven:** the name is marketing and no independent before/after measurement is offered.
- **Rules affect every request:** text added to AGENTS.md uses context and may conflict with your own.
- **Do not mix the two installs:** using both the plugin and script lists every skill twice.
- **Long overnight jobs can be costly;** the budget and stopping condition are your responsibility.
- **Maintenance was brief:** nothing has changed since December 18.
- **One package has mixed goals:** interface, animation, security and overnight work together may make it hard to find which skill misled an agent.
- **The strong name can mislead:** 101 percent is not measured model quality. Do not claim an improvement without a small comparison after setup.
- **Sources change:** a released skill may describe old behavior after Codex commands, profiles or guidance update.
- **Shared settings may surprise a team:** a request behaves differently if one person's AGENTS.md rule is missing for another. If you use the package, write version and reason in the project.

## Repo health
- **Data as of 2026-12-30:** Stars: **1,618** · Forks: **96** · Open issues/PRs: **0** · Last commit: [2026-12-18](https://github.com/51bodila/101-percent-of-astra-6.3/commit/9a169a78d07850f09da5a276dd472f3ea27cb02a) · Latest release: none · Last push: 2026-12-18 · Archived: no · [GitHub](https://github.com/51bodila/101-percent-of-astra-6.3)
- Assessment (2026-12-30): **quiet** — opened on December 17, 2026 and last changed the next day. Having no open items does not prove it is flawless. The README was reviewed; the package was not installed.

## Best practices
- **Scenario:** Low-risk start → **How to use:** Choose only the plugin route; use `$astra-task-brief` first, then `$astra-verify-done`.
- **Scenario:** Installing rules → **How to use:** Back up AGENTS.md, read the ten added rules and remove any that conflict with yours.
- **Scenario:** Measuring the effect → **How to use:** Run the same three tasks with and without the package and compare time, tests and tokens.
- **Scenario:** Overnight work → **How to use:** Write a spending ceiling, one number to measure and an exact stopping condition.
- **Scenario:** Simplifying rules → **How to use:** Count repeated instructions in AGENTS.md before copying. A longer file with conflicts does not create better behavior.
- **Scenario:** Large task → **How to use:** Use `$astra-spec-first` to define scope and an acceptance test. Give the coding step only that plan part, not every earlier conversation.
- **Scenario:** Checking result → **How to use:** Ask for command output, changed files and unchecked risks as well as "passed". Mark missing work clearly.
- **Scenario:** Reinstalling → **How to use:** Try removal in a test profile before updating. Move to your real user only after your own AGENTS.md lines remain.
- **Scenario:** Testing a skill → **How to use:** Prepare a small faulty file. Run the same request with and without the skill, compare blindly and do not favor a longer, neater answer.

## Alternatives

- **[agent-skills](https://star-signal.winternai.workers.dev/en/repos/agent-skills/)** — software lifecycle skills for AI coding agents.
- **[ECC](https://star-signal.winternai.workers.dev/en/repos/ECC/)** — Configure agent skills, session memory and security checks together.
- **[superpowers](https://star-signal.winternai.workers.dev/en/repos/superpowers/)** — For teams that want to clarify requirements, write tests first and implement a plan in stages with a coding agent.

## Verdict summary
- ✅ **Use:** If you use Codex with Astra and want to make task briefs and result checks routine.
- ❌ **Skip:** If you use another model, want proven performance gains, or your rules already work well.
