# OpenDive — A desktop agent that works across apps by voice or text

**Repo:** https://github.com/elreco/opendive · **Language:** JavaScript · **License:** MIT

## What does it do?
OpenDive reads windows, clicks controls and enters text. For example, it can turn numbers from an open Google Sheet into an editable Mermaid diagram in Excalidraw.

## Use cases
- Diagram a spreadsheet.
- Find an export button.
- Draft a reply in another app.
- Give a coding assistant approved screen access.

## Pros
- Processes simple commands locally.
- Offers offline operation with Whisper and Ollama.
- Can open a temporary browser.
- The local MCP server requests separate approval for each image and action.

## Cons
- Mac build lacks Apple notarization.
- Linux requires session-specific tools.
- Codex integration needs an eligible plan and CLI.
- Live video preview continuously shares the main screen and costs extra.

## Repo health
- **Data as of 2026-12-28:** Stars: **184** · Forks: **35** · Open issues/PRs: **7** · Last commit: [2026-12-27](https://github.com/elreco/opendive/commit/63f31dd4fd2294032f674ec6a7571be94bb77a02) · Latest release: [v1.11.24](https://github.com/elreco/opendive/releases/tag/v1.11.24) (2026-12-27) · Last push: 2026-12-27 · Archived: no · [GitHub](https://github.com/elreco/opendive)
- Assessment (2026-12-28): active. Test permissions and action approvals on the target OS.

## Best practices
- **Scenario:** Diagram → **How to use:** Start with a sample sheet and compare box counts to the source.
- **Scenario:** Web trial → **How to use:** Open a temporary browser in Workspace.
- **Scenario:** MCP → **How to use:** Check visible windows before approving each capture.

## Alternatives
- **Playwright** — for repeatable browser tests.
- **Shortcuts** — for predefined Mac workflows.

## Verdict summary
- ✅ **Use:** If you want to guide visual tasks across apps by voice or text.
- ❌ **Skip:** If you require deterministic unattended runs.
