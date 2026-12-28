# headerphant — C data structure exercises with predefined interfaces and memory tests

**Repo:** https://github.com/hoff-dot-world/headerphant · **Language:** C · **License:** MIT

## What does it do?
Header files specify how to call each function. You supply the implementation and tests check both results and memory use.

## Use cases
- Write an arena allocator.
- Build a circular queue.
- Practice growing a dynamic array.
- Exercise utilities in the potholez terminal game.

## Pros
- A difficulty table helps you pick a starting point.
- Each module can be tested separately.
- Leaks fail the test run.
- Benchmarks use shared workloads.

## Cons
- Completing the implementations takes time.
- Tests require Make, a C compiler and Valgrind.
- Required dynamic allocation limits relevance to some embedded targets.
- Another operation can overwrite the previous error state.

## Repo health
- **Data as of 2026-12-28:** Stars: **265** · Forks: **73** · Open issues/PRs: **2** · Last commit: [2026-12-22](https://github.com/hoff-dot-world/headerphant/commit/da15d8b716b7f7da81851699154eceb7301ac58b) · Latest release: none · Last push: 2026-12-22 · Archived: no · [GitHub](https://github.com/hoff-dot-world/headerphant)
- Assessment (2026-12-28): Active, with recent work to reduce implementation assumptions in tests.

## Best practices
- **Scenario:** First module → **How to use:** Start with arena.h and check it with `./test.sh arena`.
- **Scenario:** Debugging → **How to use:** Read err immediately after each operation.
- **Scenario:** Ownership → **How to use:** Keep free_self false for caller-provided storage.

## Alternatives
- **Exercism C** — for short standalone exercises.
- **GLib** — for ready-made collections in applications.

## Verdict summary
- ✅ **Use:** If you want to learn C memory ownership by implementing data structures.
- ❌ **Skip:** If you need a library ready for production.
