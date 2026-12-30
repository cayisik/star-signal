# rattle — An experimental systems language that carries proofs to machine code

**Repo:** https://github.com/anthropics/rattle · **Language:** Rust · **License:** Apache-2.0

## What does it do?
Rattle turns function preconditions and postconditions into proof obligations over its intermediate representation (MIR). For example, a caller proves that an array index stays in bounds.

The Rattle guide separates starting a crate without proofs from adding contracts. Use the five commands in the AnTT primer to distinguish language expressions from proof-environment operations. An initial successful build does not establish every obligation. Relevant files — [rattle/docs/GUIDE.md](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/GUIDE.md) and [antt/docs/primer.md](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/antt/docs/primer.md).

**Repository layout.** Of 49,412 visible files in the [inspected Git tree](https://github.com/anthropics/rattle/tree/3237c1496bb7566637d2bacf51c67d8c984d4e56), 5 sit at the root. Leading directories by file count include `rattle/` (25377) and `antt/` (24030). The most frequent extensions under `rattle/` account for 17572 `.antt`, 5564 `.rt` and 1089 `.bazel` files. 625 source files match test naming patterns, including [rattle/bazel/run_tests.sh](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/bazel/run_tests.sh) and [rattle/compiler/lemmas_test.sh](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/compiler/lemmas_test.sh). This counts files, not test cases or coverage.

In source contracts, requires states what must hold before the call and ensures states what is guaranteed on return. Proving an index is in bounds can justify access. Returning the element actually stored at the requested position is a separate property. This illustrates the gap between memory safety and functional correctness. The x86-model directory describes the processor and Linux processes in both Lean and AnTT. Ask which assumptions about the machine each proof requires. The README describes debug builds ten times faster than Rust and incremental builds below one hundred milliseconds as design goals. They are not measurements on your codebase. Allow time for compiler setup and reproducing examples in any class using an unmaintained research preview. Start with one proof and keep its exact toolchain revision alongside the coursework.

Record the caller's obligation, the function's guarantee and trusted compiler behavior separately. Revisit the meaning of an existing proof whenever the trusted translation changes.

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

**Development history.** The [inspected branch](https://github.com/anthropics/rattle/commit/3237c1496bb7566637d2bacf51c67d8c984d4e56) contains only the initial publication dated 2026-12-17. The source is available but there is no second revision to compare. Identify who can maintain any fixes you depend on.

The tree listing was truncated by GitHub. Directory and test counts above refer only to the visible portion.

## Best practices

**How to check language behavior**

For Rattle, use the function contract as the acceptance condition and a small caller for observation. Set up three columns for a sample program. Record the expected source-level value, conditions under which the program is accepted and observed runtime output. Leave the last column empty when the program is rejected before execution. Mixing rejection with a wrong runtime value obscures which layer needs inspection.

Weaken a precondition and identify which callers benefit. Does the body still know enough? An excessively strong precondition can exclude useful inputs while making proof easier. List intended calls on empty, singleton and longer arrays before judging a contract by successful proof. Mark where the argument depends on trusted source translation.

- **Scenario:** Getting started → **How to use:** Trace the index condition in the Vec example.
- **Scenario:** Compiler course → **How to use:** Compare the exprc theorem with its interpreter.
- **Scenario:** Review → **How to use:** List the Linux assumptions behind the proof.

**Worked example.** In a three-element array, 2 is the last valid index and 3 is the length. Imagine a contract where the caller only proves the index is no greater than the length. Equality leaves the read unjustified. Tighten the bound and trace on paper which call site must discharge the obligation. An empty array admits no index satisfying that contract, an important result in its own right.

**Scope.** We inspected [README.md](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/README.md) and the corresponding source tree on December 30, 2026. The worked example is a proposed evaluation. We did not run the project or measure performance.

## Alternatives
Verus keeps verification close to an existing Rust product. Lean permits a theorem independent of the implementation language. Rattle illustrates how a contract travels through representations toward a machine model. Restrict a term project to one function and one environmental assumption.

- Verus — proofs over Rust code
- Lean — general theorem proving

## Verdict summary
- ✅ **Use:** You study compiler proofs on trusted examples.
- ❌ **Skip:** You need production support or verification of untrusted code.
