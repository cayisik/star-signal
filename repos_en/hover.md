# Hover — a floating bar for controlling desktop apps by voice or text

**Repo:** https://github.com/promptadvisers/hover · **Language:** Rust · **License:** MIT

## What does it do?
Hover passes a command to your chosen model and locates the target on screen. A Rust layer checks the action and the app shows what changed.

The starter guide discusses platform and cost. The integrations guide covers selecting a configuration when switching accounts without moving secrets. Separate local app access from the remote model account before adding a second identity. Relevant files — [START-HERE.md](https://github.com/promptadvisers/hover/blob/d206b8885c66fbb0f6a7468f5b367b16f4877ecc/START-HERE.md) and [INTEGRATIONS.md](https://github.com/promptadvisers/hover/blob/d206b8885c66fbb0f6a7468f5b367b16f4877ecc/INTEGRATIONS.md).

**Setup.** See [package.json](https://github.com/promptadvisers/hover/blob/d206b8885c66fbb0f6a7468f5b367b16f4877ecc/package.json) for the declared environment. The dependency list includes `@fishaudio/agent-client`, `@fontsource-variable/geist`, `@fontsource-variable/geist-mono`, `@fontsource-variable/newsreader` and `@phosphor-icons/core`. Package scripts include `build`, `dev`, `test` and `test:mcp`. Inspect what these names invoke before testing a local change.

**Repository layout.** Of 286 files in the [inspected Git tree](https://github.com/promptadvisers/hover/tree/d206b8885c66fbb0f6a7468f5b367b16f4877ecc), 14 sit at the root. Leading directories by file count include `src-rust/` (117), `scripts/` (54) and `docs/` (47). The most frequent extensions under `src-rust/` account for 98 `.rs`, 7 `.json` and 2 `.js` files. 31 source files match test naming patterns, including [scripts/mic.test.mjs](https://github.com/promptadvisers/hover/blob/d206b8885c66fbb0f6a7468f5b367b16f4877ecc/scripts/mic.test.mjs) and [scripts/audio.test.mjs](https://github.com/promptadvisers/hover/blob/d206b8885c66fbb0f6a7468f5b367b16f4877ecc/scripts/audio.test.mjs). This counts files, not test cases or coverage. There is one GitHub Actions definition. See [.github/workflows/build.yml](https://github.com/promptadvisers/hover/blob/d206b8885c66fbb0f6a7468f5b367b16f4877ecc/.github/workflows/build.yml) for triggers and runner environments.

A Mac update adds window text retrieval through accessibility. Test ordinary text fields separately from custom drawing. Visible text may have no machine-readable counterpart without a screenshot.

With two accounts in separate windows, verify the account indicator as well as focus. A correct application name alone does not identify the intended account.

## Use cases
- Open Notes without the keyboard.
- Ask the assistant to read the active window.
- Scroll through a long document by voice.

## Pros
- Check Hover tests permissions and model connectivity together.
- Local options include Ollama and LM Studio.
- Safety mode lets you inspect a screen read request before approval.

## Cons
- The primary test platform is macOS 14 or later.
- Windows installers are unsigned and typing support is limited.
- The Linux preview requires Hyprland.
- Cloud features require your own account and may incur charges.

## Repo health
- **Data as of 2026-12-28:** Stars: **184** · Forks: **69** · Open issues/PRs: **0** · Last commit: [2026-12-27](https://github.com/promptadvisers/hover/commit/e39af411376a65ddb8f9081ce1bfd93d9dba1163) · Latest release: [v0.9.18](https://github.com/promptadvisers/hover/releases/tag/v0.9.18) (2026-12-27) · Last push: 2026-12-27 · Archived: no · [GitHub](https://github.com/promptadvisers/hover)
- Assessment (2026-12-27): active. Features still vary by platform.

**Development history.** The [30 commits examined on the default branch](https://github.com/promptadvisers/hover/commits/d206b8885c66fbb0f6a7468f5b367b16f4877ecc/) span 4 distinct dates from 2026-12-25 through 2026-12-29. Of these, 7 have multiple parents. This window stops at the latest 30 entries. It cannot establish release cadence for older versions.

- [2026-12-29 · d206b88](https://github.com/promptadvisers/hover/commit/d206b8885c66fbb0f6a7468f5b367b16f4877ecc) — 346 additions and 31 deletions across 17 files. The largest line changes were in `src-rust/tests/safety_guard.rs` and `src-rust/src/engine.rs`.

- [2026-12-29 · 1f4924c](https://github.com/promptadvisers/hover/commit/1f4924cc35e1ab39eb197b5c4ce670991ed228f6) — 168 additions and 7 deletions across 12 files. The largest line changes were in `src-rust/src/engine/agent.rs` and `src-rust/tests/safety_guard.rs`.

- [2026-12-28 · d914247](https://github.com/promptadvisers/hover/commit/d914247d23a41956f01d2378e7961131eec1828b) — 347 additions and 23 deletions across 11 files. The largest line changes were in `src-rust/tests/safety_guard.rs` and `src-rust/src/engine.rs`.

## Best practices

**What happens when the screen changes?**

A Hover filter control can change meaning after activation, so issuing the same command twice may restore the original view. Record observation, decision and action times independently. A list may begin with empty rows and gain a new first row after loading. The correct selection in the original image can be wrong in the final view. Define success by the expected content after the action rather than the initial row number.

Recreate the unread-mail demo with four synthetic messages, two marked read. Expect two rows after filtering and four after clearing the filter. Archiving two messages could yield the same first screen while changing the mailbox. Compare read flags as well as counts.

- **Scenario:** First setup → **How to use:** Run Check Hover under Connections and verify a text reply.
- **Scenario:** Screen reading → **How to use:** Run Read screen in Safety mode and verify the window title.
- **Scenario:** Voice test → **How to use:** Test a typed command in a blank document and repeat it by voice.

**Worked example.** Prepare text in the command bar and switch the target window. Use a short note and a blank draft. Correct text can still land in the wrong window. Compare spoken and typed versions of the same command. If keyboard input also misses the target, microphone tuning will not help. Inspect when focus, window title and accessibility permissions are read.

**Scope.** We inspected [README.md](https://github.com/promptadvisers/hover/blob/d206b8885c66fbb0f6a7468f5b367b16f4877ecc/README.md) and the corresponding source tree on December 30, 2026. The worked example is a proposed evaluation. We did not run the project or measure performance. Additional documentation — [CHANGELOG.md](https://github.com/promptadvisers/hover/blob/d206b8885c66fbb0f6a7468f5b367b16f4877ecc/CHANGELOG.md), [CONTRIBUTING.md](https://github.com/promptadvisers/hover/blob/d206b8885c66fbb0f6a7468f5b367b16f4877ecc/CONTRIBUTING.md) and [SECURITY.md](https://github.com/promptadvisers/hover/blob/d206b8885c66fbb0f6a7468f5b367b16f4877ecc/SECURITY.md).

## Alternatives

- **[airglide](https://star-signal.winternai.workers.dev/en/repos/airglide/)** — A desktop assistant that controls apps by voice or text.
- **[benson](https://star-signal.winternai.workers.dev/en/repos/benson/)** — A voice assistant that operates apps on your screen.
- **[opensky](https://star-signal.winternai.workers.dev/en/repos/opensky/)** — A voice and text assistant for controlling desktop apps.

## Verdict summary
- ✅ **Use:** If you want supervised desktop control on a Mac with your choice of model.
- ❌ **Skip:** If you need identical features across all three systems or a signed Windows build.
