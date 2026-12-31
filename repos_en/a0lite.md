# a0lite — A terminal agent built on the Python standard library

**Repo:** https://github.com/agent0ai/a0lite · **Language:** Python · **License:** MIT

## What does it do?
Agent Zero Lite is a small AI agent that does all its work through terminal commands. It uses only the terminal instead of separate file reading or editing tools. It runs on Python's standard library with no extra packages and is extended by plugins. Settings can be global, per folder or per chat. It works on macOS, Linux and Windows through WSL.

The terminal is this agent's only tool. It may read with `cat` and edit through shell or Python instead of learning a separate edit tool. This shortens instructions sent to a model but puts all safety weight on terminal access. The same tool can fix a small line or delete the wrong folder.

Plugins are small Python files that can wrap core work. Chat, model, compaction and command display are separated this way. Long talks may be summarized, but old messages stay in numbered records that the agent can search without loading all history.

## Use cases
- Read test output and investigate an error.
- Do small file editing jobs from the terminal.
- Adapt an agent whose source you can read.
- Run an agent on a low-memory server.
- Teach how an agent loop works from short source.
- Give one folder its own model and work rule.
- Work inside an existing terminal without another interface.

## Pros
- **A simple structure:** about 5,000 lines of source are reported excluding tests.
- **Few resources:** it used 34 MiB of memory during tasks in its own measurement.
- **Deep extension:** plugins can wrap or replace core functions.
- **No telemetry,** and the MIT license.
- **Setting order is clear:** the closest global, folder or chat setting wins, so one trial need not change all projects.
- **It can control itself:** a built-in skill explains changing settings and reading docs from inside a session.
- **Comparison goes beyond success:** 90 tasks include tokens, memory, installed size and source lines, with repeat steps in a full report.
- **You can truly inspect short code:** it reports 5,049 lines outside tests, unusual for an agent you may want to read.

## Cons
- **Terminal power is broad:** a wrong command can delete files, and the README describes no required isolation.
- **The comparison is its own:** using fewer tokens in 30 tasks does not prove it is better on every project.
- **Windows needs WSL,** and pip installation needs Python 3.12+.
- **A plugin can change the core:** read community code before installing it.
- **Model cost and data sharing** depend on the provider you choose.
- **Task choice shapes a benchmark:** the set includes short, medium and five long jobs. A large company repo or week-long session may behave differently.
- **Fewer tokens do not always cost less:** the table counts cached input and says it does not measure cost. Calculate provider prices separately.
- **No open items may hide problems:** the repo includes an automatic closing workflow. Check history before saying there are no bugs.
- **Everything passes through a shell:** platform, quoting and long output can confuse the agent more than a separate file tool.

## Repo health
- **Data as of 2026-12-30:** Stars: **388** · Forks: **34** · Open issues/PRs: **0** · Last commit: [2026-12-30](https://github.com/agent0ai/a0lite/commit/7bc80ece8d51ed0980325b3174c856cb5568440e) · Latest release: [v0.21.4](https://github.com/agent0ai/a0lite/releases/tag/v0.21.4) (2026-12-30) · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/agent0ai/a0lite)
- Assessment (2026-12-30): **active** — opened on December 9, 2026, now at 0.21.4 with no open items visible. The README was reviewed; the agent was not run.

## Best practices
- **Scenario:** First job → **How to use:** In a copy of a clean Git repo, have it explain one failing test, then read changes with `git diff`.
- **Scenario:** Safety → **How to use:** Use a separate user or container and remove secret keys from the environment.
- **Scenario:** Plugin → **How to use:** Run one task with and without it and compare results and tokens.
- **Scenario:** Setup → **How to use:** Save and read the install script first. Use a low-access account rather than starting with `curl | sh` as server administrator.
- **Scenario:** Container → **How to use:** Mount only the project as writable and turn off internet when not needed. This limit affects all work because there is one tool.
- **Scenario:** First week → **How to use:** Forbid commits, pushes and package release. Record quality of explanations, tests and small patches first.
- **Scenario:** Folder setting → **How to use:** Do not put a personal key in project settings. Keep only model name and rules there and check files added to Git.
- **Scenario:** Plugin review → **How to use:** Find each core function it changes. Test plugins together and alone if they wrap the same command.
- **Scenario:** Your measurement → **How to use:** Run ten real tasks with one model in two agents and change their order. Do not decide from tokens without success, repair time and full price.

## Alternatives

- **[FreeHand](https://star-signal.winternai.workers.dev/en/repos/FreeHand/)** — Minimal agent harness that leaves the model with a single bash tool, a ~200-word prompt, and its own context management.
- **[deepseek-harness](https://star-signal.winternai.workers.dev/en/repos/deepseek-harness/)** — Fully composable open-source agent runtime where models, tools, session logs, and even the agent loop itself are plugins.
- **[goose](https://star-signal.winternai.workers.dev/en/repos/goose/)** — general-purpose AI agent that does coding, research, writing and automation model-agnostically with one agent.
- **[fcode](https://star-signal.winternai.workers.dev/en/repos/fcode/)** — Rust coding agent with shared terminal and desktop sessions.

## Verdict summary
- ✅ **Use:** If you want to adapt a small terminal agent whose code you can read.
- ❌ **Skip:** If you need enforced isolation, direct Windows support or a ready graphical interface.
