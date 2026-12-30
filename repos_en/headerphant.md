# headerphant — C data structure exercises with predefined interfaces and memory tests

**Repo:** https://github.com/hoff-dot-world/headerphant · **Language:** C · **License:** MIT

## What does it do?
headerphant is a set of exercises where you write your own data structures while learning C. Header files say what functions must do; you fill them in. Modules include arrays, queues, linked lists, allocators and CSV. Tests check results and memory errors. With enough progress, you can compile a minesweeper-like terminal game from the parts.

Each exercise begins with a header. It says what a function takes and does on failure, but the body is empty. After writing it, test only that part with a command such as `./test.sh arena`. Valgrind may still find lost memory after a pass, teaching the difference between a right answer and clean code.

The first file, `arena.h`, has an 80-line reference and is the easiest step. Networking and strings come last. The README calls both a nightmare, so you need not finish in list order; choose a part for your level.

## Use cases
- Learn memory ownership in C.
- Practice arrays, queues and lists for interviews.
- Find memory leaks with Valgrind.
- Build your own small C utility library.
- Do weekly work beside a university data structures course.
- Learn what sits below lists in Python or JavaScript.
- Refresh old C knowledge in small tested parts.

## Pros
- **A difficulty table:** start with easy `arena.h` and move to advanced topics.
- **Tests measure finished work:** compilation alone is not enough.
- **Parts help each other:** one structure can support the next.
- **A game goal** and the MIT license.
- **Line estimates guide you:** each part gives the rough size of a sample answer, helping you notice if a 130-line task became 900.
- **Ownership is clear:** use `*_pinit` for storage you provide and `*_init` when the library allocates it, a common C difficulty.
- **Empty values matter:** cleanup must work for `NULL` and zeroed objects, not only the normal case.
- **There is a visible goal:** finished parts build the game `potholez`, stronger motivation than only a green test line.

## Cons
- **Not a ready library:** you must write empty functions before using them.
- **It may be hard for beginners:** pointers, Make and Valgrind are involved.
- **Valgrind can be difficult on Mac;** Linux or a container is easier.
- **Errors are overwritten:** check after each operation or lose the state.
- **Not an embedded systems course:** tests expect dynamic memory, and your first code should not go to production.
- **Explanation may be short:** tests show a fault but do not teach pointers from the start. You may need a book or teacher.
- **There is no answer to view:** you see only its line count, so a person working alone may stay on one bug for days.
- **It teaches one style:** storing errors inside an object is not a rule in every C project; others use return codes.
- **Network tests depend on setup:** a busy port or firewall can make correct `socket.h` work fail.

## Repo health
- **Data as of 2026-12-30:** Stars: **278** · Forks: **76** · Open issues/PRs: **2** · Last commit: [2026-12-22](https://github.com/hoff-dot-world/headerphant/commit/da15d8b716b7f7da81851699154eceb7301ac58b) · Latest release: none · Last push: 2026-12-22 · Archived: no · [GitHub](https://github.com/hoff-dot-world/headerphant)
- Assessment (2026-12-30): **teaching project** — opened on December 15, 2026, last changed December 22. Threads and Stack suggestions are waiting. The documentation was reviewed; exercises were not solved.

## Best practices
- **Scenario:** Starting → **How to use:** Write `arena.h` functions and do not move on until `./test.sh arena` passes.
- **Scenario:** Memory error → **How to use:** Fix Valgrind's first real error; those after it may share the cause.
- **Scenario:** Ownership → **How to use:** Write down who created the object and choose `free_self` accordingly.
- **Scenario:** Weekly plan → **How to use:** Do arena and pool first, then fifo and linked list. Write at most one function a day and test it instead of filling a file overnight.
- **Scenario:** On paper → **How to use:** Draw memory as boxes before coding. Follow which box each pointer names after adding and removing.
- **Scenario:** Your own test → **How to use:** Add empty, one-item and full-capacity cases. Find where passing code still breaks.
- **Scenario:** Using AI → **How to use:** Ask it to explain Valgrind output, not write the answer. A complete solution skips the lesson.
- **Scenario:** On Mac → **How to use:** Mount the folder in a Linux container and run the same script. Keep compiler warnings on and compare AddressSanitizer.
- **Scenario:** Review → **How to use:** Open a finished module after a month. Find naming, overflow and half-finished setup errors yourself.

## Alternatives
- **Exercism C** — If you want shorter exercises and mentors.
- **GLib** — If you want to use ready data structures rather than learn.
- **CS50** — If you will learn C from zero through video lessons.
- **Build Your Own X** — If you want to write larger things such as a database, Git or shell.
- **Beej's Guide** — If you want guided C network programming.

## Verdict summary
- ✅ **Use:** If you want to learn C memory and data structures through mistakes and tests.
- ❌ **Skip:** If you want a safe library for production today or a very basic programming course.
