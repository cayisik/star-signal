# tsrs — Rust port of the TypeScript 7 compiler: lower memory, faster type checking

**Repo:** https://github.com/oxc-project/tsrs · **Language:** Rust · **License:** Apache-2.0

## What does it do?
A **function-by-function Rust port** of TypeScript 7 (`tsgo`, written in Go), aiming to be a drop-in replacement for `tsc` and the language server. In default mode it preserves the checker behavior of the pinned TypeScript compiler; with `--fast` it scales the number of checkers to the machine, batches work, and enables extra caching and memory optimizations. The goal is **100% compatibility** against TypeScript 7.1; currently at beta level with 0.22.0 and published on npm as platform-specific binaries plus `@tsrs/wasm` (WASI). Part of Cloudflare's Rust port of TypeScript announcement.

**Setup.** See [Cargo.toml](https://github.com/oxc-project/tsrs/blob/4e307f246f634e98c889986465310f01d170c760/Cargo.toml) for the declared environment. Version constraint — `Rust 1.100`. The dependency list includes `criterion2`, `base64`, `rustc-hash`, `indexmap` and `hashbrown`. Package scripts include `build:dev`, `lint`, `lint:source` and `lint:rust`. Inspect what these names invoke before testing a local change.

## Use cases
- Faster, lower-memory type checking in CI instead of `tsc --noEmit`.
- Cutting type-checking duration and peak RAM in large monorepos.
- Fast editor/language-server diagnostics (LSP target).
- Browser/edge TypeScript compilation via WebAssembly (`@tsrs/wasm`).
- Pre-migration benchmarking for TypeScript 7 (checking if it produces identical diagnostics).
- Researching or contributing to a memory-safe alternative to the Go compiler.

## Pros
- **Strong compatibility evidence:** beta validation matches 13,700 errors, 12,998 `.types`/`.symbols`, 13,626 JS/declaration baselines, and source map records against Go and the canonical checker history; top-repo compatibility testing runs across 1,000 popular TS repos.
- **Performance focus:** `--fast` enables adaptive checker counts, lazy members, and extra caches; benchmarks publish wall-clock time and peak memory comparisons of tsrs and `tsrs --fast` against TypeScript 7.1 beta.
- **Mature engineering:** 2,070 commits, 586 merged PRs, 13 contributors, 8 releases; full comparison in CI, Fourslash gate, platform packages.
- **Easy adoption:** `pnpm add -D tsrs`, `pnpm exec tsrs --noEmit --fast`; npm packages install only the binary matching your OS/CPU.
- **WASM and API:** Node 22+/browser support via `@tsrs/wasm`; JavaScript API and `tsrs-lint` launcher.
- **Apache-2.0 and part of the oxc ecosystem; public roadmap and status log.**

## Cons
- **Not 100% compatible yet:** 0.22.0 is pinned to TypeScript 7.1 **beta**, with known gaps listed in `COMPATIBILITY.md`. Diagnostic diffs may surface across upgrades; "drop-in" is not fully guaranteed today.
- **`--fast` can change diagnostics:** may produce different diagnostics/exit codes from default mode and invalidate incremental caches; CI must be explicit about which mode runs.
- **Early release:** pre-1.0; API/CLI and performance characteristics may shift. Pin versions in production.
- **Coupled to TypeScript:** target version is beta; upstream changes require heavy port maintenance (a 112-commit upstream upgrade log). May not cover the entire TypeScript surface (e.g., some emit/LSP areas).
- **Platform limits:** native packages are restricted to specific OS/arch/libc combinations; WASM is single-threaded and targets WASI Preview 1.
- **Large (42 MB) and fast-moving repo:** 2k commits, rapid churn; contributing requires familiarity with the Go compiler and a heavy test harness.
- **Unverified benchmarks:** performance charts are the project's own benchmarks; measure on your own codebase before deciding.

## Repo health
- **Data as of 2026-12-22:** Stars: **3,794** · Forks: **98** · Open issues/PRs: **126** · Last commit: **2026-12-21** · Latest release: **v7.1.0** (2026-12-18) · Last push: 2026-12-22 · Archived: no
- Assessment (2026-12-22): **active** — Last commit 2026-12-21, last push 2026-12-22 and latest release v7.1.0 (2026-12-18) keep weekly release pace going.

## Best practices
- **Scenario:** Speed in CI → **How to use:** Run `tsrs --noEmit` first (default, matches TypeScript behavior), then measure time/memory with `--fast`; if diagnostic diffs appear, restrict `--fast` to safe projects and run the two modes in separate jobs.
- **Scenario:** Migration verification → **How to use:** Diff `tsc` and `tsrs` outputs on the same commit; normalize diagnostics with `--pretty false`; compare exit codes and error ordering.
- **Scenario:** Monorepo → **How to use:** Pin `--fast` and `TSRS_FAST=1`; keep incremental caches separate in CI (invalidated when switching modes); monitor memory limits.
- **Scenario:** Browser/WASM → **How to use:** Use the `tsc()` API via `@tsrs/wasm`; account for single-threaded execution and the WASI Preview 1 target.
- **Scenario:** Version management → **How to use:** Pin `tsrs` to an exact version; read `COMPATIBILITY.md` and release notes; re-run compatibility checks whenever the target TypeScript version changes.

**Worked example.** Keep a known type error. Match error code, location and exit status before timing both compilers. Skipped files can create misleading speedups.

Related source — [Cargo.toml](https://github.com/oxc-project/tsrs/blob/4e307f246f634e98c889986465310f01d170c760/Cargo.toml).

## Alternatives
- **TypeScript 7 / tsgo (Go)** — official fast compiler; serves as tsrs's reference and is more mature today.
- **TypeScript 5.x (JS)** — widest ecosystem and compatibility; slower and higher memory usage.
- **swc** — fast TS/JS transpilation; does not perform type checking.
- **esbuild** — very fast bundling/transpilation; no type checking.
- **oxlint** — oxc's linter; complementary rather than a type checker.
- **Bun/Deno built-in transpilers** — fast execution; still require `tsc` for deep type checking.

## Verdict summary
- ✅ **Use:** If you want to cut CI time/RAM in a large TS monorepo, are ready to test compatibility with TypeScript 7 beta, need TS compilation in WASM, or plan to contribute to the oxc/Rust ecosystem.
- ❌ **Skip:** If 100% production compatibility and a stable API are mandatory, diagnostic differences are unacceptable, you depend on older TypeScript versions, you cannot decide without independently verified benchmarks, or you auto-update without version pinning.
