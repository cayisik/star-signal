# motionscript — A command-line renderer for JavaScript and TypeScript video scenes

**Repo:** https://github.com/egoist/motionscript · **Language:** Go · **License:** None — the repo has no license file

## What does it do?
MotionScript is a command line tool called `mos` that turns JavaScript or TypeScript scenes into video. It works as one program without a browser, Node.js or ffmpeg. Preview refreshes on save, and you can export a PNG frame or MP4. Scenes use React-like JSX but are not real browser pages.

## Use cases
- Produce motion graphics from data.
- Make a short title animation in code.
- Take a cover frame from a video.
- Have an agent draft video in TSX.

## Pros
- **Easy to move:** the single-file tool targets Mac, Windows and Linux.
- **Live preview:** step through frames and refresh on save.
- **Built-in agent guide:** `mos skill` shows the rules.
- **A CPU path exists without a GPU;** the operating system encodes video.

## Cons
- **There is no license:** visible source does not state permission to use it in products or distribute changes ([#2](https://github.com/egoist/motionscript/issues/2)).
- **Browser features may not work:** the DOM and all npm libraries are not supported.
- **Open visual bugs:** radial gradients below 1 become solid (#3), and hidden back faces can fail in 3D rotation (#4).
- **A fix for automatic CPU fallback is waiting** (PR #5).
- **Maintenance stopped:** main has not changed since December 9; 0.1.2 is an early release.

## Repo health
- **Data as of 2026-12-30:** Stars: **293** · Forks: **13** · Open issues/PRs: **4** · Last commit: [2026-12-09](https://github.com/egoist/motionscript/commit/5b57b790cb43a221b0ace1eb576f5797badbd123) · Latest release: [v0.1.2](https://github.com/egoist/motionscript/releases/tag/v0.1.2) (2026-12-09) · Last push: 2026-12-09 · Archived: no · [GitHub](https://github.com/egoist/motionscript)
- Assessment (2026-12-30): **quiet** — opened on December 9, 2026 and last changed the same day. The documentation and items were reviewed; no video was produced.

## Best practices
- **Scenario:** Personal trial → **How to use:** Start with `mos init` and check three frames using `mos still`.
- **Scenario:** Gradient → **How to use:** Give radial radius in pixels, not a ratio such as `0.5`.
- **Scenario:** Release work → **How to use:** Ask the author for a written license before commercial use or distribution.

## Alternatives
- **Remotion** — If you use React and browser components; check its license separately.
- **hyperframes** — If you want an openly licensed, agent-focused HTML/CSS tool.
- **FFmpeg** — If you will cut and convert existing clips.

## Verdict summary
- ✅ **Use:** If you want to privately try browserless code video and study its structure.
- ❌ **Skip:** If you need commercial permission, continuing maintenance or complete browser compatibility.
