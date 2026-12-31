# airglide — A desktop assistant that controls apps by voice or text

**Repo:** https://github.com/castor639/airglide · **Language:** C# · **License:** MIT

## What does it do?
airglide is a desktop assistant that opens apps, changes tabs, scrolls pages and points at the screen by voice or text. It has Mac and Windows versions. Calculations, charts, clocks and simple shortcuts work without a model. For harder requests, choose a cloud model, local model or your own server.

Known short commands work inside the app. "New tab", scrolling, opening a calculator and simple charts need no model call. Requests that need screen understanding move to a chosen model. This saves time, but text about buttons may miss an unlabeled custom icon.

Mac uses accessibility access for interface facts, and Windows uses its own window information. Ask it to point first before clicking to confirm the correct app.

## Use cases
- Open browser tabs and scroll by voice.
- Show where a setting is on screen.
- Make simple calculations and charts.
- Try desktop commands with a local model.
- Find a named button on an open page from text.
- Do quick sums and a small data chart by voice.
- Explain an app setting step by step to someone needing help.

## Pros
- **Basic commands are free:** many daily jobs call no model.
- **It can work with text models:** it uses button names reported by apps.
- **A setup check:** "check my setup" helps find missing Mac permissions.
- **You choose the model;** the license is MIT.
- **Wrong clicks are discussed:** the comparison includes two debatable rival calls, not only its own successful results.
- **Commands can be typed:** test control without microphone access, separating speech faults from app control.
- **Missing access has a check:** "check my setup" can reveal a system permission issue before blaming a model.
- **The interface stays small:** it lives in the Mac menu bar and Windows tray rather than taking a large window.
- **Known work has a measured time:** ten local requests took 1 to 1.9 seconds on an M4 Mac, with trial conditions included.

## Cons
- **Packages are not fully signed:** Mac and Windows give security warnings at first launch.
- **Ready packages cover only Apple silicon Macs and x64 Windows;** Linux is a PR.
- **It may miss unlabeled buttons:** the text route depends on accessibility information.
- **A cloud model may receive screenshots;** turn screen context off for sensitive documents.
- **The 10/10 comparison is limited:** the developer chose the tests, and the rival used another model and ran once.
- **One button varies by app:** translated labels or icon-only buttons may send a text-based path to the wrong place.
- **The test is small:** ten chosen commands do not prove long file edits or work across several displays.
- **Undo belongs to the target app:** stopping airglide does not bring back a sent message or deleted file.
- **An unsigned start can fail in companies:** useful commands do not help if a managed computer blocks the app.

## Repo health
- **Data as of 2026-12-30:** Stars: **350** · Forks: **34** · Open issues/PRs: **2** · Last commit: [2026-12-21](https://github.com/castor639/airglide/commit/bcf369ae420cce96260c71ec3f9ee6dd64bc7592) · Latest release: [v0.2.3](https://github.com/castor639/airglide/releases/tag/v0.2.3) (2026-12-17) · Last push: 2026-12-21 · Archived: no · [GitHub](https://github.com/castor639/airglide)
- Assessment (2026-12-30): **not active, still usable** — opened on December 15, 2026, released 0.2.3 and last changed December 21. The documentation was reviewed; it was not installed.

## Best practices
- **Scenario:** First use → **How to use:** Before connecting a model, try "new tab" and "scroll down" on a harmless page.
- **Scenario:** Privacy → **How to use:** Turn off screen context, use Ollama and check which window is open.
- **Scenario:** Several steps → **How to use:** Split "open, write, save" into parts and confirm results before sending.
- **Scenario:** Basic use without a model → **How to use:** Test new tab, scroll and calculator five times each. Do not move to important work after one success.
- **Scenario:** Pointing first → **How to use:** Ask it to show a button before clicking. Continue only when window, tab and language match.
- **Scenario:** Privacy → **How to use:** Close mail and notes before a cloud request. A local model keeps processing local, but it still reads the open window.
- **Scenario:** Windows test → **How to use:** Repeat one command at 100, 125 and 150 percent display scale. Finding a button on one developer screen is not enough.
- **Scenario:** Multi-step work → **How to use:** Open, choose and send in separate steps. Send by hand so a late wrong action has less effect.
- **Scenario:** Your list → **How to use:** Write ten weekly commands. If two need a model, compare cost and time, then use keyboard shortcuts for the rest.

## Alternatives

- **[benson](https://star-signal.winternai.workers.dev/en/repos/benson/)** — A voice assistant that operates apps on your screen.
- **[hover](https://star-signal.winternai.workers.dev/en/repos/hover/)** — a floating bar for controlling desktop apps by voice or text.
- **[opensky](https://star-signal.winternai.workers.dev/en/repos/opensky/)** — A voice and text assistant for controlling desktop apps.
- **[opendive](https://star-signal.winternai.workers.dev/en/repos/opendive/)** — A desktop agent that works across apps by voice or text.
- **[freefall](https://star-signal.winternai.workers.dev/en/repos/freefall/)** — A voice agent that acts on your desktop using screen context.

## Verdict summary
- ✅ **Use:** If you want simple desktop commands by voice without spending model quota.
- ❌ **Skip:** If you need Linux, an Intel Mac, signed company deployment or automation that always behaves the same.
