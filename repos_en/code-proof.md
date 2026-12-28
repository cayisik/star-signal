# code-proof — Tools for reasoning about program behavior with Lean 4

**Repo:** https://github.com/facebookresearch/code-proof · **Language:** Lean · **License:** Apache-2.0 (proofcert exceptions)

## What does it do?

It checks a mathematical model against expected function behavior. Depending on the method, it replays a counterexample against the implementation or proves a specific property of C code.

## Use cases

- Check function contracts
- Model protocol states
- Prove postconditions for C
- Document assumptions during code review

## Pros

- Breeze logs simplifications.
- Counterexamples can be checked against real code.
- Flight visualizes proof dependencies.
- Cert uses CompCert’s formal C semantics.

## Cons

- A Breeze proof covers its model only.
- Flight relies on tests for translation fidelity.
- Cert supports only C on Linux x86_64.
- Larger studies can take weeks.

## Repo health

- **Data as of 2026-12-28:** Stars: **563** · Forks: **38** · Open issues/PRs: **1** · Last commit: [2026-12-18](https://github.com/facebookresearch/code-proof/commit/a9855841611852b50c570ee90a2f27e60556946c) · Latest release: none · Last push: 2026-12-18 · Archived: no · [GitHub](https://github.com/facebookresearch/code-proof)
- Assessment (2026-12-28): active.

## Best practices

- **Scenario:** Small function → **How to use:** Use Breeze to check whether sorting preserves element count.
- **Scenario:** Protocol → **How to use:** List allowed state transitions before using Flight.
- **Scenario:** Reporting → **How to use:** List excluded inputs alongside the proven condition.

## Alternatives

- **Hypothesis** — For testing properties with generated Python examples.
- **Frama-C** — For ACSL contracts in C source.

## Verdict summary

- ✅ **Use:** If you want to examine a precise property and its assumptions.
- ❌ **Skip:** If you expect an automatic correctness guarantee for an entire application.
