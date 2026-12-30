# headerphant — C data structure exercises with predefined interfaces and memory tests

**Repo:** https://github.com/hoff-dot-world/headerphant · **Language:** C · **License:** MIT

## What does it do?
headerphant is a set of exercises where you write your own data structures while learning C. Header files say what functions must do; you fill them in. Modules include arrays, queues, linked lists, allocators and CSV. Tests check results and memory errors. With enough progress, you can compile a minesweeper-like terminal game from the parts.

## Use cases
- Learn memory ownership in C.
- Practice arrays, queues and lists for interviews.
- Find memory leaks with Valgrind.
- Build your own small C utility library.

## Pros
- **A difficulty table:** start with easy `arena.h` and move to advanced topics.
- **Tests measure finished work:** compilation alone is not enough.
- **Parts help each other:** one structure can support the next.
- **A game goal** and the MIT license.

## Cons
- **Not a ready library:** you must write empty functions before using them.
- **It may be hard for beginners:** pointers, Make and Valgrind are involved.
- **Valgrind can be difficult on Mac;** Linux or a container is easier.
- **Errors are overwritten:** check after each operation or lose the state.
- **Not an embedded systems course:** tests expect dynamic memory, and your first code should not go to production.

## Repo health
- **Data as of 2026-12-30:** Stars: **278** · Forks: **76** · Open issues/PRs: **2** · Last commit: [2026-12-22](https://github.com/hoff-dot-world/headerphant/commit/da15d8b716b7f7da81851699154eceb7301ac58b) · Latest release: none · Last push: 2026-12-22 · Archived: no · [GitHub](https://github.com/hoff-dot-world/headerphant)
- Assessment (2026-12-30): **teaching project** — opened on December 15, 2026, last changed December 22. Threads and Stack suggestions are waiting. The documentation was reviewed; exercises were not solved.

## Best practices
- **Scenario:** Starting → **How to use:** Write `arena.h` functions and do not move on until `./test.sh arena` passes.
- **Scenario:** Memory error → **How to use:** Fix Valgrind's first real error; those after it may share the cause.
- **Scenario:** Ownership → **How to use:** Write down who created the object and choose `free_self` accordingly.

## Alternatives
- **Exercism C** — If you want shorter exercises and mentors.
- **GLib** — If you want to use ready data structures rather than learn.
- **CS50** — If you will learn C from zero through video lessons.

## Verdict summary
- ✅ **Use:** If you want to learn C memory and data structures through mistakes and tests.
- ❌ **Skip:** If you want a safe library for production today or a very basic programming course.
