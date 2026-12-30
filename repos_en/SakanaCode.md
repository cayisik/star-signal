# SakanaCode — a terminal coding agent with an embeddable Rust core

**Repo:** https://github.com/SakanaAI/SakanaCode · **Language:** Rust · **License:** Apache-2.0

## What does it do?
Sakana Code is Sakana AI's open-source coding agent for the terminal. The same agent core can be embedded in your Rust app. The command line reads code, edits files and runs non-interactive tasks. Standard use needs a Sakana account or API key. The company clearly calls it experimental software without guaranteed support.

## Use cases
- Investigate a test failure in the terminal.
- Run a non-interactive code review.
- Add an agent to a Rust or TypeScript interface.
- Develop a tool module for a team.

## Pros
- **A separate core:** embed it in an app without the terminal interface.
- **A system check:** `sakana doctor` shows whether isolation works.
- **Easy SSH sign-in:** an API key can be supplied manually.
- **User guides in English and Japanese;** first-party code is Apache 2.0.

## Cons
- **A serious tool plugin report:** a module named `system` is reported to read the host app's API key ([#173](https://github.com/SakanaAI/SakanaCode/issues/173)).
- **Missing trust question on Windows:** an open report says it does not ask whether you trust project instructions ([#170](https://github.com/SakanaAI/SakanaCode/issues/170)).
- **Git passwords may not be fully protected:** a fix for plain-text credential files is waiting (#172).
- **The official installer covers only macOS and Linux,** and Linux isolation needs kernel 6.2+.
- **It depends on an account and cloud model;** GitHub has no releases list and features may change.

## Repo health
- **Data as of 2026-12-30:** Stars: **358** · Forks: **49** · Open issues/PRs: **94** · Last commit: [2026-12-29](https://github.com/SakanaAI/SakanaCode/commit/7e05ec924e74ef377576fa12b88cb1fe55a43d62) · Latest release: none · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/SakanaAI/SakanaCode)
- Assessment (2026-12-30): **active but awaiting security fixes** — opened on December 10, 2026, last changed December 29. The documentation and open items were reviewed; we did not reproduce the vulnerabilities.

## Best practices
- **Scenario:** Trial → **How to use:** Run it in a temporary copy without secrets and read `sakana doctor` first.
- **Scenario:** Plugins → **How to use:** Until #173 closes, install no unknown tool modules and use a key only from a low-balance test account.
- **Scenario:** Windows → **How to use:** Before opening an outside repo, inspect `AGENTS.md`, `CLAUDE.md` and skill files yourself.

## Alternatives
- **fcode** — If you want local models and a ready desktop option.
- **Codex CLI** — If you will use an existing OpenAI account.
- **Aider** — If you want a Git-focused tool with different models.

## Verdict summary
- ✅ **Use:** If you want to use Sakana's model in a supervised test project or study its agent core.
- ❌ **Skip:** If you will open outside plugins and repos, work offline, or expect stable company support.
