# opensky — A voice and text assistant for controlling desktop apps

**Repo:** https://github.com/saadkamal/opensky · **Language:** JavaScript · **License:** MIT

## What does it do?
Opensky navigates windows, points to buttons and types text. Connect ChatGPT or Gemini Live, or use Ollama and Whisper for local processing.

## Use cases
- Locate a setting.
- Scroll by voice while reading.
- Draft text in an editor.

## Pros
- Some commands work without an account.
- Default speech recognition runs locally on Mac and Windows.
- Ask it to point before clicking.

## Cons
- Live conversation sends audio to the provider.
- Hyprland users are advised to keep one display active.
- Experimental niri and Sway support covers limited commands.

## Repo health
- Last commit: [2026-12-27](https://github.com/saadkamal/opensky/commit/cb0a98655a47c0ee8be71b16e6cacdfb3e63c20a) · Stars: **9156** · Forks: 1373 · Open issues/PRs: 43 · Latest release: [v0.9.18](https://github.com/saadkamal/opensky/releases/tag/v0.9.18) (2026-12-26)
- Assessment (2026-12-28): Active. Recent fixes address window sizing on Hyprland.

## Best practices
- **Scenario:** First run → **How to use:** Choose Decide later and test the bar with `label Hello`.
- **Scenario:** Form → **How to use:** Fill a draft with sample data and check the fields before submitting.

## Alternatives
- **macOS Voice Control** — for spoken Mac commands.
- **AutoHotkey** — for fixed Windows shortcuts.

## Verdict summary
- ✅ **Use:** If you want voice guidance across applications.
- ❌ **Skip:** If you need full desktop control on Sway.
