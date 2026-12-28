# rattle — An experimental systems language that carries proofs to machine code

**Repo:** https://github.com/anthropics/rattle · **Language:** Rust · **License:** Apache-2.0

## What does it do?
Rattle turns function preconditions and postconditions into proof obligations over its intermediate representation (MIR). For example, a caller proves that an array index stays in bounds.

## Use cases
- Study function contracts
- Learn compiler verification
- Inspect the x86 model
- Compare interpreter and compiler results

## Pros
- Rust-like syntax
- Explicit environment assumptions
- Formal MIR semantics
- Verified example compiler

## Cons
- Source-to-MIR translation is trusted
- Writing proofs requires expertise
- No security audit
- Contributions are closed

## Repo health
- **Data as of 2026-12-28:** Stars: **34,008** · Forks: **2,916** · Open issues/PRs: **742** · Last commit: [2026-12-17](https://github.com/anthropics/rattle/commit/3237c1496bb7566637d2bacf51c67d8c984d4e56) · Latest release: none · Last push: 2026-12-17 · Archived: no · [GitHub](https://github.com/anthropics/rattle)
- Assessment (2026-12-28): Unmaintained research preview. The project warns against using it with untrusted code.

## Best practices
- **Scenario:** Getting started → **How to use:** Trace the index condition in the Vec example.
- **Scenario:** Compiler course → **How to use:** Compare the exprc theorem with its interpreter.
- **Scenario:** Review → **How to use:** List the Linux assumptions behind the proof.

## Alternatives
- Verus — proofs over Rust code
- Lean — general theorem proving

## Verdict summary
- ✅ **Use:** You study compiler proofs on trusted examples.
- ❌ **Skip:** You need production support or verification of untrusted code.
