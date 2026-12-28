# 101-percent-of-astra-6.3 — 16 Codex skills and a separate Astra profile

**Repo:** https://github.com/51bodila/101-percent-of-astra-6.3 · **Language:** PowerShell · **License:** MIT

## What does it do?
The package turns recurring work from task definition to verification into Codex skills. The full installer also adds AGENTS.md rules and a medium-effort profile.

## Use cases
- Turn a vague bug report into a testable task.
- Trim old project instructions.
- Define stopping conditions for long tasks.
- Create evaluation cases for recurring mistakes.

## Pros
- Each skill can be invoked by name.
- The plugin installs just the skills.
- The profile leaves the main config.toml intact.
- The instruction editor makes backups and shows a diff.

## Cons
- Users need their own Astra access.
- The profile requires Codex 0.134.0 or later.
- Using both installation paths duplicates skill entries.
- The percentage in the name gives no measured performance gain.

## Repo health
- **Data as of 2026-12-28:** Stars: **1,606** · Forks: **94** · Open issues/PRs: **0** · Last commit: [2026-12-18](https://github.com/51bodila/101-percent-of-astra-6.3/commit/9a169a78d07850f09da5a276dd472f3ea27cb02a) · Latest release: none · Last push: 2026-12-18 · Archived: no · [GitHub](https://github.com/51bodila/101-percent-of-astra-6.3)
- Assessment (2026-12-28): Active. Record the commit you try since there is no GitHub release.

## Best practices
- **Scenario:** First trial → **How to use:** Start with the plugin and inspect the task-brief output for one bug.
- **Scenario:** Rule cleanup → **How to use:** Remove one rule and rerun the same test.
- **Scenario:** Profile choice → **How to use:** Run the same task in two clean copies and compare time and passing tests.

## Alternatives
- **AGENTS.md** — For sharing project rules alone.
- **OpenAI Skills** — For picking a skill for one specific task.

## Verdict summary
- ✅ **Use:** If you want a shared checklist for Codex tasks.
- ❌ **Skip:** If you only need one project rule.
