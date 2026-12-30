# omega — A TypeScript framework for long-running agent teams

**Repo:** https://github.com/future-agi/omega · **Language:** TypeScript · **License:** Apache-2.0

## What does it do?
Omega is a TypeScript framework for building AI agent teams for work that takes hours or days. You give it a goal, budget and limits; it splits the work among specialist agents, stores progress, wakes on schedules or webhooks and resumes after a crash. A command line, server and visual Studio come with it. From Python you can only connect to a running Omega server through a client.

## Use cases
- Run a team that gathers data and prepares a report every week.
- Receive and classify incoming requests by webhook.
- Split long research into subtopics and run them in parallel.
- Tie the spending of several agents to one budget.
- Build an always-on agent that reacts to Slack or WhatsApp events.

## Pros
- **Designed for long work:** durable workflows and memory across sessions are in the core.
- **Try it without a key:** the `echo` model lets you test the install and Studio for free.
- **Not tied to a provider:** the README counts 33 model providers, 30 memory stores and 400 connectors.
- **Easy to go back:** releases are verified with SHA-256 and `omega update rollback` restores the old one.
- **The Docker stack** binds only to the local address and uses separate access tokens.

## Cons
- **Heavy to learn:** there are 44 TypeScript packages plus societies, swarms, Studio and workflows; too much for a small agent.
- **Uneven platforms:** CI runs on Linux x64; macOS has no CI and Windows support is partial.
- **Unexpected bills:** if a Google Cloud service key is in the environment and no model is chosen, chat bills that project.
- **A retry flaw:** a model request refused at connect is reported never to be re-sent ([#1013](https://github.com/future-agi/omega/issues/1013)).
- **Its own success figures:** token savings and evaluation results are the project's internal measurements.
- **Very fast change:** it can move several minor versions in two days.

## Repo health
- **Data as of 2026-12-30:** Stars: **7,902** · Forks: **174** · Open issues/PRs: **136** · Last commit: [2026-12-30](https://github.com/future-agi/omega/commit/31f064b6658ba5e624ab6ae83791b8068f557ff0) · Latest release: [v1.17.1](https://github.com/future-agi/omega/releases/tag/v1.17.1) (2026-12-30) · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/future-agi/omega)
- Assessment (2026-12-30): **very active** — opened on December 10, 2026 and reached 1.17 in three weeks. The pace is good, but using it without pinning a version is risky. The README was reviewed; it was not run.

## Best practices
- **Scenario:** First setup → **How to use:** Start with `omega chat --backend echo "hello there"`, then open the `omega init app` example in Studio.
- **Scenario:** Cost → **How to use:** Name the model explicitly, set a small budget for a single job and watch spending per agent.
- **Scenario:** Recovery test → **How to use:** Kill a harmless job midway and restart it; check whether it produces the same email or record twice.
- **Scenario:** Production → **How to use:** Pin the version, keep secrets out of agent tasks and require human approval for steps with outside effects.

## Alternatives
- **LangGraph** — If you want a more common framework where you draw state transitions explicitly.
- **Temporal** — If you need mature durable workflows independent of AI.
- **A model SDK directly** — If one request and a few tools solve the problem.

## Verdict summary
- ✅ **Use:** If you are building TypeScript agents that run for days, wake on events and share a budget.
- ❌ **Skip:** If a single model call is enough, Windows is your main environment, or you want an API that stays unchanged for months.
