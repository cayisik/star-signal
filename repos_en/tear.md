# tear — Deterministic tests for concurrent operations

**Repo:** https://github.com/anomalyco/tear · **Language:** TypeScript · **License:** MIT

## What does it do?
Tear is a testing tool that runs your real app in thousands of different action orders to find concurrency bugs that appear only now and then. You write the actions a user can take and the rule that must never break. Tear cuts a failure to its shortest steps and gives a token that replays the same failure on any machine. It works with TypeScript, Rust, Swift and Kotlin.

## Use cases
- Catch the same seat being sold to two people.
- Test that offline changes are not lost during sync.
- Run a client and server on the same controlled network.
- Write a rule test for a function with random input.
- Have an agent search for likely race bugs.

## Pros
- **It runs the real code:** no mocks except for outside services such as payments.
- **Failures repeat:** the token returns you to the same action order.
- **Readable results:** `tear view` shows each step and reply.
- **Fits existing tests:** property tests run in Bun, Vitest, Jest, `cargo test` and XCTest.
- **A planted bug test:** `--plant-bug` lets you see that the tool can really find something.

## Cons
- **It tries only what you wrote:** actions or rules missing from the model are not found.
- **Bun is required:** `*.tear.ts` model tests need it even in a Node project.
- **Gaps on Windows:** build and path parsing problems are open ([#508](https://github.com/anomalyco/tear/issues/508)).
- **A network error can be hidden:** one host adapter is reported to exit successfully on a connection error (#510).
- **The Kotlin package is not published;** you need a source checkout. There is no tested command for a physical iPhone.
- **Young release:** 0.4.0; commands and record formats may change.

## Repo health
- **Data as of 2026-12-30:** Stars: **2,374** · Forks: **95** · Open issues/PRs: **73** · Last commit: [2026-12-30](https://github.com/anomalyco/tear/commit/c6adad115d15d59397672147dd764c42f59fc415) · Latest release: [v0.4.0](https://github.com/anomalyco/tear/releases/tag/v0.4.0) (2026-12-16) · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/anomalyco/tear)
- Assessment (2026-12-30): **active** — opened on December 10, 2026, with fixes continuing. The documentation and reports were reviewed; no test was written.

## Best practices
- **Scenario:** First try → **How to use:** Run the `tear init shop` example with `--plant-bug`, see the failure, then compare with `--fixed`.
- **Scenario:** Reservations → **How to use:** Write one rule: tickets sold must not exceed capacity. Start with two users and three actions.
- **Scenario:** Fixing a bug → **How to use:** Add the replay token to the report, run it before and after the fix, then search new orders as well.
- **Scenario:** CI → **How to use:** Search briefly on each PR and longer at night; pin the version.

## Alternatives
- **fast-check** — If random-input tests in TypeScript are enough.
- **Loom** — If you will only study Rust thread orders.
- **k6** — If you are measuring speed under load rather than correctness.

## Verdict summary
- ✅ **Use:** If you want to reproduce "it happens sometimes" bugs in the same order and fix them.
- ❌ **Skip:** If Windows is your main environment, you only need load tests, or have no time to write the system's rules.
