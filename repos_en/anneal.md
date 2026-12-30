# anneal — Verifying Rust behavior with Lean 4

**Repo:** https://github.com/google/anneal · **Language:** Lean · **License:** BSD-2-Clause, Apache-2.0 or MIT (your choice)

## What does it do?
Anneal is Google's formal verification tool for Rust. It checks your code, a description of the intended behavior and a proof of that description against each other. It then gives a report separating what is proven, what is assumed and what does not hold. Its main target is `unsafe` Rust, which the compiler cannot check; proofs are written in Lean 4.

## Use cases
- Have the safety conditions of `unsafe` functions checked by machine.
- Define edge behavior precisely, such as division or index access.
- See whether an old proof still holds after a code change.
- Document which assumptions a library review relies on.
- Learn or research formal verification.

## Pros
- **Assumptions are not hidden:** the report separates the proven from the accepted.
- **Beyond memory safety:** you can express your own behavior rules too.
- **Finding and checking a proof are separate:** a bad proof script breaks verification but is meant to be unable to pass a false result through the kernel.
- **Its own model is tested:** there are difference tests against Miri and `rustc`, plus mutation tests.
- **Agent skills:** ready instructions exist for writing specifications and scaling proofs.

## Cons
- **Alpha release:** the README says plainly that it is not yet a trustworthy judge of correctness, though useful for finding bugs.
- **Lean knowledge is required:** specifications currently live in separate Lean modules, not in the Rust file.
- **Limited coverage:** raw pointer and slice support is experimental; universal correspondence proofs cover the basic pointer-free profile.
- **Non-Rust code is not checked:** FFI and inline assembly must be written as assumptions.
- **A wrong specification gives false confidence:** behavior you did not describe stays outside the proof.
- **No regular releases:** the latest GitHub release is a CI engine tag.

## Repo health
- **Data as of 2026-12-30:** Stars: **4,924** · Forks: **167** · Open issues/PRs: **563** · Last commit: [2026-12-22](https://github.com/google/anneal/commit/67c96c46aa870c93d8bb0d4df4c82c163db879af) · Latest release: [ci-engine-36e62be82a5c](https://github.com/google/anneal/releases/tag/ci-engine-36e62be82a5c) (2026-12-16) · Last push: 2026-12-22 · Archived: no · [GitHub](https://github.com/google/anneal)
- Assessment (2026-12-30): **active research** — opened on November 24, 2026; most open PRs extend proof coverage. The last change on main is from December 22. The documentation was reviewed; no proof was run.

## Best practices
- **Scenario:** Pilot → **How to use:** Pick one small, pointer-free function; give it a wrong specification first and see the tool reject it.
- **Scenario:** Code review → **How to use:** Next to every assumption in the report, write who guarantees it and how.
- **Scenario:** `unsafe` library → **How to use:** Use Anneal alongside Miri, fuzzing and human review, not in place of them.
- **Scenario:** Continuous checking → **How to use:** Pin the source commit and the Rust/Lean versions; recheck proofs when the tool changes.

## Alternatives
- **Kani** — If you want bounded model checking without writing Lean.
- **Verus** — If you want to write specifications inside Rust code.
- **Miri** — If finding undefined behavior in running tests is enough.

## Verdict summary
- ✅ **Use:** If your team knows Lean and is studying a small, critical Rust function in depth.
- ❌ **Skip:** If you want automatic security approval, quick setup, or a mature tool covering all of Rust.
