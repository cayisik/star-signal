# fibmalloc — C++23 allocator with per-worker memory budgets

**Repo:** https://github.com/rfgplk/fibmalloc · **Language:** C++ · **License:** MIT

## What does it do?
fibmalloc is a memory allocator: the part of a C or C++ program that requests and returns memory. The system `malloc` normally does this. fibmalloc replaces it and aims to reduce waiting in multithreaded programs. It is written in C++23 and consists only of header files.

## Use cases
- Measure allocation time in a server program.
- Compare allocators in a game or simulation.
- Add it to a C++23 project as headers.
- Study allocator design from source.

## Pros
- **Easy to add:** it joins a project through headers alone.
- **Three target systems:** Linux, FreeBSD and NetBSD are supported.
- **Open license:** MIT also allows commercial use.
- **Detailed feedback exists:** outside tests point to the lines behind each problem.

## Cons
- **There is no Windows support;** check your target system first.
- **It can slow down across threads:** many frees from another thread wait on the owner's lock ([#11](https://github.com/rfgplk/fibmalloc/issues/11)).
- **Extra cost on ARM servers:** the default memory retention setting was found expensive on AArch64 (#12).
- **Repeated system calls for large blocks** are an open item (#7); padding on aligned requests is also reported (#8).
- **The speed table uses an old processor:** measurements ran on an i7-5960X, so your results may differ.

## Repo health
- **Data as of 2026-12-30:** Stars: **207** · Forks: **4** · Open issues/PRs: **4** · Last commit: [2026-12-27](https://github.com/rfgplk/fibmalloc/commit/81c68b09d8cf5b0ef3140cc74fd08b2eb0a80aa1) · Latest release: [v1.1.1](https://github.com/rfgplk/fibmalloc/releases/tag/v1.1.1) (2026-12-26) · Last push: 2026-12-27 · Archived: no · [GitHub](https://github.com/rfgplk/fibmalloc)
- Assessment (2026-12-30): **active** — opened on December 15, 2026, last changed on December 27. The documentation and items were reviewed; no build or speed test was run.

## Best practices
- **Scenario:** First trial → **How to use:** Run the same program five times each with the system allocator and fibmalloc, then compare median time.
- **Scenario:** Many threads → **How to use:** Write a separate test that allocates in one thread and frees in another.
- **Scenario:** Live system → **How to use:** Measure peak memory and long runs as well as speed.

## Alternatives
- **mimalloc** — If you want wider system support, including Windows, and more mature use.
- **jemalloc** — If long-running servers need detailed memory profiles.
- **System malloc** — If measurement does not show allocation as a bottleneck.

## Verdict summary
- ✅ **Use:** If you use C++23 on Linux or BSD and can compare it with your own workload.
- ❌ **Skip:** If you need Windows or would put a young allocator into a live system without measuring.
