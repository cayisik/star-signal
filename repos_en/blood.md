# Blood — a programming language targeting native code and WebAssembly

**Repo:** https://github.com/anomalyco/blood · **Language:** C · **License:** MIT

## What does it do?
Blood checks memory ownership at compile time. Functions declare services such as the clock and file system so tests can swap in controlled implementations.

The targets document separates supported platforms from aliases. Two spellings need not imply different backends. The invariants document maps rules to their definitions, useful when reviewing a language extension. Relevant files — [docs/targets.md](https://github.com/anomalyco/blood/blob/fe57e413108e68fa00392980d12d3f9b0defc03b/docs/targets.md) and [docs/invariants.md](https://github.com/anomalyco/blood/blob/fe57e413108e68fa00392980d12d3f9b0defc03b/docs/invariants.md).

**Repository layout.** Of 8096 files in the [inspected Git tree](https://github.com/anomalyco/blood/tree/fe57e413108e68fa00392980d12d3f9b0defc03b), 15 sit at the root. Leading directories by file count include `pkg/` (2951), `compiler/` (2450) and `tools/` (733). The most frequent extensions under `pkg/` account for 2669 `.blood`, 132 `.md` and 52 `.h` files. 27 source files match test naming patterns, including [tools/query-arm64-test.sh](https://github.com/anomalyco/blood/blob/fe57e413108e68fa00392980d12d3f9b0defc03b/tools/query-arm64-test.sh) and [tools/release-readme-test.sh](https://github.com/anomalyco/blood/blob/fe57e413108e68fa00392980d12d3f9b0defc03b/tools/release-readme-test.sh). This counts files, not test cases or coverage. There are 17 GitHub Actions definitions. See [.github/workflows/ci.yml](https://github.com/anomalyco/blood/blob/fe57e413108e68fa00392980d12d3f9b0defc03b/.github/workflows/ci.yml) and [.github/workflows/nightly.yml](https://github.com/anomalyco/blood/blob/fe57e413108e68fa00392980d12d3f9b0defc03b/.github/workflows/nightly.yml) for triggers and runner environments.

In the racing requests example, separate the first response from the first successful one. Trace what happens to pending work when the first request returns an error.

Compare a missing parameter with an explicit zero. One may select a default page size while the other represents an invalid request.

## Use cases
- Build command-line tools.
- Try the same computation in a browser and on desktop.
- Test tasks that time out.

## Pros
- `blood check` reuses earlier results.
- Property-based tests shrink failing inputs.
- Tasks finish before their enclosing scope exits.

## Cons
- Backward compatibility is not guaranteed before 1.0.
- The ownership checker has known gaps.
- The project warns against production use of its unaudited TLS and cryptography code.

## Repo health
- **Data as of 2026-12-28:** Stars: **18,608** · Forks: **768** · Open issues/PRs: **3,651** · Last commit: [2026-12-28](https://github.com/anomalyco/blood/commit/339c55a01a3b1da9f54e72ed541ffbfc04a33a9f) · Latest release: [v0.0.25](https://github.com/anomalyco/blood/releases/tag/v0.0.25) (2026-12-27) · Last push: 2026-12-28 · Archived: no · [GitHub](https://github.com/anomalyco/blood)
- Assessment (2026-12-27): active, early pre-alpha. Pin the compiler version.

**Development history.** The [30 commits examined on the default branch](https://github.com/anomalyco/blood/commits/fe57e413108e68fa00392980d12d3f9b0defc03b/) fall on a single date, 2026-12-30. Of these, 0 have multiple parents. Initial upload fixes are a weak predictor of future response times.

- [2026-12-30 · fe57e41](https://github.com/anomalyco/blood/commit/fe57e413108e68fa00392980d12d3f9b0defc03b) — 277 additions and 254 deletions across 7 files. The largest line changes were in `pkg/trie/radix_tests.blood` and `pkg/trie/radix.blood`.

- [2026-12-30 · 520e7e4](https://github.com/anomalyco/blood/commit/520e7e4f7fc1d6682c532f8a6bb3399dbdeed0a1) — 112 additions and 165 deletions across 1 file. Files touched — `apps/bdev/docs_gate_tests.blood`.

- [2026-12-30 · 24643f2](https://github.com/anomalyco/blood/commit/24643f2ca2c23fb6426617b330bf17c804c16783) — 108 additions and 188 deletions across 1 file. Files touched — `pkg/regex/re2_vectors_tests.blood`.

## Best practices

**How to check language behavior**

For Blood, specify the expected service status and JSON fields in advance, including how missing values differ from explicit nulls. Set up three columns for a sample program. Record the expected source-level value, conditions under which the program is accepted and observed runtime output. Leave the last column empty when the program is rejected before execution. Mixing rejection with a wrong runtime value obscures which layer needs inspection.

Give concurrent service requests distinct short and long payloads. Reverse completion order and verify each caller receives its own result. In a controlled unit test, use invalid data for one request and observe the other. Match logs by request identifier before ordering them by time.

- **Scenario:** Expiry test → **How to use:** Replace the clock with a fake and test the last valid second.
- **Scenario:** Parser → **How to use:** Round-trip generated inputs and save the smallest failing case.
- **Scenario:** Timing → **How to use:** Change one line and compare initial and repeat check times.

**Worked example.** Use ten records and pages of five in a pagination example. Mark what makes the client ask for a third page after two full ones. Reduce the count to nine. A short final page and an exact boundary exercise different branches. When comparing native and WebAssembly targets, distinguish language results from the input and output facilities of the host.

**Scope.** We inspected [README.md](https://github.com/anomalyco/blood/blob/fe57e413108e68fa00392980d12d3f9b0defc03b/README.md) and the corresponding source tree on December 30, 2026. The worked example is a proposed evaluation. We did not run the project or measure performance. Additional documentation — [.github/SECURITY.md](https://github.com/anomalyco/blood/blob/fe57e413108e68fa00392980d12d3f9b0defc03b/.github/SECURITY.md) and [CONTRIBUTING.md](https://github.com/anomalyco/blood/blob/fe57e413108e68fa00392980d12d3f9b0defc03b/CONTRIBUTING.md).

## Alternatives
Compare error returns and deployment artifacts on one endpoint first. Existing Rust or Go tooling has value. Include debugger and packaging investigation in the cost of adopting Blood.

- **Rust** — for ownership checks with a stable toolchain.
- **Go** — for network services with garbage collection.

## Verdict summary
- ✅ **Use:** If you want to explore a new language’s testing tools in a small prototype.
- ❌ **Skip:** If production requires a stable API or audited TLS.
