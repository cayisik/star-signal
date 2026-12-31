# Echo — a Windows desktop agent that operates apps through voice or text commands

**Repo:** https://github.com/deegolol/echo · **Language:** Python · **License:** MIT

## What does it do?
Echo reads the screen and operates apps with the mouse and keyboard. For example, it can organize files in a folder and put the results in an Excel spreadsheet.

Grabber captures the screen separately from drawing command tests. Inspect the model's view and instruction interpretation independently. Include both display scales if marks drift on an otherwise correct image. Relevant files — [bridge/screen.py](https://github.com/deegolol/echo/blob/7b57c7d4aa9463981968cca895da0ef5b35f9e6d/bridge/screen.py) and [tests/test_draw.py](https://github.com/deegolol/echo/blob/7b57c7d4aa9463981968cca895da0ef5b35f9e6d/tests/test_draw.py).

**Setup.** See [pyproject.toml](https://github.com/deegolol/echo/blob/7b57c7d4aa9463981968cca895da0ef5b35f9e6d/pyproject.toml) for the declared environment. Version constraint — `Python >=3.11`. The dependency list includes `mcp`, `pywin32`, `annotated-types`, `attrs` and `cffi`.

**Repository layout.** Of 926 files in the [inspected Git tree](https://github.com/deegolol/echo/tree/7b57c7d4aa9463981968cca895da0ef5b35f9e6d), 7 sit at the root. Leading directories by file count include `tests/` (420), `src/` (324) and `clients/` (139). The most frequent extensions under `tests/` account for 389 `.py`, 16 `.wav` and 8 `.png` files. 403 source files match test naming patterns, including [tests/conftest.py](https://github.com/deegolol/echo/blob/7b57c7d4aa9463981968cca895da0ef5b35f9e6d/tests/conftest.py) and [tests/test_act.py](https://github.com/deegolol/echo/blob/7b57c7d4aa9463981968cca895da0ef5b35f9e6d/tests/test_act.py). This counts files, not test cases or coverage.

A monitor selection change follows the foreground window. Reordering displays and moving a window across them are separate checks.

Check that dismissing an overlay leaves its host window open. A short command like “close” may depend on conversational context.

## Use cases
- Sort downloads by file type.
- Fill out a draft form.
- Turn notes into a PowerPoint deck.
- Transfer a table from a web page to Excel.

## Pros
- Speech transcription runs on the PC.
- Moving the mouse pauses execution and pressing Esc twice stops it.
- It requests confirmation for actions such as sending and deleting.
- Installation requires no administrator privileges.

## Cons
- The installer targets Windows 11 x64.
- API mode sends the prompt and a screenshot to the provider.
- Fully local mode is experimental and requires at least 12 GB of VRAM.
- Clicks can miss their target. Closing a tab may proceed without confirmation.

## Repo health
- **Data as of 2026-12-28:** Stars: **169** · Forks: **17** · Open issues/PRs: **1** · Last commit: [2026-12-23](https://github.com/deegolol/echo/commit/7b57c7d4aa9463981968cca895da0ef5b35f9e6d) · Latest release: [v1.0.5](https://github.com/deegolol/echo/releases/tag/v1.0.5) (2026-12-23) · Last push: 2026-12-23 · Archived: no · [GitHub](https://github.com/deegolol/echo)
- Assessment (2026-12-27): active. The installer and model options are documented.

**Development history.** The [25 commits examined on the default branch](https://github.com/deegolol/echo/commits/7b57c7d4aa9463981968cca895da0ef5b35f9e6d/) span 4 distinct dates from 2026-12-20 through 2026-12-23. Of these, 0 have multiple parents. These dates describe Git history. Check your release tag to determine which changes made it into a distributed build.

- [2026-12-23 · 7b57c7d](https://github.com/deegolol/echo/commit/7b57c7d4aa9463981968cca895da0ef5b35f9e6d) — 357 additions and 34 deletions across 17 files. The largest line changes were in `clients/core/tests/session_fake.rs` and `clients/core/src/open.rs`.

- [2026-12-23 · a39881f](https://github.com/deegolol/echo/commit/a39881fda9928d1d36d82f612d7e22c3a495218e) — 321 additions and 17 deletions across 6 files. The largest line changes were in `clients/windows/src/win/overlay/ink.rs` and `clients/windows/src/win/overlay/cards.rs`.

- [2026-12-23 · 19f2037](https://github.com/deegolol/echo/commit/19f2037a3a369c621577dc5035ad61988bda2a54) — 948 additions and 52 deletions across 20 files. The largest line changes were in `src/freefall/live/sketch.py` and `clients/windows/src/win/overlay/ink.rs`.

## Best practices

**What happens when the screen changes?**

When testing Echo annotations, remember that the taskbar and target window can occupy different monitors. Record observation, decision and action times independently. A list may begin with empty rows and gain a new first row after loading. The correct selection in the original image can be wrong in the final view. Define success by the expected content after the action rather than the initial row number.

Place the secondary display to the left of the primary, where coordinates can be negative. Repeat on the right at the same window size. A layout-specific offset warrants checking display choice and coordinate conversion. Report the mark's distance from the window corner rather than sharing both desktops.

- **Scenario:** File sorting → **How to use:** Start with copies of ten files in a separate folder.
- **Scenario:** Forms → **How to use:** Ask it to stop before submission and inspect the fields.
- **Scenario:** API sessions → **How to use:** Close private windows and leave only the task visible.

**Worked example.** Open differently sized blank canvases on two monitors. Request a mark in the foreground one and move the window. Check that the mark follows the correct display and disappears from the previous one. Inspect the underlying document after clearing. Confusing temporary overlays with permanent content could alter a presentation.

**Scope.** We inspected [README.md](https://github.com/deegolol/echo/blob/7b57c7d4aa9463981968cca895da0ef5b35f9e6d/README.md) and the corresponding source tree on December 30, 2026. The worked example is a proposed evaluation. We did not run the project or measure performance.

## Alternatives

- **[TerpPilot](https://star-signal.winternai.workers.dev/en/repos/TerpPilot/)** — a voice assistant for controlling Windows apps.
- **[wingmode](https://star-signal.winternai.workers.dev/en/repos/wingmode/)** — Use it on Windows for spoken commands with screen context and manual confirmation of lasting changes.
- **[OpenUltron](https://star-signal.winternai.workers.dev/en/repos/OpenUltron/)** — Voice assistance and screen control for Windows and Android.

## Verdict summary
- ✅ **Use:** If you can supervise short tasks across Windows apps and check the result.
- ❌ **Skip:** If you need error-free unattended execution or cannot share screenshots and lack the hardware for local mode.
