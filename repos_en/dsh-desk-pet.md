# dsh-desk-pet — a macOS-only, zero-dependency Python desktop pet that displays agent status

**Repo:** https://github.com/anneheartrecord/dsh-desk-pet · **Language:** Python · **License:** MIT

## What does it do?
When `dsh web` starts, it opens a native macOS window rather than an embedded page component: an always-on-top, draggable desktop pet that can float above full-screen Spaces. It reads the agent's status from local DSH sessions and maps it to six states: idle, working, waiting for you (approval/permission), error, happy (turn finished, reverts after 3.2 seconds), and sleeping (when both the agent and mouse are idle for 90 seconds). Clicking opens the session list, and right-clicking opens the menu. On the DSH side, it injects the `webServer` service strictly as a gate so headless runs don't spawn a window on screen.

**Setup.** See [package.json](https://github.com/anneheartrecord/dsh-desk-pet/blob/18bfb38316e5e4fe64f3c1fa50c5dd520776cfae/package.json) for the declared environment. Package scripts include `test`. Inspect what these names invoke before testing a local change.

**Repository layout.** Of 344 files in the [inspected Git tree](https://github.com/anneheartrecord/dsh-desk-pet/tree/18bfb38316e5e4fe64f3c1fa50c5dd520776cfae), 7 sit at the root. Leading directories by file count include `assets/` (271), `docs/` (19) and `tests/` (18). The most frequent extensions under `assets/` account for 180 `.png`, 90 `.gif` and 1 `.json` files. 18 source files match test naming patterns, including [tests/__init__.py](https://github.com/anneheartrecord/dsh-desk-pet/blob/18bfb38316e5e4fe64f3c1fa50c5dd520776cfae/tests/__init__.py) and [tests/test_anim.py](https://github.com/anneheartrecord/dsh-desk-pet/blob/18bfb38316e5e4fe64f3c1fa50c5dd520776cfae/tests/test_anim.py). This counts files, not test cases or coverage.

## Use cases
- Monitoring "is it done or stuck?" from the corner of the screen during long agent turns.
- Noticing when the agent is waiting for approval while in a full-screen editor or sharing your screen in a meeting.
- Clicking to see which session is running when multiple DSH sessions are open.
- Generating a skin from a photo of your own cat (fun and demo value).

## Pros
- Native AppKit window; provides true "always-on-top" behavior unattainable with a `<div>` injected into the page.
- Binds to AppKit via system Python and `ctypes`; no pip packages, ffmpeg, or build step required.
- Six states are tied to real DSH events; no extra configuration, API keys, or cloud services needed.
- Skin generation works with your own image tool; the 18-frame workflow prompts for confirmation twice and preserves generated assets if interrupted.
- Includes flags like `--probe`, `--scale`, `--stop` and `/usr/bin/python3 -m unittest` tests.
- MIT-licensed, published on npm as `deepseek-desk-pet` (0.3.0).

## Cons
- **macOS only:** `"os": ["darwin"]` in `package.json`; the README states "no Windows or Linux, no short-term plans."
- **183 MB repository:** the working tree is ~38.8 MB across 344 files, of which 30.7 MB is 90 PNG frames under `assets/source/` (5 skins × 6 states × 3 frames, some ~1 MB). The remaining size difference likely comes from regenerated images in git history; `git clone` is slow. Because the npm package excludes `assets/source`, installing it does not bloat like that.
- **Critical open bug:** #1 reports that 0.3.0 crashes `dsh web` startup with `"cannot get property 'skills' without inject"`.
- Last commit was August 20, 2026; no activity for 2.5 months, single contributor, and 3 releases.
- Limitations noted in the README: no settings window, no mini mode, no progress indicator during skin generation.
- Consumes a persistent background process and screen space; the package name differs from the repo name, and updates won't pull the new version unless `@latest` is specified.

## Repo health
- **Data as of 2026-12-22:** Stars: **6** · Forks: **1** · Open issues/PRs: **1** · Last commit: **2026-08-20** · Latest release: **v0.3.0** (2026-08-19) · Last push: 2026-08-20 · Archived: no
- Assessment (2026-12-22): **stagnant** — Last commit 20 August 2026 (2026-08-20), latest release v0.3.0 (19 August); no updates since then and 1 open issue remains.

**Development history.** The [30 commits examined on the default branch](https://github.com/anneheartrecord/dsh-desk-pet/commits/18bfb38316e5e4fe64f3c1fa50c5dd520776cfae/) span 3 distinct dates from 2026-08-18 through 2026-08-20. Of these, 1 have multiple parents. This window stops at the latest 30 entries. It cannot establish release cadence for older versions.

- [2026-08-20 · 18bfb38](https://github.com/anneheartrecord/dsh-desk-pet/commit/18bfb38316e5e4fe64f3c1fa50c5dd520776cfae) — 4 additions and 2 deletions across 2 files. Files touched — `README.md` and `README_EN.md`.

- [2026-08-19 · e6ce996](https://github.com/anneheartrecord/dsh-desk-pet/commit/e6ce9969f51329a085d805c728ba76e48107d9c8) — 6 additions and 11 deletions across 2 files. Files touched — `README.md` and `README_EN.md`.

## Best practices
- **Scenario:** Initial setup → **How to use:** Run `dsh plugin --profile web add deepseek-desk-pet@latest` and start `dsh web`; without `@latest`, you stay on an older version.
- **Scenario:** Startup crash → **How to use:** If it crashes with the `skills` error, disable the plugin, inspect `registerSkillRoot` and the `inject` list in `plugin/index.mjs`, or roll back to 0.2.0.
- **Scenario:** Resource usage → **How to use:** Shrink with `--scale 0.5`, and stop with `./bin/dsh-desk-pet --stop` when not in use.
- **Scenario:** Custom skin → **How to use:** Pass a photo to the agent and run the bundled skill, confirm both approval prompts; the skin is saved under `~/.dsh-desk-pet/skins/`.

**Worked example.** Compare visual state transitions with a completed task and a pending question. Vary silhouette as well as color so small custom frames remain distinguishable.

Related source — [SKINS.md](https://github.com/anneheartrecord/dsh-desk-pet/blob/18bfb38316e5e4fe64f3c1fa50c5dd520776cfae/SKINS.md).

## Alternatives
- **DSH's built-in session/progress indicator** — if knowing "is it running or finished" is enough, there's no need to open a window.
- **macOS notifications / menu bar tools (e.g., SwiftBar)** — takes up less space if you just want an alert when the agent finishes.
- **Terminal bell (`printf '\a'`)** — the lightest solution; not visual, but zero setup.

## Verdict summary
- ✅ **Use:** You use DSH daily on macOS, want to keep an eye on agent status at a glance, and don't mind a 183 MB clone.
- ❌ **Skip:** You work on Linux/Windows, run in a headless/CI environment, or plan to install it on a production profile before the startup-crashing bug is fixed.
