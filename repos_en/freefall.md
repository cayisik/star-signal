# freefall — A voice agent that acts on your desktop using screen context

**Repo:** https://github.com/walidboulanouar/freefall · **Language:** Python · **License:** MIT

## What does it do?
Freefall watches screen changes and translates requests into clicks, typing or scrolling. Hold Control and Space to speak in the Mac app.

The benchmark compares planners on fixtures. Action tests also check which keys are released after a failed chord. A sound plan and clean keyboard state after interruption require different tests. Relevant files — [BENCHMARKS.md](https://github.com/walidboulanouar/freefall/blob/548a00995765f6f5c8c3d8b6a3b9ddf98026ba88/BENCHMARKS.md) and [tests/test_act.py](https://github.com/walidboulanouar/freefall/blob/548a00995765f6f5c8c3d8b6a3b9ddf98026ba88/tests/test_act.py).

**Setup.** See [pyproject.toml](https://github.com/walidboulanouar/freefall/blob/548a00995765f6f5c8c3d8b6a3b9ddf98026ba88/pyproject.toml) for the declared environment. Version constraint — `Python >=3.11`. The dependency list includes `mcp`, `pywin32`, `annotated-types`, `attrs` and `cffi`.

**Repository layout.** Of 1737 files in the [inspected Git tree](https://github.com/walidboulanouar/freefall/tree/548a00995765f6f5c8c3d8b6a3b9ddf98026ba88), 10 sit at the root. Leading directories by file count include `tests/` (972), `app/` (325) and `src/` (152). The most frequent extensions under `tests/` account for 557 `.py`, 350 `.json` and 33 `.html` files. 775 source files match test naming patterns, including [tests/waits.py](https://github.com/walidboulanouar/freefall/blob/548a00995765f6f5c8c3d8b6a3b9ddf98026ba88/tests/waits.py) and [tests/conftest.py](https://github.com/walidboulanouar/freefall/blob/548a00995765f6f5c8c3d8b6a3b9ddf98026ba88/tests/conftest.py). This counts files, not test cases or coverage. There are 5 GitHub Actions definitions. See [.github/workflows/ci.yml](https://github.com/walidboulanouar/freefall/blob/548a00995765f6f5c8c3d8b6a3b9ddf98026ba88/.github/workflows/ci.yml) and [.github/workflows/codeql.yml](https://github.com/walidboulanouar/freefall/blob/548a00995765f6f5c8c3d8b6a3b9ddf98026ba88/.github/workflows/codeql.yml) for triggers and runner environments.

When assessing reduced action counts, check model caching. Repeated requests on one screen and tasks starting in different apps can reuse different amounts of state.

A repeated launch can open a second window. Check window reuse and preservation of the original draft.

## Use cases
- Scroll through a document by voice.
- Switch browser tabs.
- Draft text in a form.
- Identify where an action slows down.

## Pros
- Simple commands bypass model inference.
- Local Whisper can process audio on the Mac.
- Private mode restricts capture to one app.
- Pressing Esc twice stops actions.

## Cons
- A hosted model may receive screen contents.
- Local transcription alone does not keep planning local.
- A focus change can redirect typing to the wrong field.
- Live mode can drop audio on a slow connection.

## Repo health
- **Data as of 2026-12-28:** Stars: **45,975** · Forks: **7,531** · Open issues/PRs: **2,562** · Last commit: [2026-12-27](https://github.com/walidboulanouar/freefall/commit/9c899c04a16f013cac4e5ec325580dcf4c4253e4) · Latest release: [v0.3.2](https://github.com/walidboulanouar/freefall/releases/tag/v0.3.2) (2026-12-26) · Last push: 2026-12-28 · Archived: no · [GitHub](https://github.com/walidboulanouar/freefall)
- Assessment (2026-12-28): active. Focus problems have been reported.

**Development history.** The [30 commits examined on the default branch](https://github.com/walidboulanouar/freefall/commits/548a00995765f6f5c8c3d8b6a3b9ddf98026ba88/) span 6 distinct dates from 2026-12-25 through 2026-12-30. Of these, 3 have multiple parents. This window stops at the latest 30 entries. It cannot establish release cadence for older versions.

- [2026-12-30 · 548a009](https://github.com/walidboulanouar/freefall/commit/548a00995765f6f5c8c3d8b6a3b9ddf98026ba88) — 14484 additions and 549 deletions across 192 files. The largest line changes were in `tests/test_kv_cache_and_ax_diff.py` and `tests/test_navigation_and_save.py`.

- [2026-12-29 · a8736be](https://github.com/walidboulanouar/freefall/commit/a8736beca0d2d4df174b64be39eb5420415d6919) — 160 additions and 20 deletions across 13 files. The largest line changes were in `tests/test_doctor_data_folder.py` and `tests/test_brain.py`.

- [2026-12-29 · 0190d87](https://github.com/walidboulanouar/freefall/commit/0190d87f8503d3372f59c4e2fd270655caf0fc03) — 3608 additions and 171 deletions across 23 files. The largest line changes were in `tests/test_issue_2595_element_type.py` and `src/freefall/brain/loop.py`.

## Best practices

**What happens when the screen changes?**

In Freefall, separate the moment speech begins from the first desktop click. Record observation, decision and action times independently. A list may begin with empty rows and gain a new first row after loading. The correct selection in the original image can be wrong in the final view. Define success by the expected content after the action rather than the initial row number.

Observe the interval between saying stop and the final mouse event. Use two distant targets on a blank canvas and intervene after reaching the first. Distinguish recognition, cancellation and pending input. Record the OS because Windows and Linux packages are marked as previews.

- **Scenario:** First trial → **How to use:** Check proposed targets in Dry-run mode.
- **Scenario:** Email → **How to use:** Open a blank draft and verify the recipient before approving a send.
- **Scenario:** Latency → **How to use:** Compare inference and app response times with freefall replay.

**Worked example.** Start with one visible window and an empty note. Put an unrelated document in front of it on the second attempt. Record when whole-screen permission is requested and where the task stops if declined. A success percentage hides this distinction. Include the cost of wider visual access in your decision when a simple command needs more screen context than expected.

**Scope.** We inspected [README.md](https://github.com/walidboulanouar/freefall/blob/548a00995765f6f5c8c3d8b6a3b9ddf98026ba88/README.md) and the corresponding source tree on December 30, 2026. The worked example is a proposed evaluation. We did not run the project or measure performance. Additional documentation — [CONTRIBUTING.md](https://github.com/walidboulanouar/freefall/blob/548a00995765f6f5c8c3d8b6a3b9ddf98026ba88/CONTRIBUTING.md) and [SECURITY.md](https://github.com/walidboulanouar/freefall/blob/548a00995765f6f5c8c3d8b6a3b9ddf98026ba88/SECURITY.md).

## Alternatives

- **[airglide](https://star-signal.winternai.workers.dev/en/repos/airglide/)** — A desktop assistant that controls apps by voice or text.
- **[opendive](https://star-signal.winternai.workers.dev/en/repos/opendive/)** — A desktop agent that works across apps by voice or text.
- **[benson](https://star-signal.winternai.workers.dev/en/repos/benson/)** — A voice assistant that operates apps on your screen.

## Verdict summary
- ✅ **Use:** If you can supervise voice-driven tasks that depend on screen context.
- ❌ **Skip:** If every run requires the same exact sequence without errors.
