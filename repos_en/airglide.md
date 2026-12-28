# airglide — A desktop assistant that controls apps by voice or text

**Repo:** https://github.com/castor639/airglide · **Language:** C# · **License:** MIT

## What does it do?

It takes commands from the Mac menu bar and can point to items on screen. A Windows port is available. Simple shortcuts run locally, and you choose a model for more complex tasks.

## Use cases

- Launch apps by voice
- Open a new tab while browsing
- Locate a setting on screen
- Calculate quick sums

## Pros

- Basic commands consume no model quota.
- You can connect your own model server.
- Text models can read controls exposed by the app.
- Replies can be read aloud.

## Cons

- Mac voice recognition requires Dictation.
- You must run the local server yourself.
- Cloud models may receive screenshots when screen context is enabled.
- Text models may miss unlabeled custom buttons.

## Repo health

- **Data as of 2026-12-28:** Stars: **348** · Forks: **34** · Open issues/PRs: **2** · Last commit: [2026-12-21](https://github.com/castor639/airglide/commit/bcf369ae420cce96260c71ec3f9ee6dd64bc7592) · Latest release: [v0.2.3](https://github.com/castor639/airglide/releases/tag/v0.2.3) (2026-12-17) · Last push: 2026-12-21 · Archived: no · [GitHub](https://github.com/castor639/airglide)
- Assessment (2026-12-28): active.

## Best practices

- **Scenario:** Setup → **How to use:** Use “check my setup” on Mac to identify missing permissions.
- **Scenario:** Private documents → **How to use:** Disable screen context and select a local model.
- **Scenario:** Shortcut test → **How to use:** Try “new tab” in an empty browser window.

## Alternatives

- **Raycast** — For keyboard-driven app launching on Mac.
- **Power Automate Desktop** — For repeatable Windows workflows.

## Verdict summary

- ✅ **Use:** If you want voice shortcuts alongside on-screen guidance.
- ❌ **Skip:** If every step must run in a fixed order.
