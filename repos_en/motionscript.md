# motionscript — A command-line renderer for JavaScript and TypeScript video scenes

**Repo:** https://github.com/egoist/motionscript · **Language:** Go · **License:** Unspecified

## What does it do?
MotionScript previews and renders scene files including TSX through the mos command. The Go tool uses an embedded JavaScript engine and system video encoders.

## Use cases
- Animate charts from JSON data.
- Extract a cover frame from a scene.
- Tune title animation timing.

## Pros
- Requires neither Node.js nor Chrome.
- The preview refreshes on save.
- CPU rendering is available when GPU rendering fails.

## Cons
- TSX support does not guarantee browser DOM APIs.
- Encoding depends on the OS. Linux uses GStreamer.
- CPU rendering can take longer.
- No explicit repository license was found. Confirm redistribution rights.

## Repo health
- **Data as of 2026-12-28:** Stars: **291** · Forks: **13** · Open issues/PRs: **4** · Last commit: [2026-12-09](https://github.com/egoist/motionscript/commit/5b57b790cb43a221b0ace1eb576f5797badbd123) · Latest release: [v0.1.2](https://github.com/egoist/motionscript/releases/tag/v0.1.2) (2026-12-09) · Last push: 2026-12-09 · Archived: no · [GitHub](https://github.com/egoist/motionscript)
- Assessment (2026-12-28): Early release. Test a short export on the target system before production.

## Best practices
- **Scenario:** Timing → **How to use:** Step through the transition with mos preview video.tsx.
- **Scenario:** Cover → **How to use:** Inspect frame 45 with mos still video.tsx --frame 45 -o thumb.png.
- **Scenario:** Delivery → **How to use:** After mos render video.tsx -o out.mp4, check audio sync in the target player.

## Alternatives
- **Remotion** — for browser-based React components.
- **FFmpeg** — for batch conversion of existing clips.

## Verdict summary
- ✅ **Use:** If you want code-driven video with native preview and no browser installation.
- ❌ **Skip:** If scenes depend on browser APIs or you need explicit redistribution rights.
