# anneal — Verifying Rust behavior with Lean 4

**Repo:** https://github.com/google/anneal · **Language:** Lean · **License:** BSD-2-Clause, Apache-2.0 or MIT (your choice)

## What does it do?
Anneal is Google's formal verification tool for Rust. It checks your code, a description of the intended behavior and a proof of that description against each other. It then gives a report separating what is proven, what is assumed and what does not hold. Its main target is `unsafe` Rust, which the compiler cannot check; proofs are written in Lean 4.

One example explains the problem: `unchecked_div_exact` causes undefined behavior when its divisor is zero, but Rust's type system cannot express that in the signature. Code compiles and the fault appears at runtime. Anneal turns this condition into a rule a machine can check. While `cargo check` checks types, `cargo anneal verify` adds your behavior rules and a Lean proof. Its promise is conditional: if the assumption list is right and the tool reports no errors, checked code follows the rule you wrote.

The receipt answers three questions: which rule was proved, what was accepted as true and where did artifacts disagree. In review, the second is often most valuable because one wrong assumption can make a flawless proof useless.

## Use cases
- Have the safety conditions of `unsafe` functions checked by machine.
- Define edge behavior precisely, such as division or index access.
- See whether an old proof still holds after a code change.
- Document which assumptions a library review relies on.
- Learn or research formal verification.
- Move review work from `unsafe` lines toward their specification.
- Research semantics over Rust's mid-level representation (MIR).

## Pros
- **Assumptions are not hidden:** the report separates the proven from the accepted.
- **Beyond memory safety:** you can express your own behavior rules too.
- **Finding and checking a proof are separate:** a bad proof script breaks verification but is meant to be unable to pass a false result through the kernel.
- **Its own model is tested:** there are difference tests against Miri and `rustc`, plus mutation tests.
- **Agent skills:** ready instructions exist for writing specifications and scaling proofs.
- **The trusted part is kept small:** code that must be correct is gathered under `trusted/`, separate from proof libraries and tactics.
- **There is a written threat model:** another document explains the environment and assumptions required to trust results.
- **Build conditions are recorded:** flags, target layout and scope are tied to the proof, so another build is not mistaken for the same one.
- **You may choose one of three licenses:** BSD, Apache and MIT options ease company use.
- **It can already help find bugs:** the project does not call itself a trusted judge of correctness, but says showing disagreement between code and specification is useful today.

## Cons
- **Alpha release:** the README says plainly that it is not yet a trustworthy judge of correctness, though useful for finding bugs.
- **Lean knowledge is required:** specifications currently live in separate Lean modules, not in the Rust file.
- **Limited coverage:** raw pointer and slice support is experimental; universal correspondence proofs cover the basic pointer-free profile.
- **Non-Rust code is not checked:** FFI and inline assembly must be written as assumptions.
- **A wrong specification gives false confidence:** behavior you did not describe stays outside the proof.
- **No regular releases:** the latest GitHub release is a CI engine tag.
- **The receipt lacks some information:** an open item says version 3 omits `rustc` and compiler commit details (#1131).
- **Even a small function takes time:** code needs a specification and proof beside it, and all three change together.
- **The Rust-syntax specification path is outside the trusted core:** the converter helps, but you should read the Lean rule it creates.
- **Two languages need care:** if the person changing Rust cannot update Lean, verification soon falls behind; at least two team members should read proofs.

## Repo health
- **Data as of 2026-12-30:** Stars: **4,924** · Forks: **167** · Open issues/PRs: **563** · Last commit: [2026-12-22](https://github.com/google/anneal/commit/67c96c46aa870c93d8bb0d4df4c82c163db879af) · Latest release: [ci-engine-36e62be82a5c](https://github.com/google/anneal/releases/tag/ci-engine-36e62be82a5c) (2026-12-16) · Last push: 2026-12-22 · Archived: no · [GitHub](https://github.com/google/anneal)
- Assessment (2026-12-30): **active research** — opened on November 24, 2026; most open PRs extend proof coverage. The last change on main is from December 22. The documentation was reviewed; no proof was run.

## Best practices
- **Scenario:** Pilot → **How to use:** Pick one small, pointer-free function; give it a wrong specification first and see the tool reject it.
- **Scenario:** Code review → **How to use:** Next to every assumption in the report, write who guarantees it and how.
- **Scenario:** `unsafe` library → **How to use:** Use Anneal alongside Miri, fuzzing and human review, not in place of them.
- **Scenario:** Continuous checking → **How to use:** Pin the source commit and the Rust/Lean versions; recheck proofs when the tool changes.
- **Scenario:** First lesson → **How to use:** Use the README division example, remove "divisor is not zero" and see where the proof stops.
- **Scenario:** CI → **How to use:** Do not save only "passed". Add the assumption log to build output and require human approval when a new assumption appears.
- **Scenario:** Library with FFI → **How to use:** List external C calls separately and note in review that Anneal accepts rather than checks them.
- **Scenario:** Choosing a tool → **How to use:** Examine one small `unsafe` function with a Miri test, Kani check and Anneal. Record which finds each fault before spreading one tool across the repo.
- **Scenario:** Alpha release → **How to use:** Update in a separate branch, compare the old receipt with the new assumption list and merge only after explaining differences.

## Alternatives
- **Kani** — If you want bounded model checking without writing Lean.
- **Verus** — If you want to write specifications inside Rust code.
- **Miri** — If finding undefined behavior in running tests is enough.
- **Creusot** — If you want pre- and postconditions on Rust functions with another proof system.
- **Prusti** — If you will compare Rust verification with an older academic tool.

## Verdict summary
- ✅ **Use:** If your team knows Lean and is studying a small, critical Rust function in depth.
- ❌ **Skip:** If you want automatic security approval, quick setup, or a mature tool covering all of Rust.
