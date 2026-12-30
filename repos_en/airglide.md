# airglide — A desktop assistant that controls apps by voice or text

**Repo:** https://github.com/castor639/airglide · **Language:** C# · **License:** MIT

## What does it do?
airglide is a desktop assistant that opens apps, changes tabs, scrolls pages and points at the screen by voice or text. It has Mac and Windows versions. Calculations, charts, clocks and simple shortcuts work without a model. For harder requests, choose a cloud model, local model or your own server.

## Use cases
- Open browser tabs and scroll by voice.
- Show where a setting is on screen.
- Make simple calculations and charts.
- Try desktop commands with a local model.

## Pros
- **Basic commands are free:** many daily jobs call no model.
- **It can work with text models:** it uses button names reported by apps.
- **A setup check:** "check my setup" helps find missing Mac permissions.
- **You choose the model;** the license is MIT.

## Cons
- **Packages are not fully signed:** Mac and Windows give security warnings at first launch.
- **Ready packages cover only Apple silicon Macs and x64 Windows;** Linux is a PR.
- **It may miss unlabeled buttons:** the text route depends on accessibility information.
- **A cloud model may receive screenshots;** turn screen context off for sensitive documents.
- **The 10/10 comparison is limited:** the developer chose the tests, and the rival used another model and ran once.

## Repo health
- **Data as of 2026-12-30:** Stars: **350** · Forks: **34** · Open issues/PRs: **2** · Last commit: [2026-12-21](https://github.com/castor639/airglide/commit/bcf369ae420cce96260c71ec3f9ee6dd64bc7592) · Latest release: [v0.2.3](https://github.com/castor639/airglide/releases/tag/v0.2.3) (2026-12-17) · Last push: 2026-12-21 · Archived: no · [GitHub](https://github.com/castor639/airglide)
- Assessment (2026-12-30): **not active, still usable** — opened on December 15, 2026, released 0.2.3 and last changed December 21. The documentation was reviewed; it was not installed.

## Best practices
- **Scenario:** First use → **How to use:** Before connecting a model, try "new tab" and "scroll down" on a harmless page.
- **Scenario:** Privacy → **How to use:** Turn off screen context, use Ollama and check which window is open.
- **Scenario:** Several steps → **How to use:** Split "open, write, save" into parts and confirm results before sending.

## Alternatives
- **opensky** — If you want signed packages and more frequent maintenance.
- **Raycast** — If quick keyboard commands on a Mac are enough.
- **Power Automate Desktop** — If you will repeat the same Windows steps reliably.

## Verdict summary
- ✅ **Use:** If you want simple desktop commands by voice without spending model quota.
- ❌ **Skip:** If you need Linux, an Intel Mac, signed company deployment or automation that always behaves the same.
