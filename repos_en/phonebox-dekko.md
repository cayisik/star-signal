# phonebox-dekko — Dekko, an add-on that turns an old iPhone, iPad or Android phone into a touch panel for your Mac, Windows or Linux PC

**Repo:** https://github.com/Aryan-Techie/phonebox-dekko · **Language:** Python · **License:** MIT

## What does it do?
Dekko turns the old iPhone, iPad or Android phone in your drawer into a touch panel beside your keyboard; it runs as an add-on for the PhoneBox connection app. Its screen shows app shortcuts, waiting AI agent sessions, song lyrics, tasks, a volume slider, a microphone/camera light, a standby clock and buttons that run your own commands. There is no account and no server, and you can try it without installing anything on the phone.

**Setup.** See [package.json](https://github.com/Aryan-Techie/phonebox-dekko/blob/fbc3f0df92e64ea13c8704063e3d6dbdba9a12eb/package.json) for the declared environment. Package scripts include `test`, `test:part` and `test:safari`. Inspect what these names invoke before testing a local change.

## Use cases
- Desk panel: one-tap app launching, hold-to-quit, and a standby clock when the computer locks
- Agent watch: AI sessions listed with the one awaiting an answer on top — tap to bring up its window and see limit rings
- Media control: following lyrics and tapping a line to jump there, adjusting the sound output under your finger
- Daily chores: Todoist tasks, next meetings, Do Not Disturb on/off
- Custom command buttons: binding your own command (e.g. "Publish") to a button, with a dot while it runs and a green tick when done
- Privacy light: a red light at the edge of the phone while Meet uses the microphone and camera

## Pros
- Free and accountless: open source with no account, server or statistics; the only request leaving home by default is the lyrics lookup to lrclib.net — tokens, commands and meeting links stay on the computer
- Broad compatibility: macOS 14+, Windows 10/11 and Linux; Android 5+ and iOS 15.4+ phones, upright or sideways, with two pages at once on a tablet
- Safe update model: it never updates itself and takes only releases signed with its key; `dekko uninstall` restores PhoneBox as it was while keeping your settings
- Try before installing: dekko.aroice.in/try fills the old phone's screen with nothing to install, and a browser demo exists too
- Fast maturation: created December 23 and already at v1.17.0 on December 27; CI tests on Mac/Windows/Linux, with limits and test coverage documented honestly

## Cons
- Very new and single-maintainer: a 4-day-old repo with 1 contributor; the PhoneBox side belongs to a separate developer (Ersin Koç) — Dekko is an independent project, not affiliated with PhoneBox
- Version lock-in: it refuses PhoneBox versions other than 0.13, so if the connection layer changes Dekko must wait — version compatibility across two projects is fragile
- Uneven platform maturity: Windows was tried only in a VM and in GitHub's tests, not yet on a desk with a phone; Linux on GNOME needs a small extension, and no iPad report exists yet
- Phone-side limits: iPhone/iPad connect through Safari over Wi-Fi, and Firefox opens websites but no program can ask it for its tabs
- Hands-on setup: PhoneBox must be installed separately, and iPhone/iPad needs a scanned code; the curl/Homebrew paths exist, but reading the script first can be daunting

## Repo health
- **Data as of 2026-12-27:** Stars: **206** · Forks: **9** · Open issues: **2** · Last commit: [2026-12-27](https://github.com/Aryan-Techie/phonebox-dekko/commit/78f4e921490787b37c911c4a54f8ac78499731f4) · Latest release: [v1.17.0](https://github.com/Aryan-Techie/phonebox-dekko/releases/tag/v1.17.0) (2026-12-27) · Last push: 2026-12-27 · Archived: no · [GitHub](https://github.com/Aryan-Techie/phonebox-dekko)
- Assessment (2026-12-27): **active but very young** — created December 23, v1.17.0 released on December 27 with a fresh commit; a single contributor plus the PhoneBox version lock is the tempo risk.

**Development history.** The [30 commits examined on the default branch](https://github.com/Aryan-Techie/phonebox-dekko/commits/fbc3f0df92e64ea13c8704063e3d6dbdba9a12eb/) fall on a single date, 2026-12-29. Of these, 0 have multiple parents. Initial upload fixes are a weak predictor of future response times.

## Best practices
- **Scenario:** Trying it without installing → **How to use:** Open dekko.aroice.in/try on the old phone; if you do not like it, the browser demo is enough — install only once you are convinced
- **Scenario:** Install order → **How to use:** Install PhoneBox 0.13 first (the version lock), then run the curl script or Homebrew on Mac/Linux, or the PowerShell path on Windows; read the script (install.sh is documented) before running it
- **Scenario:** Personalizing the panel → **How to use:** Pick app/command buttons on the browser settings page and press Apply; for iPhone/iPad scan and type the code, then verify your colours and edge-light settings in the preview
- **Scenario:** Updating and removing → **How to use:** `dekko update` shows what is new and waits for your yes; if needed, `dekko uninstall` keeps your settings and restores PhoneBox — do not expect self-updates
- **Scenario:** Privacy check → **How to use:** Review the request list in docs/PRIVACY.md and confirm nothing leaves home except the lyrics lookup, while your commands stay on the computer

**Worked example.** Rotate the phone and test all four corners. Check held-button state after reconnecting. Vary network conditions separately from touch sensitivity.

Related source — [config.example.json](https://github.com/Aryan-Techie/phonebox-dekko/blob/fbc3f0df92e64ea13c8704063e3d6dbdba9a12eb/config.example.json).

## Alternatives
- **PhoneBox on its own** — if phone-to-computer connection and screen sharing are enough; it lacks Dekko's panel pages and agent-list layer
- **Stream Deck (hardware)** — if you want physical buttons and guaranteed support; paid hardware plus a software dependency, with no old-phone recycling
- **Touch Portal** — if you need a multi-platform touch console with broad button actions; account/pricing model, and no agent/media-focused pages like Dekko's
- **Unified Remote / DIY shortcut apps** — if a simple volume/mouse remote is enough; tasks, lyrics and waiting-agent indicators become your own scripts

## Verdict summary
- ✅ **Use:** If you want to turn a phone or tablet from the drawer into a free, accountless touch panel for your Mac, Windows or Linux PC — with agent sessions, tasks, media and your own command buttons on one screen — installing PhoneBox 0.13.
- ❌ **Skip:** If you need a real-desk Windows test first, an iPad report today, freedom from the PhoneBox version lock, or the guaranteed longevity of a physical Stream Deck.
