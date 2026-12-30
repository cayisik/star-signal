# DeskDive — A Rust tool giving agents access to the screen, mouse and keyboard

**Repo:** https://github.com/lymvista/DeskDive · **Language:** Rust · **License:** MIT OR Apache-2.0

## What does it do?
DeskDive sends screenshots to your chosen model and executes desktop actions. An on-screen panel lets you stop the session and confirm risky steps locally.

The sample uses the second configuration schema. The accessibility statement separates keyboard navigation, pointing alternatives and known limitations. Distinguish reading a control name from activating that control without a mouse. Relevant files — [deskdive.example.toml](https://github.com/lymvista/DeskDive/blob/68349a83f7df0d822dd96dd9ac20d9a7d2ed553c/deskdive.example.toml) and [ACCESSIBILITY.md](https://github.com/lymvista/DeskDive/blob/68349a83f7df0d822dd96dd9ac20d9a7d2ed553c/ACCESSIBILITY.md).

**Setup.** See [Cargo.toml](https://github.com/lymvista/DeskDive/blob/68349a83f7df0d822dd96dd9ac20d9a7d2ed553c/Cargo.toml) for the declared environment. Version constraint — `Rust 1.89`. The dependency list includes `base64`, `clap`, `cosmic-text`, `crossterm` and `csv`.

**Repository layout.** Of 582 files in the [inspected Git tree](https://github.com/lymvista/DeskDive/tree/68349a83f7df0d822dd96dd9ac20d9a7d2ed553c), 18 sit at the root. Leading directories by file count include `src/` (309), `tests/` (84) and `site/` (79). The most frequent extensions under `src/` account for 303 `.rs`, 5 `.m` and 1 `.sh` files. 78 source files match test naming patterns, including [tests/cli_suite.rs](https://github.com/lymvista/DeskDive/blob/68349a83f7df0d822dd96dd9ac20d9a7d2ed553c/tests/cli_suite.rs) and [tests/mcp_suite.rs](https://github.com/lymvista/DeskDive/blob/68349a83f7df0d822dd96dd9ac20d9a7d2ed553c/tests/mcp_suite.rs). This counts files, not test cases or coverage. There are 5 GitHub Actions definitions. See [.github/workflows/ci.yml](https://github.com/lymvista/DeskDive/blob/68349a83f7df0d822dd96dd9ac20d9a7d2ed553c/.github/workflows/ci.yml) and [.github/workflows/pages.yml](https://github.com/lymvista/DeskDive/blob/68349a83f7df0d822dd96dd9ac20d9a7d2ed553c/.github/workflows/pages.yml) for triggers and runner environments.

Windows capture tests explicitly cover fresh sessions and frame pools. Give a reopened window a distinct date label so an obsolete frame remains recognizable even when the title matches.

A newly drawn button may not accept input yet. Look for state changes before retrying. A double click can trigger a different command in a selection list.

## Use cases
- Fill out desktop forms.
- Sketch in a drawing app.
- Try a UI flow with a test account.
- Add screen access to an MCP client.

## Pros
- Supports local Ollama.
- The control panel stays out of screenshots.
- MCP cannot grant local confirmation in Standard mode.
- Includes an offline system check.

## Cons
- Verified Wayland support is limited to capture.
- Cloud models receive screen content.
- Enabling the microphone can transmit audio too.
- Capture timings exclude model latency.

## Repo health
- **Data as of 2026-12-28:** Stars: **6,810** · Forks: **768** · Open issues/PRs: **31** · Last commit: [2026-12-28](https://github.com/lymvista/DeskDive/commit/d2e175e0620d495cd08d168d7fea26f5af0ca343) · Latest release: [v0.5.2](https://github.com/lymvista/DeskDive/releases/tag/v0.5.2) (2026-12-26) · Last push: 2026-12-28 · Archived: no · [GitHub](https://github.com/lymvista/DeskDive)
- Assessment (2026-12-28): active

**Development history.** The [30 commits examined on the default branch](https://github.com/lymvista/DeskDive/commits/68349a83f7df0d822dd96dd9ac20d9a7d2ed553c/) span 5 distinct dates from 2026-12-25 through 2026-12-29. Of these, 0 have multiple parents. This window stops at the latest 30 entries. It cannot establish release cadence for older versions.

- [2026-12-29 · 68349a8](https://github.com/lymvista/DeskDive/commit/68349a83f7df0d822dd96dd9ac20d9a7d2ed553c) — 37 additions and 0 deletions across 1 file. Files touched — `src/desktop/win32/wgc.rs`.

- [2026-12-29 · a6a16a8](https://github.com/lymvista/DeskDive/commit/a6a16a8c1bbdec9ef2fcded2901421fbdaab50ca) — 35 additions and 0 deletions across 2 files. Files touched — `src/mcp.rs` and `skills/deskdive/SKILL.md`.

- [2026-12-29 · ef81fd9](https://github.com/lymvista/DeskDive/commit/ef81fd95f401e69b364c68e28de1c52aa4de9f9d) — 488 additions and 5 deletions across 3 files. The largest line changes were in `src/connect/tests.rs` and `tests/cli_suite.rs`.

## Best practices

**What happens when the screen changes?**

For DeskDive, begin with two documents sharing a title and a save dialog that appears late. Record observation, decision and action times independently. A list may begin with empty rows and gain a new first row after loading. The correct selection in the original image can be wrong in the final view. Define success by the expected content after the action rather than the initial row number.

Compare visual targeting with accessibility information. A custom control may be easy to see but lack a programmatic name. Two identical icons may differ only in their descriptions. Document the window size, operating system and visible control. Recreate the screen with sample content so another person can reproduce the distinction without viewing private documents.

- **Scenario:** Setup → **How to use:** Run deskdive self-check before connecting a model.
- **Scenario:** Privacy → **How to use:** Keep the Ollama endpoint on 127.0.0.1.
- **Scenario:** Trial → **How to use:** Test the stop button in a blank document.

**Worked example.** Open two blank editors with identically labelled buttons. Ask the agent to type a test word only in the left document. A window change between observation and action can put another target under the old coordinates. Read both final documents instead of counting successful actions. Even one changed letter on the right reveals a targeting failure.

**Scope.** We inspected [README.md](https://github.com/lymvista/DeskDive/blob/68349a83f7df0d822dd96dd9ac20d9a7d2ed553c/README.md) and the corresponding source tree on December 30, 2026. The worked example is a proposed evaluation. We did not run the project or measure performance. Additional documentation — [CONTRIBUTING.md](https://github.com/lymvista/DeskDive/blob/68349a83f7df0d822dd96dd9ac20d9a7d2ed553c/CONTRIBUTING.md) and [SECURITY.md](https://github.com/lymvista/DeskDive/blob/68349a83f7df0d822dd96dd9ac20d9a7d2ed553c/SECURITY.md).

## Alternatives
Playwright gives a web form explicit selectors and waits. Crossing from a browser into native dialogs and desktop apps changes the task. Weigh cross-app frequency against misclick consequences.

- Playwright — For repeatable browser tests.
- Hammerspoon — For fixed macOS shortcuts.

## Verdict summary
- ✅ **Use:** You want to supervise a desktop agent.
- ❌ **Skip:** You require verified native input on Wayland.
