# fibmalloc — C++23 allocator with per-worker memory budgets

**Repo:** https://github.com/rfgplk/fibmalloc · **Language:** C++ · **License:** MIT

## What does it do?
fibmalloc is a memory allocator: the part of a C or C++ program that requests and returns memory. The system `malloc` normally does this. fibmalloc replaces it and aims to reduce waiting in multithreaded programs. It is written in C++23 and consists only of header files.

Small requests go into rows of equal boxes. A map marks empty boxes and the last-used size has a short path. Page-sized requests come from a tree divided by Fibonacci numbers, giving the project its name. Very large blocks are separate and may be kept for reuse.

Each thread has its own area and budget. When another thread returns memory, it first enters a small inbox. That inbox filling under load causes the slowdown in the open report. Look at your thread pattern, not only average speed.

## Use cases
- Measure allocation time in a server program.
- Compare allocators in a game or simulation.
- Add it to a C++23 project as headers.
- Study allocator design from source.
- Learn whether memory causes sudden frame spikes in a game engine.
- Try Doctor mode on a program with a memory fault.
- See middle and slowest times separately for different sizes.

## Pros
- **Easy to add:** it joins a project through headers alone.
- **Three target systems:** Linux, FreeBSD and NetBSD are supported.
- **Open license:** MIT also allows commercial use.
- **Detailed feedback exists:** outside tests point to the lines behind each problem.
- **The slow edge is measured:** results include the slowest one in a thousand, where stutter in games and servers often hides.
- **Fault tools are included:** leak reports, invalid-free warnings, guard pages and edge marks are available.
- **Safety is optional:** clear or poison returned memory and choose your balance between speed and protection.
- **An older interface remains:** code using the developer's abcmalloc can try the move without renaming calls.

## Cons
- **There is no Windows support;** check your target system first.
- **It can slow down across threads:** many frees from another thread wait on the owner's lock ([#11](https://github.com/rfgplk/fibmalloc/issues/11)).
- **Extra cost on ARM servers:** the default memory retention setting was found expensive on AArch64 (#12).
- **Repeated system calls for large blocks** are an open item (#7); padding on aligned requests is also reported (#8).
- **The speed table uses an old processor:** measurements ran on an i7-5960X, so your results may differ.
- **The guide is very long:** 79,000 characters mix settings, measurements and internals, making first choices hard to find.
- **Budgets can be wrong:** memory per thread is predictable but may sit unused when many threads are quiet.
- **One developer owns a special core:** it builds on their micron library, so few people may know how to help.

## Repo health
- **Data as of 2026-12-30:** Stars: **207** · Forks: **4** · Open issues/PRs: **4** · Last commit: [2026-12-27](https://github.com/rfgplk/fibmalloc/commit/81c68b09d8cf5b0ef3140cc74fd08b2eb0a80aa1) · Latest release: [v1.1.1](https://github.com/rfgplk/fibmalloc/releases/tag/v1.1.1) (2026-12-26) · Last push: 2026-12-27 · Archived: no · [GitHub](https://github.com/rfgplk/fibmalloc)
- Assessment (2026-12-30): **active** — opened on December 15, 2026, last changed on December 27. The documentation and items were reviewed; no build or speed test was run.

## Best practices
- **Scenario:** First trial → **How to use:** Run the same program five times each with the system allocator and fibmalloc, then compare median time.
- **Scenario:** Many threads → **How to use:** Write a separate test that allocates in one thread and frees in another.
- **Scenario:** Live system → **How to use:** Measure peak memory and long runs as well as speed.
- **Scenario:** Profiling → **How to use:** Use `perf` to find time spent allocating. If it is two percent, users will not notice another allocator.
- **Scenario:** Settings → **How to use:** Keep defaults for the first measurement. Then change only thread budget and record memory with slowest time.
- **Scenario:** Finding bugs → **How to use:** Enable Doctor only in development. Remember that recorded events change speed.
- **Scenario:** ARM → **How to use:** Test two values for the retention setting in #12 on your machine. Do not move the best x86 number to a server.
- **Scenario:** Going back → **How to use:** Put the allocator behind a build option and keep another binary ready if live memory grows.

## Alternatives
- **mimalloc** — If you want wider system support, including Windows, and more mature use.
- **jemalloc** — If long-running servers need detailed memory profiles.
- **System malloc** — If measurement does not show allocation as a bottleneck.
- **snmalloc** — If memory is often allocated in one thread and released in another.
- **tcmalloc** — If large servers need detailed profiles and broad use.

## Verdict summary
- ✅ **Use:** If you use C++23 on Linux or BSD and can compare it with your own workload.
- ❌ **Skip:** If you need Windows or would put a young allocator into a live system without measuring.
