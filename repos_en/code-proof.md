# code-proof — Tools for reasoning about program behavior with Lean 4

**Repo:** https://github.com/facebookresearch/code-proof · **Language:** Lean · **License:** Apache-2.0 text + "not intended for developing ML models" notice

## What does it do?
code-proof is an agent skill by a Meta research team for finding code bugs with Lean 4. It has three lanes: `breeze` models a few functions in minutes and looks for bugs, `flight` studies many functions and protocols, and `cert` tries to prove the absence of certain faults in C. A counterexample is replayed on the real code.

## Use cases
- Check whether a function matches its description.
- Search for order and bounds errors in a queue or cache.
- Investigate undefined behavior in a C library.
- State the limits of evidence in code review.

## Pros
- **Bug claims are tested:** a counterexample must repeat in the real program.
- **Three depths:** a check of minutes and a proof of weeks are not presented as equal.
- **Simplifications are visible:** `LEDGER.md` records which details were left out.
- **It works with many agents,** with installs for Claude Code, Codex, Pi, Cursor and others.

## Cons
- **"Proven" does not mean all code is safe:** breeze and flight results hold only as far as the model is right.
- **Cert is very narrow:** only C on Linux x86-64; overflow, endless loops and some concurrency are outside it.
- **It can take long:** flight and cert need days or weeks.
- **Language support is incomplete:** the 15 examples are not full definitions and grow as needed.
- **An unclear license note:** the legal effect of a machine learning restriction at the top is questioned without an answer ([#4](https://github.com/facebookresearch/code-proof/issues/4)).

## Repo health
- **Data as of 2026-12-30:** Stars: **568** · Forks: **38** · Open issues/PRs: **1** · Last commit: [2026-12-18](https://github.com/facebookresearch/code-proof/commit/a9855841611852b50c570ee90a2f27e60556946c) · Latest release: none · Last push: 2026-12-18 · Archived: no · [GitHub](https://github.com/facebookresearch/code-proof)
- Assessment (2026-12-30): **research project** — opened on December 9, 2026, last changed December 18. The documentation and license were reviewed; no proof was run.

## Best practices
- **Scenario:** First try → **How to use:** Choose a small function without side effects for `breeze` and write the expected behavior in one sentence.
- **Scenario:** When a bug appears → **How to use:** Turn the counterexample into a normal test and see it fail before the fix.
- **Scenario:** Reporting → **How to use:** Write the lane, assumptions and unchecked cases along with the result.

## Alternatives
- **anneal** — If you want proofs specifically for Rust and `unsafe` code.
- **Hypothesis** — If quick random-input tests in Python are enough.
- **Frama-C** — If you want a mature C verification environment and contract language.

## Verdict summary
- ✅ **Use:** If you are looking for hidden bugs in clearly defined behavior and can read a proof's limits.
- ❌ **Skip:** If you need an automatic safety seal for a whole app, quick C proofs, or an undisputed standard license.
