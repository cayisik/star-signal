# rustify — a Mac app for comparing Rust ports with the original program

**Repo:** https://github.com/erkamyaman/rustify · **Language:** Rust · **License:** MIT

## What does it do?
Rustify is a desktop app that helps move an existing function, command line program or HTTP server to Rust. It can first measure where the program spends time. Then it gives the job to your chosen AI tool, runs old and new versions on the same inputs and compares results. Work stays in a separate checkout.

## Use cases
- Measure whether moving to Rust could really help speed.
- Rewrite a small command line tool.
- Compare old and new API replies.
- Study a migration task without starting an agent.

## Pros
- **It starts with measurement:** it can advise keeping code when the slow part is small.
- **Same-input replay:** output and HTTP status differences are found.
- **Original code is separate:** an agent writes in another checkout.
- **It can prepare a task without AI;** the license is MIT.

## Cons
- **A match is not full proof:** only supplied inputs are tested.
- **Programs run with your permissions:** do not start commands from an untrusted repo.
- **Cancellation is incomplete:** stopping a workload and its children remains open ([#15](https://github.com/erkamyaman/rustify/issues/15)).
- **The ready Mac package targets Apple silicon;** signing and Linux desktop tests are unfinished.
- **Pro scoring sends measurements outside;** use it only if needed. A coding agent may also charge.

## Repo health
- **Data as of 2026-12-30:** Stars: **258** · Forks: **29** · Open issues/PRs: **5** · Last commit: [2026-12-27](https://github.com/erkamyaman/rustify/commit/c4d28a24c9056ce149c654444708aeb6792036c5) · Latest release: [v0.4.1](https://github.com/erkamyaman/rustify/releases/tag/v0.4.1) (2026-12-23) · Last push: 2026-12-27 · Archived: no · [GitHub](https://github.com/erkamyaman/rustify)
- Assessment (2026-12-30): **active, early stage** — opened on December 17, 2026, with 0.4.1 released and last changed December 27. The documentation and items were reviewed; no port was made.

## Best practices
- **Scenario:** Decision → **How to use:** Measure a real workload in Assess; a function using 10% of total time cannot double the whole program's speed.
- **Scenario:** Command line → **How to use:** Record empty, broken, large and non-English input, and compare errors too.
- **Scenario:** Safety → **How to use:** Run untrusted repos in a container without network or secrets.

## Alternatives
- **hyperfine** — If you only compare two command speeds before porting.
- **Criterion.rs** — If you will measure existing Rust functions in detail.
- **A small manual move** — If one slow function is easier with your own tests.

## Verdict summary
- ✅ **Use:** If you want to measure and then test moving a small program with clear behavior to Rust.
- ❌ **Skip:** If you would run untrusted code or treat passing tests as proof of all behavior.
