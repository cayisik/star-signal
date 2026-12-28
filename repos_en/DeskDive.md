# DeskDive — A Rust tool giving agents access to the screen, mouse and keyboard

**Repo:** https://github.com/lymvista/DeskDive · **Language:** Rust · **License:** MIT OR Apache-2.0

## What does it do?
DeskDive sends screenshots to your chosen model and executes desktop actions. An on-screen panel lets you stop the session and confirm risky steps locally.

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

## Best practices
- **Scenario:** Setup → **How to use:** Run deskdive self-check before connecting a model.
- **Scenario:** Privacy → **How to use:** Keep the Ollama endpoint on 127.0.0.1.
- **Scenario:** Trial → **How to use:** Test the stop button in a blank document.

## Alternatives
- Playwright — For repeatable browser tests.
- Hammerspoon — For fixed macOS shortcuts.

## Verdict summary
- ✅ **Use:** You want to supervise a desktop agent.
- ❌ **Skip:** You require verified native input on Wayland.
