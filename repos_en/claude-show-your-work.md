# claude-show-your-work — plugin for viewing and commenting on an agent's visual outputs (images, video, QA recordings) without leaving the Claude Code terminal

**Repo:** https://github.com/iamumeransari/claude-show-your-work · **Language:** TypeScript · **License:** MIT

## What does it do?
Displays images and screen recordings produced by Claude Code directly inside the chat stream in terminals that support the kitty graphics protocol (Ghostty, kitty, Warp, etc.). For Playwright test recordings, it provides before/after comparisons, clickable change markers, and test checks that flip green/red as the video plays. The goal is to visually verify Claude's work without switching to a browser or log files.

**Repository layout.** Of 88 files in the [inspected Git tree](https://github.com/iamumeransari/claude-show-your-work/tree/af6e50f4fea69b02f1d598823a2f3df8adc9517a), 6 sit at the root. Leading directories by file count include `hooks/` (20), `docs/` (16) and `tests/` (15). The most frequent extensions under `hooks/` account for 15 `.ts`, 4 `.tsx` and 1 `.json` files. 17 source files match test naming patterns, including [tests/fit.test.ts](https://github.com/iamumeransari/claude-show-your-work/blob/af6e50f4fea69b02f1d598823a2f3df8adc9517a/tests/fit.test.ts) and [tests/page.test.ts](https://github.com/iamumeransari/claude-show-your-work/blob/af6e50f4fea69b02f1d598823a2f3df8adc9517a/tests/page.test.ts). This counts files, not test cases or coverage. There are 3 GitHub Actions definitions. See [.github/workflows/ci.yml](https://github.com/iamumeransari/claude-show-your-work/blob/af6e50f4fea69b02f1d598823a2f3df8adc9517a/.github/workflows/ci.yml) and [.github/workflows/promote.yml](https://github.com/iamumeransari/claude-show-your-work/blob/af6e50f4fea69b02f1d598823a2f3df8adc9517a/.github/workflows/promote.yml) for triggers and runner environments.

## Use cases
- Frontend development: having Claude test a UI change and watching the recording inside the terminal
- Bug fix verification: watching recordings of the same test steps in old and new versions side-by-side, in sync
- Design iteration: displaying multiple UI concepts side-by-side and picking one
- Watching video/animation/ad outputs in the terminal player
- Quickly opening an image file with `/img` without sending it to the model (token savings)

## Pros
- First Claude Code plugin combining image + video + visual QA in one package (per README; launch video has 275k+ views)
- Token-friendly: images are drawn straight to the terminal via the kitty protocol without entering the model context
- Supports macOS/Linux/Windows; can also display images over SSH (added in recent PRs)
- Very active development: 137 commits in its first week, nearly daily releases; issues generally closed within 1 day
- MIT licensed and free; the plugin auto-updates itself
- Rich review flow: timestamped change markers, green/red checks synced to video, version history

## Cons
- Very young repo (created October 8, 2026) and immature: two complete breakages in published releases (hook module failed to load → tools disappeared entirely; error silently vanished in the UI, requiring debug logs)
- Terminal restriction: requires kitty graphics protocol → iTerm2, macOS Terminal.app, and the VS Code integrated terminal are not supported
- Telemetry (PostHog) is enabled by default and not prompted during install; requires a setting or environment variable to disable
- Auto-updates: every version bump on `main` reaches all installations within ~1 day; risky if you want to pin versions
- Serious past bug: deleted files outside `.show-your-work` if the project path contained spaces (now fixed) — highlights early-release quality risks
- Claude Code only; does not work in Codex, Cursor, or other agents. Video requires `ffmpeg` and has a 5 min / 3,600 frame limit

## Repo health
- **Data as of 2026-12-22:** Stars: **354** · Forks: **31** · Open issues/PRs: **0** · Last commit: **2026-12-21** · Latest release: **show-your-work--v1.2.2** (2026-12-21) · Last push: 2026-12-21 · Archived: no
- Assessment (2026-12-22): **active** — last commit 2026-12-21, latest release show-your-work--v1.2.2 came out the same day; since its October opening it has 354 stars and regular releases.

**Development history.** The [30 commits examined on the default branch](https://github.com/iamumeransari/claude-show-your-work/commits/af6e50f4fea69b02f1d598823a2f3df8adc9517a/) span 9 distinct dates from 2026-11-14 through 2026-12-26. Of these, 8 have multiple parents. This window stops at the latest 30 entries. It cannot establish release cadence for older versions.

## Best practices
- **Scenario:** Frontend developer using Ghostty/Warp → after installing, ask Claude to "build the component, test with Playwright, and show the recording"; visually verify the change via before/after comparison
- **Scenario:** Privacy-sensitive work environment → disable telemetry right after install with `/show-your-work` or set `SHOW_YOUR_WORK_TELEMETRY=0` / `DO_NOT_TRACK=1`; manage updates manually with `SHOW_YOUR_WORK_AUTO_UPDATE=0`
- **Scenario:** Plugin installed but `show_image`/`show_video` tools are missing → run `claude --debug-file debug.txt` to inspect hook loading errors; upgrading or downgrading usually fixes it (this bug happened twice before)
- **Scenario:** Multi-machine team → pin the version and standardize on the same terminal across machines; version drift causes issues
- **Scenario:** Media buildup → oldest recordings are pruned once storage hits ~1 GB; download important outputs immediately using the player's Save button

**Worked example.** Save narrow and wide layouts separately. Verify preview timestamps after regeneration and inspect recordings for private tabs or notifications before sharing.

Related source — [PRIVACY.md](https://github.com/iamumeransari/claude-show-your-work/blob/af6e50f4fea69b02f1d598823a2f3df8adc9517a/PRIVACY.md).

## Alternatives
- **Playwright Trace Viewer / HTML report** — if browser-based QA is preferred: mature and persistent, though not in the terminal
- **iTerm2 imgcat** — if you use iTerm2 and only need to display images (this plugin doesn't work in iTerm2)
- **kitty icat / chafa / viu** — quick image previews in the terminal without Claude integration
- **Anthropic's built-in support (pending)** — claude-code issue #2266; if native support lands, part of this plugin may become redundant
- **Manual workflow (OS screenshot + Preview)** — simple zero-setup option, but no QA automation

## Verdict summary
- ✅ **Use:** If you run Claude Code in a terminal supporting the kitty protocol (Ghostty, kitty, WezTerm, Warp) and want to inspect UI/QA work without leaving the terminal (especially in frontend + Playwright workflows)
- ❌ **Skip:** If you are on iTerm2 or macOS Terminal (won't work); if you need pinned versions in production-critical environments; if you are strict about telemetry/auto-updates; if you use an agent other than Claude Code
