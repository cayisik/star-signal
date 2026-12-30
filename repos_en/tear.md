# tear — Deterministic tests for concurrent operations

**Repo:** https://github.com/anomalyco/tear · **Language:** TypeScript · **License:** MIT

## What does it do?
Tear is a testing tool that runs your real app in thousands of different action orders to find concurrency bugs that appear only now and then. You write the actions a user can take and the rule that must never break. Tear cuts a failure to its shortest steps and gives a token that replays the same failure on any machine. It works with TypeScript, Rust, Swift and Kotlin.

A test has three parts: possible actions, the app's present state and a rule that must never break. Tear runs actions in different orders and sometimes at once, checking the rule after every step. When it finds a problem it removes unnecessary steps. Instead of "one of hundreds failed", you get a short story of what happened.

For example, it is hard to reproduce by hand two people buying the last ticket together. Tear controls time, network and waiting work to create that order again.

## Use cases
- Catch the same seat being sold to two people.
- Test that offline changes are not lost during sync.
- Run a client and server on the same controlled network.
- Write a rule test for a function with random input.
- Have an agent search for likely race bugs.
- Test changing query order against a real MySQL server.
- Send a teammate a replay token instead of a long log.
- See what double click, late response and cancel do together on a payment page.

## Pros
- **It runs the real code:** no mocks except for outside services such as payments.
- **Failures repeat:** the token returns you to the same action order.
- **Readable results:** `tear view` shows each step and reply.
- **Fits existing tests:** property tests run in Bun, Vitest, Jest, `cargo test` and XCTest.
- **A planted bug test:** `--plant-bug` lets you see that the tool can really find something.
- **It can cover a full system:** client, server and browser run in one test while Tear controls network and time between them.
- **You can start gradually:** begin with a property test for one function, then test the real app without choosing another product.
- **The search is visible:** `tear view --explore` shows both failed paths and which branches have or have not been tried.
- **Three languages share an engine:** TypeScript, Rust and Swift teams use the same shrinking and replay approach.
- **It works without outside services:** controlled replies can stand in for payments or language models, saving money and keeping answers the same in each run.
- **Agents have a starting point:** the skill asks an agent to add a small model and prove it catches a planted bug.

## Cons
- **It tries only what you wrote:** actions or rules missing from the model are not found.
- **Bun is required:** `*.tear.ts` model tests need it even in a Node project.
- **Gaps on Windows:** build and path parsing problems are open ([#508](https://github.com/anomalyco/tear/issues/508)).
- **A network error can be hidden:** one host adapter is reported to exit successfully on a connection error (#510).
- **The Kotlin package is not published;** you need a source checkout. There is no tested command for a physical iPhone.
- **Young release:** 0.4.0; commands and record formats may change.
- **A wrong rule misses real bugs:** "the request succeeded" is not enough; describe results that matter, such as balance, stock and record count.
- **Test time grows easily:** more actions and users create more orders. Thousands of runs do not mean every possibility was checked.
- **A full pipe may hang:** a Unix process link can wait forever in some cases (#509), so set an upper time limit in CI.
- **Cloudflare setup is limited:** reading `wrangler.jsonc` and `wrangler.json` remains an open request (#503), so projects using only those may need extra configuration.

## Repo health
- **Data as of 2026-12-30:** Stars: **2,374** · Forks: **95** · Open issues/PRs: **73** · Last commit: [2026-12-30](https://github.com/anomalyco/tear/commit/c6adad115d15d59397672147dd764c42f59fc415) · Latest release: [v0.4.0](https://github.com/anomalyco/tear/releases/tag/v0.4.0) (2026-12-16) · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/anomalyco/tear)
- Assessment (2026-12-30): **active** — opened on December 10, 2026, with fixes continuing. The documentation and reports were reviewed; no test was written.

## Best practices
- **Scenario:** First try → **How to use:** Run the `tear init shop` example with `--plant-bug`, see the failure, then compare with `--fixed`.
- **Scenario:** Reservations → **How to use:** Write one rule: tickets sold must not exceed capacity. Start with two users and three actions.
- **Scenario:** Fixing a bug → **How to use:** Add the replay token to the report, run it before and after the fix, then search new orders as well.
- **Scenario:** CI → **How to use:** Search briefly on each PR and longer at night; pin the version.
- **Scenario:** Writing a model → **How to use:** Do not copy every user button. Begin with three meaningful actions such as reserve, pay and cancel, then add only needed state.
- **Scenario:** Using an agent → **How to use:** Ask it to write the failed rule in plain words first. Reject a solution that passes only because the rule became weaker.
- **Scenario:** Evidence → **How to use:** Run the planted bug before and after its fix. If Tear cannot separate them, treat other reported finds with care.
- **Scenario:** Long search → **How to use:** Save time, new states and replay tokens from overnight work. Another result the next day may mean another order was tried, not a broken test.
- **Scenario:** Good target → **How to use:** Start with a race bug you truly had before. If the tool misses it, repair your model before a wide search.

## Alternatives
- **fast-check** — If random-input tests in TypeScript are enough.
- **Loom** — If you will only study Rust thread orders.
- **k6** — If you are measuring speed under load rather than correctness.
- **Stryker** — If you want to know whether existing tests catch small code faults rather than concurrency.
- **Jepsen** — If you need deep testing of a distributed database under network splits.

## Verdict summary
- ✅ **Use:** If you want to reproduce "it happens sometimes" bugs in the same order and fix them.
- ❌ **Skip:** If Windows is your main environment, you only need load tests, or have no time to write the system's rules.
