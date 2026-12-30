# jillclimb — Experimental JavaScript and WebAssembly interpreters for Rust applications

**Repo:** https://github.com/openai/jillclimb · **Language:** Rust · **License:** Apache-2.0

## What does it do?
jillclimb runs JavaScript inside the host process. You can embed its WebAssembly interpreter, willclimb, separately or call it from JavaScript. The host sets resource limits.

Both libraries expose a parse entry. The JavaScript side also has compile. Trace what parsing returns and when execution begins. Including parsing time can dominate comparisons of short examples. Relevant files — [jillclimb/lib.rs](https://github.com/openai/jillclimb/blob/e5474ac9121e949be6c1de8c71cf2e58aa5415dc/jillclimb/lib.rs) and [willclimb/lib.rs](https://github.com/openai/jillclimb/blob/e5474ac9121e949be6c1de8c71cf2e58aa5415dc/willclimb/lib.rs).

**Repository layout.** Of 14103 files in the [inspected Git tree](https://github.com/openai/jillclimb/tree/e5474ac9121e949be6c1de8c71cf2e58aa5415dc), 17 sit at the root. Leading directories by file count include `tests/` (12813), `jillclimb/` (937) and `build/` (114). The most frequent extensions under `tests/` account for 6405 `.js`, 3357 `.rs` and 1119 `.textproto` files. 9763 source files match test naming patterns, including [build/sandbox_test.rs](https://github.com/openai/jillclimb/blob/e5474ac9121e949be6c1de8c71cf2e58aa5415dc/build/sandbox_test.rs) and [build/host_policy_test.rs](https://github.com/openai/jillclimb/blob/e5474ac9121e949be6c1de8c71cf2e58aa5415dc/build/host_policy_test.rs). This counts files, not test cases or coverage.

The host sets distinct live-memory and execution budgets. A small memory footprint does not guarantee a short execution. When studying suspend and resume, check whether a completed input or output operation is repeated. Snapshot comparisons should also account for work already charged.

Choose the required language first. Independent embedding lets a single-language host avoid maintaining a bridge it never uses.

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

**Development history.** The [30 commits examined on the default branch](https://github.com/openai/jillclimb/commits/e5474ac9121e949be6c1de8c71cf2e58aa5415dc/) span 4 distinct dates from 2026-12-19 through 2026-12-22. Of these, 0 have multiple parents. This window stops at the latest 30 entries. It cannot establish release cadence for older versions.

- [2026-12-22 · e5474ac](https://github.com/openai/jillclimb/commit/e5474ac9121e949be6c1de8c71cf2e58aa5415dc) — 182 additions and 16 deletions across 7 files. The largest line changes were in `tests/suites/compatibility/shared/lib.rs` and `tests/suites/wasm_aggregate/test.rs`.

- [2026-12-22 · 2c261b5](https://github.com/openai/jillclimb/commit/2c261b5fc05df30c14dd508f459d881abd092516) — 1914 additions and 430 deletions across 54 files. The largest line changes were in `jillclimb/runtime/extension/lib.rs` and `willclimb/runtime/engine/lib.rs`.

- [2026-12-22 · 260d09e](https://github.com/openai/jillclimb/commit/260d09e6e06f6a7c75f2512f999007ab7816dd5d) — 12 additions and 2 deletions across 1 file. Files touched — `tests/benchmarks/callgrind/events/test.rs`.

## Best practices

**How to check language behavior**

For jillclimb, establish the expected input type on both the JS and Wasm paths. Set up three columns for a sample program. Record the expected source-level value, conditions under which the program is accepted and observed runtime output. Leave the last column empty when the program is rejected before execution. Mixing rejection with a wrong runtime value obscures which layer needs inspection.

Try a half-open interval with equal endpoints. It should be empty. Increase the end by one and look for one value. Then wrap the same calculation in a caller. If behavior changes, inspect argument passing, numeric representation and return type independently. Time preparation separately from repeated invocations. Charging startup cost to every call can distort measurements for short jobs.

- **Scenario:** First run → **How to use:** Adapt tests/suites/host/example.rs to a small transformation.
- **Scenario:** Budgets → **How to use:** Lower fuel and memory separately on the same input and record pauses.
- **Scenario:** Date tests → **How to use:** Compare ISO fixtures against expected timestamps.

**Worked example.** Express a small integer calculation in both languages. Write down the input and expected result first. Trace the types accepted by the interpreter and the return path into the Rust host. Fractional input may expose different numeric rules. Check language semantics before filing a discrepancy as an interpreter bug.

**Scope.** We inspected [README.md](https://github.com/openai/jillclimb/blob/e5474ac9121e949be6c1de8c71cf2e58aa5415dc/README.md) and the corresponding source tree on December 30, 2026. The worked example is a proposed evaluation. We did not run the project or measure performance. Additional documentation — [CONTRIBUTING.md](https://github.com/openai/jillclimb/blob/e5474ac9121e949be6c1de8c71cf2e58aa5415dc/CONTRIBUTING.md) and [SECURITY.md](https://github.com/openai/jillclimb/blob/e5474ac9121e949be6c1de8c71cf2e58aa5415dc/SECURITY.md).

## Alternatives
Wasmtime suits a Wasm-only host and QuickJS a small C integration. For a Rust host with both inputs, compare errors and memory ownership at each boundary. Start with one numeric return.

- **Wasmtime** — for Wasm-only workloads.
- **QuickJS** — for a compact C-based JavaScript engine.

## Verdict summary
- ✅ **Use:** If you are prototyping resource-limited scripting in Rust.
- ❌ **Skip:** If production requires a verified process isolation guarantee.
