# Skyfall — a desktop agent that reads a Mac screen locally and proposes the next action

**Repo:** https://github.com/PycKamil/skyfall · **Language:** Swift · **License:** MIT

## What does it do?
Skyfall matches spoken or typed requests to items on screen. Gemma plans the steps on your Mac. The agent asks permission before acting in an app for the first time.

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

## Best practices
- **Scenario:** First task → **How to use:** Open an empty test directory in Finder and verify the new folder location before approval.
- **Scenario:** Voice input → **How to use:** Type a short request, then speak it and compare the proposed steps.
- **Scenario:** Wrong target → **How to use:** Test the stop shortcut on a practice task and halt if the wrong window is selected.

## Alternatives
- **Hover** — for Intel Macs or an external model option.
- **macOS Shortcuts** — for routines with predefined steps.

## Verdict summary
- ✅ **Use:** If you can supervise an agent that interprets the screen locally on a compatible Mac.
- ❌ **Skip:** If you use an older Mac or need repeatable unattended automation.
