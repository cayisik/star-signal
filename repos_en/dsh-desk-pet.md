# dsh-desk-pet — a macOS-only, zero-dependency Python desktop pet that displays agent status

**Repo:** https://github.com/anneheartrecord/dsh-desk-pet · **Language:** Python · **License:** MIT

## What does it do?
When `dsh web` starts, it opens a native macOS window rather than an embedded page component: an always-on-top, draggable desktop pet that can float above full-screen Spaces. It reads the agent's status from local DSH sessions and maps it to six states: idle, working, waiting for you (approval/permission), error, happy (turn finished, reverts after 3.2 seconds), and sleeping (when both the agent and mouse are idle for 90 seconds). Clicking opens the session list, and right-clicking opens the menu. On the DSH side, it injects the `webServer` service strictly as a gate so headless runs don't spawn a window on screen.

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
- **Live (2026-12-03):** Stars: **6** · Forks: **1** · Open issues/PRs: **1** · Last push: 2026-08-20 · Latest release: **v0.3.0** (2026-08-19)
- Last commit: **August 20, 2026** · Stars: **6** · Open issues: **1** · Latest release: **v0.3.0 (August 19, 2026)**, 3 releases total
- Assessment: **stagnant** — all three releases were shipped on August 19, with only a README fix since then; a startup-crashing bug remains open.

## Best practices
- **Scenario:** Initial setup → **How to use:** Run `dsh plugin --profile web add deepseek-desk-pet@latest` and start `dsh web`; without `@latest`, you stay on an older version.
- **Scenario:** Startup crash → **How to use:** If it crashes with the `skills` error, disable the plugin, inspect `registerSkillRoot` and the `inject` list in `plugin/index.mjs`, or roll back to 0.2.0.
- **Scenario:** Resource usage → **How to use:** Shrink with `--scale 0.5`, and stop with `./bin/dsh-desk-pet --stop` when not in use.
- **Scenario:** Custom skin → **How to use:** Pass a photo to the agent and run the bundled skill, confirm both approval prompts; the skin is saved under `~/.dsh-desk-pet/skins/`.

## Alternatives
- **DSH's built-in session/progress indicator** — if knowing "is it running or finished" is enough, there's no need to open a window.
- **macOS notifications / menu bar tools (e.g., SwiftBar)** — takes up less space if you just want an alert when the agent finishes.
- **Terminal bell (`printf '\a'`)** — the lightest solution; not visual, but zero setup.

## Verdict summary
- ✅ **Use:** You use DSH daily on macOS, want to keep an eye on agent status at a glance, and don't mind a 183 MB clone.
- ❌ **Skip:** You work on Linux/Windows, run in a headless/CI environment, or plan to install it on a production profile before the startup-crashing bug is fixed.
