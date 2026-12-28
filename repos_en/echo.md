# Echo — a Windows desktop agent that operates apps through voice or text commands

**Repo:** https://github.com/deegolol/echo · **Language:** Python · **License:** MIT

## What does it do?
Echo reads the screen and operates apps with the mouse and keyboard. For example, it can organize files in a folder and put the results in an Excel spreadsheet.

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

## Best practices
- **Scenario:** File sorting → **How to use:** Start with copies of ten files in a separate folder.
- **Scenario:** Forms → **How to use:** Ask it to stop before submission and inspect the fields.
- **Scenario:** API sessions → **How to use:** Close private windows and leave only the task visible.

## Alternatives
- **Power Automate Desktop** — for Windows workflows with predefined steps.
- **AutoHotkey** — for fixed shortcuts and macros.

## Verdict summary
- ✅ **Use:** If you can supervise short tasks across Windows apps and check the result.
- ❌ **Skip:** If you need error-free unattended execution or cannot share screenshots and lack the hardware for local mode.
