# rust-anything — migration verification tool that records an existing app's behavior and compares a Rust port against the same calls

**Repo:** https://github.com/erkamyaman/rust-anything · **Language:** Rust · **License:** MIT

## What does it do?
`rust-anything` records what a legacy program (TypeScript/JS, Python, Go, Ruby, Java, C, C#, PHP, Kotlin, PowerShell, Swift) returns or throws for real inputs (`record`). You or your coding agent write the Rust port; the tool replays the same recording against both sides to show differences (`diff`), then runs a `gate` checking formatting, compiler warnings, tests, and known exceptions. The goal isn't code translation, but backing "does the behavior match?" with measurable evidence; callers then switch to Rust via `enable`, or fall back to the legacy code via `disable` if anything goes wrong.

## Use cases
- Incrementally moving only a hot function or module in a large JS/TS, Python, or Go codebase to Rust
- Giving a coding agent (Claude Code, Codex, etc.) an auditable porting task under a "don't deviate from the recording" rule
- Measuring whether a port actually speeds things up: `worth-it` ceiling, `bench` bridge overhead, `profile` hotspots
- Gradual CLI/server-level migration: recording HTTP traffic and side effects with `app capture`/`record` and monitoring match vs. fallback rates with `app replay`
- CI checks for "is the recording still valid?" and "is the port still compatible?" (`diff`, `gate`, `drift`)
- Wiring an agent into the record-replay loop via the local MCP server and agent setup (`setup`, `mcp`)

## Pros
- Measurement-driven approach: record, diff, gate, and rollback switch in one flow; turns "I ported it" into a testable claim
- Agent optional: recording and verification work manually too; runs locally with no account or telemetry
- Wide language coverage in one repo, distributed via npm/Homebrew/Scoop/Debian/Nix alongside Cargo
- MIT license: the ports and generated code produced in your repo belong to you
- Tight feedback loop: very frequent releases and bug fixes; `selftest` lets you verify whether it catches broken ports
- Transparency-oriented documentation: `docs/STATUS.md` separates Verified vs. Tested and includes a "what it cannot catch" section

## Cons
- Very young (launched November 16, 2026) and fast-moving: v1 to v6.3.0 in roughly 5 weeks; CLI flags and settings can change across versions
- Detection power is bounded by recording coverage: in an independent mutation test (v5.1.0, `vercel/ms` port), 17 of 88 behavior-changing edits passed three rounds of `gate`; "green gate" ≠ "correct"
- Recording is limited to JSON-shaped inputs: object parameters like `random.Random` cannot be recorded at all; in community reports, a port that matched 177/177 crashed on its first real-app call with `unsupported argument type`
- Commercial/product tier attached: alongside the free CLI, there is a paid "Pro" tier (speedup range, token cost, 52 migration skills), a separate Mac app (Rustify), and consulting; sponsor blocks lengthen the README
- Recording executes the original's real code: `--sandbox` uses `sandbox-exec` on macOS and bubblewrap on Linux with no memory limit; per the docs, the Linux path is untested and Windows is unsupported
- Uneven language support: several languages are only at "Tested" (fixture) level, and shadow/similar flows aren't available in every language; since Rust's `regex` lacks lookaround/backreferences, such ports can diverge outside recorded cases
- High stars ≠ widespread usage: community comments note stars mostly reflect "the right idea," while real-world adoption is still limited early on

## Repo health
- **Data as of 2026-12-22:** Stars: **17,933** · Forks: **1,511** · Open issues/PRs: **22** · Last commit: **2026-12-21** · Latest release: **v6.3.0** (2026-12-18) · Last push: 2026-12-21 · Archived: no
- Assessment (2026-12-22): **active** — Last commit 2026-12-21, latest release v6.3.0 (2026-12-18), last push 2026-12-21; opened on 16 November 2026, the project reached 17,933 stars and open issues/PRs dropped from 63 to 22.

## Best practices
- **Scenario:** Safely porting a single slow function → first measure the ceiling with `worth-it . -- <command>`, pick candidates with `analyze`, include samples captured from real callers with `record --inputs` (synthetic JSON inputs alone fall short), then run `diff`/`gate`.
- **Scenario:** Having an agent write the port → connect the agent via `setup`; after the agent finishes, inspect the "accepted diffs / known errors / skipped inputs" lines in `gate` output by eye and approve `known-diffs.jsonl` exceptions one by one.
- **Scenario:** Function with object parameters or randomness → don't try to record it directly; write a thin adapter and record the intended narrow interface, or exclude that unit from porting scope.
- **Scenario:** Performance expectations → check bridge overhead with `bench`; if per-call FFI overhead eats the speedup on a small function (under `1.0x`), port a larger unit (enclosing the loop).
- **Scenario:** Safe recording → open the repo in a temporary copy or container, use `--sandbox`, never run `--save-cases` with sensitive data, and point at a test database rather than production.

## Alternatives
- **Hand-written PyO3 + maturin / napi-rs / C FFI** — fewer dependencies if you only need a single boundary and don't want record-replay infrastructure
- **Cython / Numba** — if the gains stay within Python and writing Rust isn't worth it
- **Direct code-rewriting/transpilation tools** — tools that translate language syntax (e.g., ts2rust-style generators) can be more direct in small projects with existing tests; behavioral verification still falls on you
- **Your own golden-file/regression tests + `cargo test`** — if the team already has thorough integration tests and doesn't want to learn a new tool; `rust-anything`'s recording layers on top of those tests
- **Profilers alone (`perf`, `py-spy`, `Clinic.js`)** — if you only want to answer "will it speed up?" without porting

## Verdict summary
- ✅ **Use:** You're incrementally porting a measured bottleneck to Rust, can collect real caller inputs, and want a team gate proving behavioral parity for agent-written code—especially for unit-level ports in JS/TS/Python/Go/Ruby/Java.
- ❌ **Skip:** You'd rely solely on a "green gate" for a production-critical migration; your codebase has object/IO/randomness-heavy interfaces with few recordable inputs; you need a stable CLI contract and long-term support history; you need guaranteed Linux sandbox or Windows support today; you want nothing to do with a commercial upper tier.
