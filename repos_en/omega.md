# omega — A TypeScript framework for long-running agent teams

**Repo:** https://github.com/future-agi/omega · **Language:** TypeScript · **License:** Apache-2.0

## What does it do?
Omega splits a goal across specialist agents and retains progress between sessions. A schedule or webhook can wake the team to resume work.

## Use cases
- Compile weekly reports.
- Triage incoming requests.
- Split lengthy research into subtopics.

## Pros
- Set a shared spending limit.
- Swap memory stores.
- Resume tasks after interruptions.

## Cons
- npm installation requires Node.js 22.18+.
- Linux shell isolation depends on user namespaces.
- CI covers Linux x64 and lacks a macOS job.

## Repo health
- **Data as of 2026-12-28:** Stars: **7,048** · Forks: **155** · Open issues/PRs: **127** · Last commit: [2026-12-27](https://github.com/future-agi/omega/commit/5b82a030ed72fd9f5fc92b6a71b95264686d288e) · Latest release: [v1.15.3](https://github.com/future-agi/omega/releases/tag/v1.15.3) (2026-12-27) · Last push: 2026-12-28 · Archived: no · [GitHub](https://github.com/future-agi/omega)
- Assessment (2026-12-28): Active. Verify shell isolation on your target system.

## Best practices
- **Scenario:** Budget → **How to use:** Cap one report and track spend per agent.
- **Scenario:** Recovery → **How to use:** Interrupt a test run, restart it and check for duplicate outputs.

## Alternatives
- **LangGraph** — for explicit state transitions.
- **Temporal** — for durable workflows.

## Verdict summary
- ✅ **Use:** If you build event-driven agents with a shared budget.
- ❌ **Skip:** If a single model call completes the job.
