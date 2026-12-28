# fibmalloc — C++23 allocator with per-worker memory budgets

**Repo:** https://github.com/rfgplk/fibmalloc · **Language:** C++ · **License:** MIT

## What does it do?
Small objects share runs of equal-sized slots that can be reused. For page requests, the allocator splits blocks along Fibonacci boundaries and merges free siblings.

## Use cases
- Temporary game objects
- Server request buffers
- Fixed budgets for compute workers
- Producer-to-consumer memory handoff

## Pros
- Header-only integration.
- Bitmaps identify vacant slots.
- A queue handles frees from other threads.
- Optional counters track grants and releases.

## Cons
- Requires C++23.
- Documented targets cover Linux, FreeBSD and NetBSD.
- Prefaulting adds startup work.
- Reusing a larger slot can waste space.

## Repo health
- **Data as of 2026-12-28:** Stars: **205** · Forks: **4** · Open issues/PRs: **4** · Last commit: [2026-12-27](https://github.com/rfgplk/fibmalloc/commit/81c68b09d8cf5b0ef3140cc74fd08b2eb0a80aa1) · Latest release: [v1.1.1](https://github.com/rfgplk/fibmalloc/releases/tag/v1.1.1) (2026-12-26) · Last push: 2026-12-27 · Archived: no · [GitHub](https://github.com/rfgplk/fibmalloc)
- Assessment (2026-12-28): Active. Latency gains depend on workload.

## Best practices
- **Scenario:** Games → **How to use:** Compare p99 frame times.
- **Scenario:** Capacity → **How to use:** Size slot pools from an observed object histogram.
- **Scenario:** Servers → **How to use:** Include cross-thread buffer frees in load tests.

## Alternatives
- **mimalloc** — for Windows support.
- **jemalloc** — for detailed heap profiling.

## Verdict summary
- ✅ **Use:** When you can estimate demand per worker.
- ❌ **Skip:** If you need an older compiler or primarily target Windows.
