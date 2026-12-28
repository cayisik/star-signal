# tear — Deterministic tests for concurrent operations

**Repo:** https://github.com/anomalyco/tear · **Language:** TypeScript · **License:** MIT

## What does it do?
Tear runs actions you define in different orders against your application. It checks invariants after each step and can replay a failing sequence.

## Use cases
- Submit competing reservations for one seat.
- Check that offline edits survive synchronization.
- Generate inputs for Rust functions.

## Pros
- Can control time and network behavior.
- `tear view` shows each action and response.
- Supports property tests in TypeScript, Rust and Swift.

## Cons
- Actions omitted from the model go untested.
- External services need stand-ins.
- Even many successful runs may leave schedules unexplored.

## Repo health
- **Data as of 2026-12-28:** Stars: **2,337** · Forks: **86** · Open issues/PRs: **68** · Last commit: [2026-12-28](https://github.com/anomalyco/tear/commit/356a2d15675277662a43f7f0fe88b717de2064f8) · Latest release: [v0.4.0](https://github.com/anomalyco/tear/releases/tag/v0.4.0) (2026-12-16) · Last push: 2026-12-28 · Archived: no · [GitHub](https://github.com/anomalyco/tear)
- Assessment (2026-12-28): Active development. Keep the test revision alongside replay tokens.

## Best practices
- **Scenario:** Reservations → **How to use:** Compare confirmed tickets with capacity after each action.
- **Scenario:** Regression → **How to use:** Run the same replay token before and after the fix.

## Alternatives
- **fast-check** — input generation for TypeScript.
- **Loom** — concurrency tests in Rust.

## Verdict summary
- ✅ **Use:** You need to reproduce intermittent failures in the same order.
- ❌ **Skip:** You only need latency measurements under load.
