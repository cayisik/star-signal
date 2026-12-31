# SakanaCode — a terminal coding agent with an embeddable Rust core

**Repo:** https://github.com/SakanaAI/SakanaCode · **Language:** Rust · **License:** Apache-2.0

## What does it do?
Sakana Code is Sakana AI's open-source coding agent for the terminal. The same agent core can be embedded in your Rust app. The command line reads code, edits files and runs non-interactive tasks. Standard use needs a Sakana account or API key. The company clearly calls it experimental software without guaranteed support.

`sakana login` connects the CLI to an account before chat and file edits. A server without a browser may use a pasted API key. The same work is available as `sakanacode-core`, so a team can build its own Rust or desktop interface. This flexibility does not make that app safe only because the command line is.

Check isolation with `sakana doctor` before work. Finishing setup without the needed Linux kernel feature does not mean agent commands stay inside a safe area.

## Use cases
- Investigate a test failure in the terminal.
- Run a non-interactive code review.
- Add an agent to a Rust or TypeScript interface.
- Develop a tool module for a team.
- Explain one build failure from a script with one answer.
- Place agent checks inside your own editor plugin.
- Work from one guide in a small English and Japanese team.

## Pros
- **A separate core:** embed it in an app without the terminal interface.
- **A system check:** `sakana doctor` shows whether isolation works.
- **Easy SSH sign-in:** an API key can be supplied manually.
- **User guides in English and Japanese;** first-party code is Apache 2.0.
- **License paths are clear:** first-party code uses Apache 2.0, while copied code and dependencies keep their own. The official program can list them all.
- **SSH sign-in was considered:** `--manual` works without a browser. Still keep the key out of terminal history.
- **Source areas are divided:** `cli/` and `core/` give a clearer path to someone studying the engine without changing the interface.
- **Automation is separate:** `exec` gives one answer without the interactive screen, useful in controlled CI trials.
- **Support limits are honest:** the company says it does not promise quick answers or a fixed release time.

## Cons
- **A serious tool plugin report:** a module named `system` is reported to read the host app's API key ([#173](https://github.com/SakanaAI/SakanaCode/issues/173)).
- **Missing trust question on Windows:** an open report says it does not ask whether you trust project instructions ([#170](https://github.com/SakanaAI/SakanaCode/issues/170)).
- **Git passwords may not be fully protected:** a fix for plain-text credential files is waiting (#172).
- **The official installer covers only macOS and Linux,** and Linux isolation needs kernel 6.2+.
- **It depends on an account and cloud model;** GitHub has no releases list and features may change.
- **Update safety has an open question:** #176 asks that an old release not be offered as a new signed update. Do not leave automatic updates unchecked.
- **Repo trust may be missed:** if unfamiliar instructions open without a prompt, a good `sakana doctor` result is not enough protection.
- **A plugin name does not mean trust:** a report says a `system` module can reach an API key, even though that name looks harmless.
- **Account spending may be hidden:** if several tasks use one account, track which one used its limit.

## Repo health
- **Data as of 2026-12-30:** Stars: **358** · Forks: **49** · Open issues/PRs: **94** · Last commit: [2026-12-29](https://github.com/SakanaAI/SakanaCode/commit/7e05ec924e74ef377576fa12b88cb1fe55a43d62) · Latest release: none · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/SakanaAI/SakanaCode)
- Assessment (2026-12-30): **active but awaiting security fixes** — opened on December 10, 2026, last changed December 29. The documentation and open items were reviewed; we did not reproduce the vulnerabilities.

## Best practices
- **Scenario:** Trial → **How to use:** Run it in a temporary copy without secrets and read `sakana doctor` first.
- **Scenario:** Plugins → **How to use:** Until #173 closes, install no unknown tool modules and use a key only from a low-balance test account.
- **Scenario:** Windows → **How to use:** Before opening an outside repo, inspect `AGENTS.md`, `CLAUDE.md` and skill files yourself.
- **Scenario:** Separate account → **How to use:** Use low spending limits rather than a production key. Cancel the key afterward and check install files outside `~/.local/bin`.
- **Scenario:** Isolation test → **How to use:** Ask an agent to create a file outside a harmless temporary folder. Do not open important code until the limit truly refuses it.
- **Scenario:** CI trial → **How to use:** Give `sakana exec` read-only review, then test its answer form and failure code in a small script.
- **Scenario:** Unfamiliar repo → **How to use:** Read instructions, hidden `.sakana` settings and plugins with another program first. Do not begin by asking an agent whether the project is safe.
- **Scenario:** Plugin → **How to use:** Do not load a module named `system` until #173 is fixed. Record file and network access of other plugins under a separate account.
- **Scenario:** Version → **How to use:** Save the GitHub change and checksum of your install. If possible, turn off automatic updates in a team trial and accept small changes one by one.

## Alternatives

- **[deepseek-harness](https://star-signal.winternai.workers.dev/en/repos/deepseek-harness/)** — Fully composable open-source agent runtime where models, tools, session logs, and even the agent loop itself are plugins.
- **[jcode](https://star-signal.winternai.workers.dev/en/repos/jcode/)** — A resource-efficiency-focused terminal AI coding agent harness written in Rust.
- **[grok-build](https://star-signal.winternai.workers.dev/en/repos/grok-build/)** — SpaceXAI's (formerly xAI) Rust-based terminal coding agent and agent runtime with a full-screen TUI.
- **[lumo-code](https://star-signal.winternai.workers.dev/en/repos/lumo-code/)** — Terminal coding agent with data masking and change review.

## Verdict summary
- ✅ **Use:** If you want to use Sakana's model in a supervised test project or study its agent core.
- ❌ **Skip:** If you will open outside plugins and repos, work offline, or expect stable company support.
