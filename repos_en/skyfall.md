# Skyfall — a desktop agent that reads a Mac screen locally and proposes the next action

**Repo:** https://github.com/PycKamil/skyfall · **Language:** Swift · **License:** MIT

## What does it do?
Skyfall matches spoken or typed requests to items on screen. Gemma plans the steps on your Mac. The agent asks permission before acting in an app for the first time.

Key bindings live in JSON while a helper script watches memory limits. The presence of a script does not imply every packaged session uses that limit. Check the launch path you actually use. Relevant files — [keymap.json](https://github.com/PycKamil/skyfall/blob/fb40d3ca6edafb5065503752a7f766ccd5384650/keymap.json) and [scripts/memguard.sh](https://github.com/PycKamil/skyfall/blob/fb40d3ca6edafb5065503752a7f766ccd5384650/scripts/memguard.sh).

**Repository layout.** Of 424 files in the [inspected Git tree](https://github.com/PycKamil/skyfall/tree/fb40d3ca6edafb5065503752a7f766ccd5384650), 8 sit at the root. Leading directories by file count include `swift/` (302), `bench/` (57) and `scripts/` (26). The most frequent extensions under `swift/` account for 275 `.swift`, 20 `.strings` and 2 `.c` files. 105 source files match test naming patterns, including [scripts/test_bench_compare.py](https://github.com/PycKamil/skyfall/blob/fb40d3ca6edafb5065503752a7f766ccd5384650/scripts/test_bench_compare.py) and [swift/Tests/SkyfallAppTests/CursorTests.swift](https://github.com/PycKamil/skyfall/blob/fb40d3ca6edafb5065503752a7f766ccd5384650/swift/Tests/SkyfallAppTests/CursorTests.swift). This counts files, not test cases or coverage. There are 3 GitHub Actions definitions. See [.github/workflows/ci.yml](https://github.com/PycKamil/skyfall/blob/fb40d3ca6edafb5065503752a7f766ccd5384650/.github/workflows/ci.yml) and [.github/workflows/release.yml](https://github.com/PycKamil/skyfall/blob/fb40d3ca6edafb5065503752a7f766ccd5384650/.github/workflows/release.yml) for triggers and runner environments.

Allow network and disk space for the 3.2 GB model download. Account for this once when estimating startup cost.

Check operating-system shortcut conflicts before editing mappings. Verify delivery before evaluating the local model's decision.

## Use cases
- Review the steps to create a Finder folder.
- Locate a control in a crowded window.
- Try voice commands without a cloud model.

## Pros
- Inference runs on device after the model download.
- Vision helps locate controls missing from the accessibility tree.
- Irreversible actions require confirmation and a global stop shortcut is available.

## Cons
- Requires Apple silicon and macOS 27 or later.
- Setup downloads a model of about 3.2 GB.
- The optional Parakeet voice model adds about 500 MB.
- The alpha can select the wrong screen element.

## Repo health
- **Data as of 2026-12-28:** Stars: **3,228** · Forks: **256** · Open issues/PRs: **42** · Last commit: [2026-12-28](https://github.com/PycKamil/skyfall/commit/1ad4f55f857daa96a5574798e670410ab648572b) · Latest release: [v0.4.0](https://github.com/PycKamil/skyfall/releases/tag/v0.4.0) (2026-12-25) · Last push: 2026-12-28 · Archived: no · [GitHub](https://github.com/PycKamil/skyfall)
- Assessment (2026-12-27): active alpha. The latest change concerns French command recognition.

**Development history.** The [30 commits examined on the default branch](https://github.com/PycKamil/skyfall/commits/fb40d3ca6edafb5065503752a7f766ccd5384650/) span 3 distinct dates from 2026-12-28 through 2026-12-30. Of these, 17 have multiple parents. This window stops at the latest 30 entries. It cannot establish release cadence for older versions.

- [2026-12-30 · a0fdd9d](https://github.com/PycKamil/skyfall/commit/a0fdd9da1257955202df6e114c9a75f4047a25eb) — 54 additions and 6 deletions across 3 files. The largest line changes were in `swift/Tests/SkyfallCoreTests/VisionCacheTests.swift` and `swift/Sources/SkyfallCore/ScreenText.swift`.

- [2026-12-29 · 192532b](https://github.com/PycKamil/skyfall/commit/192532b02b96f0057f197fbf694bd4b3ba7def21) — 4 additions and 2 deletions across 3 files. The largest line changes were in `swift/Sources/SkyfallL10n/Resources/ko.lproj/Settings.strings` and `swift/Sources/SkyfallL10n/Resources/zh-Hans.lproj/Settings.strings`.

- [2026-12-29 · 861b893](https://github.com/PycKamil/skyfall/commit/861b893b6565d876831e800712004705f009d074) — 188 additions and 26 deletions across 8 files. The largest line changes were in `swift/Sources/SkyfallSession/AgentRelay.swift` and `swift/Tests/SkyfallSessionTests/AgentTests.swift`.

## Best practices

**What happens when the screen changes?**

When Skyfall suggests a step, compare the current selection and foreground app with the earlier capture. Record observation, decision and action times independently. A list may begin with empty rows and gain a new first row after loading. The correct selection in the original image can be wrong in the final view. Define success by the expected content after the action rather than the initial row number.

Test the visible menu label verbatim, then describe its purpose. Different suggestions help separate visual recognition from language interpretation. Once model files are available, repeat offline and record which stages still require external services.

- **Scenario:** First task → **How to use:** Open an empty test directory in Finder and verify the new folder location before approval.
- **Scenario:** Voice input → **How to use:** Type a short request, then speak it and compare the proposed steps.
- **Scenario:** Wrong target → **How to use:** Test the stop shortcut on a practice task and halt if the wrong window is selected.

**Worked example.** Change only a note window's title and wait for a new suggestion. Then show different content under the same title. A stale suggestion warrants checking what screen region refreshed and when. Under memory pressure, distinguish first-response time from later suggestions. Reloading a model may dominate short everyday tasks.

**Scope.** We inspected [README.md](https://github.com/PycKamil/skyfall/blob/fb40d3ca6edafb5065503752a7f766ccd5384650/README.md) and the corresponding source tree on December 30, 2026. The worked example is a proposed evaluation. We did not run the project or measure performance. Additional documentation — [CHANGELOG.md](https://github.com/PycKamil/skyfall/blob/fb40d3ca6edafb5065503752a7f766ccd5384650/CHANGELOG.md), [CONTRIBUTING.md](https://github.com/PycKamil/skyfall/blob/fb40d3ca6edafb5065503752a7f766ccd5384650/CONTRIBUTING.md) and [SECURITY.md](https://github.com/PycKamil/skyfall/blob/fb40d3ca6edafb5065503752a7f766ccd5384650/SECURITY.md).

## Alternatives
Prefer a direct shortcut when available. Compare Hover on the same window and language, separating model startup from subsequent suggestions.

- **Hover** — for Intel Macs or an external model option.
- **macOS Shortcuts** — for routines with predefined steps.

## Verdict summary
- ✅ **Use:** If you can supervise an agent that interprets the screen locally on a compatible Mac.
- ❌ **Skip:** If you use an older Mac or need repeatable unattended automation.
