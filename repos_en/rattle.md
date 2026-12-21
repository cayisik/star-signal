# rattle — dependently typed, end-to-end verified systems programming language with Rust-like syntax

**Repo:** https://github.com/anthropics/rattle · **Language:** Rust · **License:** Apache-2.0

## What does it do?
Released by Anthropic as a research preview, Rattle is a Rust-like language extended with dependent types: functions take `requires`/`ensures` contracts, those contracts are proved with a proof assistant called AnTT, and the compiler backend lowers the proof all the way to the bytes of a portable x86-64 Linux executable. Its goal is to guarantee the correctness of LLM-written code with formal proofs. The README explicitly marks the repo **"Research preview. Not maintained and not accepting contributions"** and warns that it has had no security audit and must not be used on untrusted or malicious code.

## Use cases
- Formal verification programming research: writing contracts, proof obligations on MIR, tactic/manual proofs
- Learning low-level systems programming with proven memory safety using syntax close to Rust
- Studying sample verified applications: verified zlib (at ~libdeflate speed), verified ray tracer, verified compiler for a small expression language
- Proof mechanization with AnTT: trying out the proof checker that verifies Lean Mathlib's 230,000+ theorems and a proof of the Generalized Riemann Hypothesis
- Experimenting with booting the Linux kernel and running GCC/Python/Java/Doom on a formal x86-64/Linux model
- Consuming your own verified code externally as a module (`tests/outside`)

## Pros
- End-to-end claim: contracts lower to MIR and from there through a verified O3 backend to x86 bytes; the backend theorem aims to rival LLVM O3
- `unsafe` blocks are also verified; without foreign code, no undefined behavior (UB) remains
- Rust dialect: you can start from ordinary Rust code without writing contracts and still get a memory-safety proof
- Targets 10x faster debug compiles than the Rust toolchain and <100 ms incremental builds; self-bootstrapping (AnTT → first compiler → 4 rounds of self-compilation, with the final two O3 outputs byte-for-byte identical)
- Apache-2.0 license (third-party notices in `NOTICE`), with the threat model and known holes openly documented
- Strong academic foundation: Iris/RustBelt program logic, CompCert-style verified compilation, x86-TSO memory model

## Cons
- **Unmaintained:** README states "not maintained, not accepting contributions"; published December 17, 2026 with no new pushes and no published releases/tags since
- **Very heavy setup:** No prebuilt binaries. Bootstrapping from source takes **4–6 hours** on 12 cores and **32 GiB RAM**; tests take ~90+45 minutes and **100 GB disk**; requires x86-64 Linux + AVX2, Bazelisk, gcc, rustup
- **Immature:** Language and standard library are incomplete; no package registry, assumes monorepo + Bazel; only targets x86-64 Linux without glibc
- **Limited trustworthiness:** AnTT's kernel and elaborator are new and haven't been audited line by line; the frontend, machine model, and `rattle` executable itself sit in the trusted computing base; foreign (FFI) call contracts are axioms, and a single bad axiom invalidates the entire guarantee
- **Known holes:** Stale AnTT caches, custom axioms, editing files mid-compile, and misleading contracts are listed in the threat model; proofs still don't prevent stack/heap overflow (stack overflow is permitted on any call), and there are no timing/side-channel guarantees
- **Community backlash:** PR #27 titled "No Thanks," proposing to delete the entire repository, is open with 1,473 comments (Dec 17–21, 2026), alongside heated discussions on Hacker News. Rapid star growth here signals controversy rather than adoption

## Repo health
- **Live (2026-12-21):** Stars: **27,700** · Forks: **2,168** · Open issues/PRs: **522** · Last commit: December 17, 2026 · Latest release: no published releases (releases 404) · Created: December 17, 2026
- Assessment: **stagnant** — a four-day-old research preview, but the README explicitly states it will not be maintained or accept contributions; last push stalled on December 17, 2026, with no releases cut.

## Best practices
- **Try the proof assistant first:** Before installing the whole compiler, build the `antt/` directory with Cargo (~16 minutes, per the author) and check true/false claims to see what AnTT does; commit to the 32 GiB RAM Rattle bootstrap only if your research goal is clear.
- **Never use the code in production:** Heed the README warning; `--unproved` skips proofs when emitting executables and permits memory corruption even in safe code — use only for quick iteration with zero security claims.
- **Read proofs properly:** Instead of trusting the `rattle` executable to check itself, re-verify backend proofs using AnTT alone via `bootstrap/recheck`; if using FFI, inspect every axiom in `NAME.verdict.axioms`, as a single bogus axiom voids the guarantee.
- **Environment and cache discipline:** Share verified builds only with trusted people/jobs; whenever modifying a library, delete old files and all `.cache` folders, don't save source files during compilation, and run tests inside a sandbox.
- **Incremental transition from Rust:** Instead of writing Rattle from scratch, start with the contract-free Rust dialect as in `rattle/tests/dialect` to get a memory-safety proof, then add `requires`/`ensures` to critical functions. Don't expect package management in new projects; follow the Bazel module structure (`tests/outside`).

## Alternatives
- **Rust + Kani / Prusti / Creusot** — if you want to verify existing Rust code with a mature, maintained, community-backed tool
- **F* / Lean 4** — if you're doing general-purpose theorem proving and verified software research; mature ecosystem and Mathlib instead of Rattle's AnTT
- **Verus** — if you want practical, closer-to-industrial SMT-based verification inside Rust
- **CompCert / CakeML** — if you want to see the verified-compiler idea in a production-grade tool
- **Standard Rust** — if memory safety alone suffices; maintenance, package management, and platform support are ready today

## Verdict summary
- ✅ **Use:** You're researching formal verification, dependent types, or verified compilers; you can spare 32 GiB RAM and several hours; you want to study and learn from Rattle examples, AnTT, or the x86 model; you want an early look at proof-assisted coding in the LLM era.
- ❌ **Skip:** Production, safety-critical, or untrusted code verification (explicitly forbidden by the README); you need a maintained project with releases and open contributions; you need non-x86-64 Linux targets or prebuilt binaries/a package manager; low-resource machines or fast turnaround work.
