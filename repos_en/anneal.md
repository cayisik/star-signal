# anneal — Verifying Rust behavior with Lean 4

**Repo:** https://github.com/google/anneal · **Language:** Lean · **License:** Apache-2.0

## What does it do?
Anneal checks Rust code against a specification and a proof you supply. Its report separates proven properties from assumptions.

## Use cases
- Review unsafe function preconditions.
- Specify division behavior for zero divisors.
- Recheck proofs after code changes.

## Pros
- Assumptions are visible to reviewers.
- Specifications can extend beyond memory safety.
- Proofs are checked against the code.

## Cons
- Alpha results offer limited assurance on their own.
- Proofs require Lean expertise and manual work.
- Incomplete specifications can omit important behavior.

## Repo health
- **Data as of 2026-12-28:** Stars: **4,899** · Forks: **167** · Open issues/PRs: **563** · Last commit: [2026-12-22](https://github.com/google/anneal/commit/67c96c46aa870c93d8bb0d4df4c82c163db879af) · Latest release: [ci-engine-36e62be82a5c](https://github.com/google/anneal/releases/tag/ci-engine-36e62be82a5c) (2026-12-16) · Last push: 2026-12-22 · Archived: no · [GitHub](https://github.com/google/anneal)
- Assessment (2026-12-28): The newest release covers the CI engine. The verifier has a separate [alpha 19](https://github.com/google/anneal/releases/tag/anneal-v0.2.0-alpha.19) release.

## Best practices
- **Scenario:** Pilot → **How to use:** Start with one small function and specify boundary inputs.
- **Scenario:** Review → **How to use:** Document how callers satisfy each reported assumption.

## Alternatives
- **Kani** — bounded model checking.
- **Verus** — verification annotations in Rust.

## Verdict summary
- ✅ **Use:** You have Lean experience and a critical Rust function to study.
- ❌ **Skip:** You need automatic production sign-off.
