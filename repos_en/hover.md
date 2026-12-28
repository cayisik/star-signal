# Hover — a floating bar for controlling desktop apps by voice or text

**Repo:** https://github.com/promptadvisers/hover · **Language:** Rust · **License:** MIT

## What does it do?
Hover passes a command to your chosen model and locates the target on screen. A Rust layer checks the action and the app shows what changed.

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

## Best practices
- **Scenario:** First setup → **How to use:** Run Check Hover under Connections and verify a text reply.
- **Scenario:** Screen reading → **How to use:** Run Read screen in Safety mode and verify the window title.
- **Scenario:** Voice test → **How to use:** Test a typed command in a blank document and repeat it by voice.

## Alternatives
- **Skyfall** — for strictly local inference on a compatible Mac.
- **Voice Control** — for standard voice commands on a Mac.

## Verdict summary
- ✅ **Use:** If you want supervised desktop control on a Mac with your choice of model.
- ❌ **Skip:** If you need identical features across all three systems or a signed Windows build.
