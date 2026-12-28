# Hypermouse — per-app mouse button mapping for Linux, Windows and macOS

**Repo:** https://github.com/Dazfasta/hypermouse · **Language:** C# · **License:** GPL-3.0

## What does it do?
Hypermouse switches mouse profiles with the focused window. The same side button can go back in a browser and undo a stroke in a drawing app.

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

## Best practices
- **Scenario:** Drawing → **How to use:** Select the drawing app with Pick window and test undo on a blank canvas.
- **Scenario:** Shared profile → **How to use:** Set back and forward globally and override them only where needed.
- **Scenario:** Repeated actions → **How to use:** Test the emergency stop before enabling turbo.

## Alternatives
- **Karabiner-Elements** — for custom keyboard rules on Mac.
- **Piper** — for hardware settings on supported Linux mice.

## Verdict summary
- ✅ **Use:** If you want mouse bindings to follow the active application.
- ❌ **Skip:** If you need DPI and RGB controls on Windows or macOS.
