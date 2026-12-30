# Hypermouse — per-app mouse button mapping for Linux, Windows and macOS

**Repo:** https://github.com/Dazfasta/hypermouse · **Language:** C# · **License:** GPL-3.0

## What does it do?
Hypermouse switches mouse profiles with the focused window. The same side button can go back in a browser and undo a stroke in a drawing app.

The Mac core and Windows interface use different languages. Matching labels do not guarantee identical event handling. Include held modifiers when checking cross-application transitions. Relevant files — [mac/Core.swift](https://github.com/Dazfasta/hypermouse/blob/7611427e0a979ae1c0d2d9fafae456a20be64c5e/mac/Core.swift) and [windows/Ui.cs](https://github.com/Dazfasta/hypermouse/blob/7611427e0a979ae1c0d2d9fafae456a20be64c5e/windows/Ui.cs).

**Repository layout.** Of 89 files in the [inspected Git tree](https://github.com/Dazfasta/hypermouse/tree/7611427e0a979ae1c0d2d9fafae456a20be64c5e), 9 sit at the root. Leading directories by file count include `docs/` (17), `mac/` (16) and `src/` (15). The most frequent extensions under `docs/` account for 8 `.png`, 3 `.jpg` and 2 `.mp4` files. 2 source files match test naming patterns, including [mac/Test.swift](https://github.com/Dazfasta/hypermouse/blob/7611427e0a979ae1c0d2d9fafae456a20be64c5e/mac/Test.swift) and [tests/test_onboard.py](https://github.com/Dazfasta/hypermouse/blob/7611427e0a979ae1c0d2d9fafae456a20be64c5e/tests/test_onboard.py). This counts files, not test cases or coverage. There are 3 GitHub Actions definitions. See [.github/workflows/macos.yml](https://github.com/Dazfasta/hypermouse/blob/7611427e0a979ae1c0d2d9fafae456a20be64c5e/.github/workflows/macos.yml) and [.github/workflows/windows.yml](https://github.com/Dazfasta/hypermouse/blob/7611427e0a979ae1c0d2d9fafae456a20be64c5e/.github/workflows/windows.yml) for triggers and runner environments.

When tap and hold share a button, timing becomes part of the command. Test quick clicks, slow clicks and dragging separately. Check that repeated input stops when moving between a game profile and an office application.

Test wheel shortcuts at speed. A single flick can change several tabs when every notch triggers an event. Compare the application's own mouse bindings.

## Use cases
- Create a separate layout for each game.
- Move frequent editor shortcuts to the mouse.
- Add a second command layer to a mouse with few buttons.

## Pros
- Pressing a button reveals its mapping row.
- Tap and hold can trigger different actions.
- You can adjust macro timing and back up profiles.

## Cons
- DPI and RGB controls are Linux-specific.
- Hardware controls depend on the mouse model.
- Mac users must grant Accessibility access.
- Switching windows can make the same button trigger an unexpected command.

## Repo health
- **Data as of 2026-12-28:** Stars: **201** · Forks: **5** · Open issues/PRs: **0** · Last commit: [2026-12-26](https://github.com/Dazfasta/hypermouse/commit/2cf6fabe96caf973a07f68eddb6762582d4dd6c6) · Latest release: [v1.2.9](https://github.com/Dazfasta/hypermouse/releases/tag/v1.2.9) (2026-12-26) · Last push: 2026-12-26 · Archived: no · [GitHub](https://github.com/Dazfasta/hypermouse)
- Assessment (2026-12-27): active. The latest release addresses standalone modifier bindings.

**Development history.** The [30 commits examined on the default branch](https://github.com/Dazfasta/hypermouse/commits/7611427e0a979ae1c0d2d9fafae456a20be64c5e/) span 8 distinct dates from 2026-12-19 through 2026-12-28. Of these, 1 have multiple parents. This window stops at the latest 30 entries. It cannot establish release cadence for older versions.

- [2026-12-28 · 7611427](https://github.com/Dazfasta/hypermouse/commit/7611427e0a979ae1c0d2d9fafae456a20be64c5e) — 3 additions and 0 deletions across 1 file. Files touched — `README.md`.

- [2026-12-28 · 6d1d6aa](https://github.com/Dazfasta/hypermouse/commit/6d1d6aa6012a4b13f2677bf7689b5ff46d6aa713) — 229 additions and 125 deletions across 10 files. The largest line changes were in `windows/Ui.cs` and `windows/Look.cs`.

- [2026-12-26 · 2cf6fab](https://github.com/Dazfasta/hypermouse/commit/2cf6fabe96caf973a07f68eddb6762582d4dd6c6) — 101 additions and 28 deletions across 7 files. The largest line changes were in `src/hm_common.py` and `src/hypermouse.py`.

## Best practices

**Checking interface behavior across environments**

For Hypermouse, note mouse model, physical button position and any existing vendor assignment. Capture a baseline at default scale. Adjust only one setting at a time. Zoom, width and input method can interact. Note automatic scale changes when switching displays and distinguish physical pixels from logical width in screenshots.

Hold a button for a temporary hand tool in a drawing app. Switch windows before releasing it and return to check tool state. Press and release may reach different apps. Start with one profile and repeat after enabling the second.

- **Scenario:** Drawing → **How to use:** Select the drawing app with Pick window and test undo on a blank canvas.
- **Scenario:** Shared profile → **How to use:** Set back and forward globally and override them only where needed.
- **Scenario:** Repeated actions → **How to use:** Test the emergency stop before enabling turbo.

**Worked example.** Assign a side button to browser back and drawing undo. Draw one line in a blank canvas, switch applications and press once. Check that browser history stayed intact. Repeat with a utility window open. If the profile follows a different foreground application from the one you expect, the same physical gesture can become a different command.

**Scope.** We inspected [README.md](https://github.com/Dazfasta/hypermouse/blob/7611427e0a979ae1c0d2d9fafae456a20be64c5e/README.md) and the corresponding source tree on December 30, 2026. The worked example is a proposed evaluation. We did not run the project or measure performance. Additional documentation — [CHANGELOG.md](https://github.com/Dazfasta/hypermouse/blob/7611427e0a979ae1c0d2d9fafae456a20be64c5e/CHANGELOG.md) and [CONTRIBUTING.md](https://github.com/Dazfasta/hypermouse/blob/7611427e0a979ae1c0d2d9fafae456a20be64c5e/CONTRIBUTING.md).

## Alternatives
A portable hardware profile differs from desktop rules. When comparing Piper and Karabiner, decide whether behavior should vary across machines or across applications on one host.

- **Karabiner-Elements** — for custom keyboard rules on Mac.
- **Piper** — for hardware settings on supported Linux mice.

## Verdict summary
- ✅ **Use:** If you want mouse bindings to follow the active application.
- ❌ **Skip:** If you need DPI and RGB controls on Windows or macOS.
