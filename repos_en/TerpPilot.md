# TerpPilot — a voice assistant for controlling Windows apps

**Repo:** https://github.com/OnlyTerp/TerpPilot · **Language:** Python · **License:** Apache-2.0

## What does it do?
TerpPilot finds buttons in open windows and acts on spoken instructions. It handles short commands like switching tabs directly and calls your chosen model for longer tasks.

The sample includes plan_only and cautions against putting keys in that file. The PC guide groups windows, sound and files separately. A plan-only review helps examine intended scope before desktop interaction. Relevant files — [setup.example.toml](https://github.com/OnlyTerp/TerpPilot/blob/868e5c9f139a14e0fa427b77ea7c229f93ea30f1/setup.example.toml) and [docs/PC.md](https://github.com/OnlyTerp/TerpPilot/blob/868e5c9f139a14e0fa427b77ea7c229f93ea30f1/docs/PC.md).

**Setup.** See [requirements.txt](https://github.com/OnlyTerp/TerpPilot/blob/868e5c9f139a14e0fa427b77ea7c229f93ea30f1/requirements.txt) for the declared environment. The dependency list includes `aiohttp`, `anthropic`, `anyio`, `comtypes` and `cryptography`.

**Repository layout.** Of 2744 files in the [inspected Git tree](https://github.com/OnlyTerp/TerpPilot/tree/868e5c9f139a14e0fa427b77ea7c229f93ea30f1), 18 sit at the root. Leading directories by file count include `lab/` (956), `src/` (609) and `mac/` (285). The most frequent extensions under `lab/` account for 696 `.py`, 115 `.html` and 42 `.txt` files. 909 source files match test naming patterns, including [lab/qr_test.py](https://github.com/OnlyTerp/TerpPilot/blob/868e5c9f139a14e0fa427b77ea7c229f93ea30f1/lab/qr_test.py) and [lab/t3_test.py](https://github.com/OnlyTerp/TerpPilot/blob/868e5c9f139a14e0fa427b77ea7c229f93ea30f1/lab/t3_test.py). This counts files, not test cases or coverage. There are 14 GitHub Actions definitions. See [.github/workflows/arm.yml](https://github.com/OnlyTerp/TerpPilot/blob/868e5c9f139a14e0fa427b77ea7c229f93ea30f1/.github/workflows/arm.yml) and [.github/workflows/mac.yml](https://github.com/OnlyTerp/TerpPilot/blob/868e5c9f139a14e0fa427b77ea7c229f93ea30f1/.github/workflows/mac.yml) for triggers and runner environments.

Use one disposable folder for the first trial. Give an unmatched filename and check whether the system surfaces uncertainty instead of acting on an unrelated item.

Compare the transcript with the intended command. Mishearing an app name and choosing the wrong control need different remedies.

## Use cases
- Scroll a web page by voice.
- Dictate a reply into a text field.
- Draw a process diagram on screen.
- Hand a task to another AI agent.

## Pros
- Basic commands work without a language model.
- You can select buttons by number.
- Background actions leave the mouse available.
- Speech and model inference can run on the same PC.

## Cons
- Cloud models may receive window text and screenshots.
- Live voice sends audio to OpenAI.
- A local model may need about 17 GB of extra storage.
- The Mac app requires Apple silicon and macOS 26. Linux support is in preview.

## Repo health
- **Data as of 2026-12-28:** Stars: **676** · Forks: **87** · Open issues/PRs: **44** · Last commit: [2026-12-27](https://github.com/OnlyTerp/TerpPilot/commit/da3e47eb65b6bf54cdc3326c7e1ecb0a572d3282) · Latest release: [v0.4.22](https://github.com/OnlyTerp/TerpPilot/releases/tag/v0.4.22) (2026-12-25) · Last push: 2026-12-28 · Archived: no · [GitHub](https://github.com/OnlyTerp/TerpPilot)
- Assessment (2026-12-27): active. Windows 11 has the most test coverage.

**Development history.** The [30 commits examined on the default branch](https://github.com/OnlyTerp/TerpPilot/commits/868e5c9f139a14e0fa427b77ea7c229f93ea30f1/) fall on a single date, 2026-12-30. Of these, 18 have multiple parents. Initial upload fixes are a weak predictor of future response times.

- [2026-12-30 · 68d0c8f](https://github.com/OnlyTerp/TerpPilot/commit/68d0c8fad24a7dfaffc6dd7e08833cb6e413ef7e) — 1 additions and 0 deletions across 1 file. Files touched — `src/pilot.py`.

- [2026-12-30 · ba92832](https://github.com/OnlyTerp/TerpPilot/commit/ba92832ccf963f45d56eebffbc28259a404911f1) — 73 additions and 5 deletions across 6 files. The largest line changes were in `lab/handed_on_test.py` and `src/pilot.py`.

- [2026-12-30 · e52742d](https://github.com/OnlyTerp/TerpPilot/commit/e52742d7ffa7064fcd5da91a2d7bd5e29f682d07) — 7 additions and 2 deletions across 3 files. The largest line changes were in `lab/playit_test.py` and `src/onhand.py`.

## Best practices

**What happens when the screen changes?**

For TerpPilot, compare large icons and detail view. A single file occupies different positions in these layouts. Record observation, decision and action times independently. A list may begin with empty rows and gain a new first row after loading. The correct selection in the original image can be wrong in the final view. Define success by the expected content after the action rather than the initial row number.

Name a test file with its extension, then describe it indirectly. With two similar files, examine which clue drives selection. Permission to view is distinct from permission to rename. A noisy, incomplete request should invite clarification before action.

- **Scenario:** Unlabeled button → **How to use:** Say “Show numbers” and read out the target number.
- **Scenario:** Dictation → **How to use:** Click in a draft and hold Ctrl+Alt+D.
- **Scenario:** Private document → **How to use:** Select local speech and a local model and disable live voice.

**Worked example.** Change Windows display scaling and try entering a short note into the same field. Start with typed input if available. Once speech recognition is correct, check where the click lands. A mismatch between screenshot pixels and Windows logical coordinates can send a sound plan to the wrong point.

**Scope.** We inspected [README.md](https://github.com/OnlyTerp/TerpPilot/blob/868e5c9f139a14e0fa427b77ea7c229f93ea30f1/README.md) and the corresponding source tree on December 30, 2026. The worked example is a proposed evaluation. We did not run the project or measure performance. Additional documentation — [CHANGELOG.md](https://github.com/OnlyTerp/TerpPilot/blob/868e5c9f139a14e0fa427b77ea7c229f93ea30f1/CHANGELOG.md), [CONTRIBUTING.md](https://github.com/OnlyTerp/TerpPilot/blob/868e5c9f139a14e0fa427b77ea7c229f93ea30f1/CONTRIBUTING.md) and [SECURITY.md](https://github.com/OnlyTerp/TerpPilot/blob/868e5c9f139a14e0fa427b77ea7c229f93ea30f1/SECURITY.md).

## Alternatives

- **[echo](https://star-signal.winternai.workers.dev/en/repos/echo/)** — a Windows desktop agent that operates apps through voice or text commands.
- **[wingmode](https://star-signal.winternai.workers.dev/en/repos/wingmode/)** — Use it on Windows for spoken commands with screen context and manual confirmation of lasting changes.
- **[OpenUltron](https://star-signal.winternai.workers.dev/en/repos/OpenUltron/)** — Voice assistance and screen control for Windows and Android.

## Verdict summary
- ✅ **Use:** If you want dictation and app control together on Windows.
- ❌ **Skip:** If you need mature Linux support or automation with identical results on every run.
