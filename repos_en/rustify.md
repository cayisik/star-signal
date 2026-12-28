# rustify — a Mac app for comparing Rust ports with the original program

**Repo:** https://github.com/erkamyaman/rustify · **Language:** Rust · **License:** MIT

## What does it do?
Rustify delegates a function, CLI or HTTP server port to your coding tool. For whole apps it records the original behavior and replays the same cases against a standalone Rust binary.

## Use cases
- Estimate whether a slow function merits a port.
- Compare sample API responses.

## Pros
- Assess shows where execution time goes.
- JSON comparison can ignore object key order while preserving array order.

## Cons
- The packaged Mac build targets Apple silicon.
- The agent and workload run with your permissions. Passing replay covers only tested inputs.

## Repo health
- **Data as of 2026-12-28:** Stars: **254** · Forks: **29** · Open issues/PRs: **5** · Last commit: [2026-12-27](https://github.com/erkamyaman/rustify/commit/c4d28a24c9056ce149c654444708aeb6792036c5) · Latest release: [v0.4.1](https://github.com/erkamyaman/rustify/releases/tag/v0.4.1) (2026-12-23) · Last push: 2026-12-27 · Archived: no · [GitHub](https://github.com/erkamyaman/rustify)
- Assessment (2026-12-28): Active since the release. Review generated Rust code separately.

## Best practices
- **Scenario:** Profiling → **How to use:** Measure a representative workload in Assess.
- **Scenario:** CLI → **How to use:** Record empty and malformed inputs too.
- **Scenario:** Formatting → **How to use:** Disable JSON comparison by value when whitespace matters.

## Alternatives
- **Criterion.rs** — benchmark Rust functions.
- **hyperfine** — compare command runtimes.

## Verdict summary
- ✅ **Use:** If you have repeatable cases for evaluating a Rust port.
- ❌ **Skip:** If you need proof of equivalence across all inputs.
