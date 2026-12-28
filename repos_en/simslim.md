# simslim — a macOS tool that disables unnecessary background services to run more iOS/tvOS/watchOS/visionOS simulators on one Mac

**Repo:** https://github.com/MobAI-App/simslim · **Language:** Go (+ SwiftUI desktop app) · **License:** MIT

## What does it do?
A freshly booted iOS simulator spawns ~180 background services such as Siri, Spotlight indexing, photo analysis, and iCloud sync, consuming ~4 GB of memory on its own. simslim writes persistent `disable` entries into the simulator's own launchd database to turn off selected services, cutting memory usage roughly to a quarter (4.0 GB → 0.9 GB, 258 → 70 processes). It never touches the host Mac itself—only the target simulator—and restores stock behavior via `simslim off`.

## Use cases
- iOS/tvOS/watchOS/visionOS development keeping many simulators open on a single Mac (12–19 simulators reported on a 16 GB machine).
- Agent-driven development/testing workflows assigning one simulator per agent (e.g., Claude Code + MobAI).
- Parallel UI test workers in CI and `xcodebuild` parallel-testing clones.
- Increasing simulator capacity or easing memory pressure on low-RAM Macs.
- Simulator management: `clone`, `repair-clone`, `rename`, `erase`, `delete`, and disk analysis/cleanup.
- Embedding in your own tooling: the repo root can be imported as a zero-dependency Go library.

## Pros
- Measurable gains verified by independent benchmarks as well: DraftVM measured 3.8 GB → 1.1 GB on iOS 26.5 and 12.9 GB → 3.5 GB on iOS 27.0; you can verify the savings yourself with `simslim measure`.
- Persistent and reversible: `disable` entries live in the simulator's own launchd store and survive reboots; `off` reverts to stock with a single command.
- Allowlist approach: only touches daemons known to be safe; required capabilities stay enabled via `--except`/`--keep`.
- Safety nets: `doctor` (are the features your tests need running?), `verify` (is the profile fully applied?), `--json`, and profiles (`ci.json`/`dev.json`).
- `watch` mode keeps newly booted simulators and parallel-testing clones slim from first boot.
- MIT license, active maintenance (last commit 2026-11-30, v0.15.0), and Homebrew installation (`brew install mobai-app/tap/simslim`).

## Cons
- macOS only: requires Xcode and simulator runtimes; does not run on Linux/Windows CI.
- Features it disables genuinely break: push (`apsd`), StoreKit (`storekitd`), universal links (`swcd`), Spotlight search, iCloud, HealthKit, and Contacts/Photos/Calendar pickers. Payment sheet issues with `--except store` have occurred previously (#21, #26).
- On runtimes older than iOS 18.5, disable entries are lost on reboot; `--no-reboot` is required to reapply after each boot.
- The initial slimming pass requires a reboot (or at least one boot cycle); on slow shared CI runners, the 10-minute default deadline can fail with `context deadline exceeded` (requires `--boot-timeout`).
- On macOS 27.2 / Xcode 27.2 hosts, when the dyld shared cache isn't shared, per-simulator memory can balloon up to 4x (open issue #73); iOS 27 runtimes are already much heavier with a slim baseline of ~2.3–3.5 GB.
- Young project (launched July 2026): CLI/API is evolving rapidly, Xcode/simulator updates can introduce breakage, and the documented recovery for an intermediate state after an interrupted run is `off` + retry.

## Repo health
- **Data as of 2026-12-22:** Stars: **5,103** · Forks: **199** · Open issues/PRs: **1** · Last commit: **2026-12-18** · Latest release: **v0.18.0** (2026-12-18) · Last push: 2026-12-18 · Archived: no
- Assessment (2026-12-22): **active** — Last commit 2026-12-18 and v0.18.0 released the same day; regular release pace continues with 1 open issue.

## Best practices
- **Scenario:** Spinning up 10 simulators per CI job → **How to use:** Slim once and cache the simulator (maintainer recommendation; `mobai-ci sim prepare`), booting from cache instead of slimming from scratch on every run.
- **Scenario:** A suite testing push/StoreKit/universal links → **How to use:** Use `--except store,web` (or `--keep com.apple.apsd`), and run `simslim doctor <udid> --requires push,storekit,universal-links` as a preflight check at the start of the job.
- **Scenario:** Parallel UI tests (`xcodebuild ... -parallel-testing-enabled YES`) → **How to use:** Start `simslim watch --except web,store &` before the test run; clones are slimmed as they spin up, then Ctrl-C when done.
- **Scenario:** Reproducible team setup → **How to use:** Keep `ci.json`/`dev.json` profiles in the repo, apply with `simslim on <udid> --profile ci.json`, and auto-heal drift with `simslim verify <udid> --profile ci.json || simslim on ...`.
- **Scenario:** Testing a single feature like payments or the Photos picker → **How to use:** If you want to avoid a reboot, temporarily re-enable with `simslim enable <udid> icloud,photos`, then `simslim disable` afterward; add `--save dev.json` if you want it persisted.
- **Scenario:** Planning memory budgets → **How to use:** Trust `simslim measure <udid>` output on your own machine rather than the README table; pin the host macOS/Xcode version (iOS 26 is preferred; iOS 27 can range between 3–13 GB).

## Alternatives
- **xcrun simctl (stock tooling)** — If you don't want to install another tool and reducing your simulator count is acceptable; it cannot disable services, so it won't yield the same savings.
- **Beefier hardware / larger hosted CI runners** — If you'd rather solve memory constraints directly with money; unlike simslim, it doesn't lower per-simulator cost, it only raises the ceiling.
- **Cloud device farms (BrowserStack, Sauce Labs, Firebase Test Lab, etc.)** — If you need a real-device matrix or fully managed infrastructure; you give up local Mac speed and control.
- **mobai-ci (same team)** — If you want a ready-made simulator preparation step on GitHub Actions; a complementary layer that wraps simslim, not an alternative.

## Verdict summary
- ✅ **Use:** If you run many simulators concurrently on a Mac (agents, parallel UI tests, CI) and your tests do not depend on the disabled services.
- ❌ **Skip:** If you are testing full system behavior in the simulator such as push/StoreKit/iCloud/HealthKit, targeting Linux/Windows, or tightly managing iOS 27 memory budgets on a macOS 27 / Xcode 27 host (read issue #73 first).
