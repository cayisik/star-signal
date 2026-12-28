# jillclimb — Experimental JavaScript and WebAssembly interpreters for Rust applications

**Repo:** https://github.com/openai/jillclimb · **Language:** Rust · **License:** Apache-2.0

## What does it do?
jillclimb runs JavaScript inside the host process. You can embed its WebAssembly interpreter, willclimb, separately or call it from JavaScript. The host sets resource limits.

## Use cases
- Prototype user-defined transformations.
- Call a Wasm plugin from Rust.
- Compare memory consumption across scripts.
- Pause a computation awaiting input.

## Pros
- Execution fuel and live memory have independent limits.
- The host supplies time and randomness.
- Paused tasks resume without replaying completed calls.
- The interpreters work without the Rust standard library.

## Cons
- The project is experimental with no stable release.
- The host developer must implement I/O integration.
- Some non-ISO dates have reported Date.parse incompatibilities.
- Repeated shift() calls on large arrays have a reported performance issue.

## Repo health
- **Data as of 2026-12-28:** Stars: **936** · Forks: **70** · Open issues/PRs: **21** · Last commit: [2026-12-22](https://github.com/openai/jillclimb/commit/e5474ac9121e949be6c1de8c71cf2e58aa5415dc) · Latest release: none · Last push: 2026-12-22 · Archived: no · [GitHub](https://github.com/openai/jillclimb)
- Assessment (2026-12-27): active and early-stage. Check compatibility with your scripts.

## Best practices
- **Scenario:** First run → **How to use:** Adapt tests/suites/host/example.rs to a small transformation.
- **Scenario:** Budgets → **How to use:** Lower fuel and memory separately on the same input and record pauses.
- **Scenario:** Date tests → **How to use:** Compare ISO fixtures against expected timestamps.

## Alternatives
- **Wasmtime** — for Wasm-only workloads.
- **QuickJS** — for a compact C-based JavaScript engine.

## Verdict summary
- ✅ **Use:** If you are prototyping resource-limited scripting in Rust.
- ❌ **Skip:** If production requires a verified process isolation guarantee.
