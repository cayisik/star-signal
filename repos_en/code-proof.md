# code-proof — Tools for reasoning about program behavior with Lean 4

**Repo:** https://github.com/facebookresearch/code-proof · **Language:** Lean · **License:** Apache-2.0 text + "not intended for developing ML models" notice

## What does it do?
code-proof is an agent skill by a Meta research team for finding code bugs with Lean 4. It has three lanes: `breeze` models a few functions in minutes and looks for bugs, `flight` studies many functions and protocols, and `cert` tries to prove the absence of certain faults in C. A counterexample is replayed on the real code.

The three paths differ by more than time. `breeze` makes a simple model of small functions and tries a counterexample that works in the real program. `flight` studies several functions together and may need more language meaning. `cert` tries to prove one written safety claim in a formal part of C.

Name the path before saying a function was "verified". A short check may omit details from real code. These go in `LEDGER.md`; missing one can make a result sound stronger than it is.

## Use cases
- Check whether a function matches its description.
- Search for order and bounds errors in a queue or cache.
- Investigate undefined behavior in a C library.
- State the limits of evidence in code review.
- Find a counterexample where a parser conflicts with its text.
- Prove within limits that one C function uses no bad memory address.
- Record which assumptions still need human review.

## Pros
- **Bug claims are tested:** a counterexample must repeat in the real program.
- **Three depths:** a check of minutes and a proof of weeks are not presented as equal.
- **Simplifications are visible:** `LEDGER.md` records which details were left out.
- **It works with many agents,** with installs for Claude Code, Codex, Pi, Cursor and others.
- **Counterexamples run in code:** a value found in Lean is tried in the original program, separating real bugs from possibilities only in the model.
- **Preparation reports gaps early:** compiler, Lean and C tools appear before choosing a path, reducing hours lost to a missing program.
- **It can wait for a person:** asking before new assumptions or several functions limits an agent widening the work alone.
- **Meaning files travel together:** the skill records its Lean parts and source commits, so you can trace which tool version made a check.
- **C limits are clear:** documents exclude concurrency, stack overflow and compiler output from a cert result.

## Cons
- **"Proven" does not mean all code is safe:** breeze and flight results hold only as far as the model is right.
- **Cert is very narrow:** only C on Linux x86-64; overflow, endless loops and some concurrency are outside it.
- **It can take long:** flight and cert need days or weeks.
- **Language support is incomplete:** the 15 examples are not full definitions and grow as needed.
- **An unclear license note:** the legal effect of a machine learning restriction at the top is questioned without an answer ([#4](https://github.com/facebookresearch/code-proof/issues/4)).
- **An agent proof is not a person:** mathematics can prove an incomplete goal perfectly. Someone who knows the work should read it.
- **"Any language" gets narrower in detail:** short review fits widely, but larger projects may need new rules for a framework or simultaneous work.
- **Do not start day-long paths without control:** flight and cert are research jobs, not a quick scan. Name who owns the time.
- **The license note has no answer yet:** do not assume your view is certain for a company tool while the machine-learning restriction remains unclear.

## Repo health
- **Data as of 2026-12-30:** Stars: **568** · Forks: **38** · Open issues/PRs: **1** · Last commit: [2026-12-18](https://github.com/facebookresearch/code-proof/commit/a9855841611852b50c570ee90a2f27e60556946c) · Latest release: none · Last push: 2026-12-18 · Archived: no · [GitHub](https://github.com/facebookresearch/code-proof)
- Assessment (2026-12-30): **research project** — opened on December 9, 2026, last changed December 18. The documentation and license were reviewed; no proof was run.

## Best practices
- **Scenario:** First try → **How to use:** Choose a small function without side effects for `breeze` and write the expected behavior in one sentence.
- **Scenario:** When a bug appears → **How to use:** Turn the counterexample into a normal test and see it fail before the fix.
- **Scenario:** Reporting → **How to use:** Write the lane, assumptions and unchecked cases along with the result.
- **Scenario:** Choosing a function → **How to use:** Pick 20 to 50 lines with no outside service and a clear result. State which input should give which output, not only "make it safe".
- **Scenario:** Writing a rule → **How to use:** Agree on two right and two wrong examples with a person. Check whether the proof accidentally accepts a wrong one.
- **Scenario:** Repeating → **How to use:** Run a counterexample with the same compiler and settings. If the program is fine, write what the Lean model misses in LEDGER.
- **Scenario:** Several functions → **How to use:** List outside dependencies first. Do not apply a flight result to a full service without seeing where network, time and memory are simulated.
- **Scenario:** C work → **How to use:** Separately test excluded topics such as signed overflow. Show that list beside the words "cert passed".
- **Scenario:** Delivery → **How to use:** Share proof, ledger, assumptions and a run in the real program. A green screen alone is not enough evidence.

## Alternatives
- **anneal** — If you want proofs specifically for Rust and `unsafe` code.
- **Hypothesis** — If quick random-input tests in Python are enough.
- **Frama-C** — If you want a mature C verification environment and contract language.
- **Crosshair** — If finding small counterexamples to Python contracts is enough.
- **CBMC** — If you want bounded C error checking with a more direct tool.

## Verdict summary
- ✅ **Use:** If you are looking for hidden bugs in clearly defined behavior and can read a proof's limits.
- ❌ **Skip:** If you need an automatic safety seal for a whole app, quick C proofs, or an undisputed standard license.
