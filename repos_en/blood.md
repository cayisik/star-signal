# Blood — a programming language targeting native code and WebAssembly

**Repo:** https://github.com/anomalyco/blood · **Language:** C · **License:** MIT

## What does it do?
Blood checks memory ownership at compile time. Functions declare services such as the clock and file system so tests can swap in controlled implementations.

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

## Best practices
- **Scenario:** Expiry test → **How to use:** Replace the clock with a fake and test the last valid second.
- **Scenario:** Parser → **How to use:** Round-trip generated inputs and save the smallest failing case.
- **Scenario:** Timing → **How to use:** Change one line and compare initial and repeat check times.

## Alternatives
- **Rust** — for ownership checks with a stable toolchain.
- **Go** — for network services with garbage collection.

## Verdict summary
- ✅ **Use:** If you want to explore a new language’s testing tools in a small prototype.
- ❌ **Skip:** If production requires a stable API or audited TLS.
