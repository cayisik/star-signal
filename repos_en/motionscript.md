# motionscript — A command-line renderer for JavaScript and TypeScript video scenes

**Repo:** https://github.com/egoist/motionscript · **Language:** Go · **License:** None — the repo has no license file

## What does it do?
MotionScript is a command line tool called `mos` that turns JavaScript or TypeScript scenes into video. It works as one program without a browser, Node.js or ffmpeg. Preview refreshes on save, and you can export a PNG frame or MP4. Scenes use React-like JSX but are not real browser pages.

A scene is code that follows a timeline: text is here on one frame and there on another. The tool calculates frames and gives them to the system video encoder. macOS uses AVFoundation, Windows Media Foundation and Linux GStreamer, so ffmpeg is not downloaded. On Linux, remember that dependency when reading "nothing else needed".

`mos preview` opens a window, moves through time and refreshes on save. `mos still` creates one frame and `mos frames` all as images. They are the cheapest way to catch clipped text before a long render.

## Use cases
- Produce motion graphics from data.
- Make a short title animation in code.
- Take a cover frame from a video.
- Have an agent draft video in TSX.
- Make the same short chart clip from weekly JSON.
- Use an image sequence in another editor.
- Study how a new drawing engine reads React-like code.

## Pros
- **Easy to move:** the single-file tool targets Mac, Windows and Linux.
- **Live preview:** step through frames and refresh on save.
- **Built-in agent guide:** `mos skill` shows the rules.
- **A CPU path exists without a GPU;** the operating system encodes video.
- **Writing help is included:** `mos init` puts TypeScript definitions in a project, so an editor shows real features instead of guessed CSS.
- **Sound can be made in code:** `synthSound` prepares small effects, while WAV, MP3 and other files can be read.
- **Still frames can be reused:** recognizing unchanged frames may shorten work when a title stays on screen.
- **Update checks can stop:** set `MOS_NO_UPDATE_CHECK=1` and stay on a chosen version.

## Cons
- **There is no license:** visible source does not state permission to use it in products or distribute changes ([#2](https://github.com/egoist/motionscript/issues/2)).
- **Browser features may not work:** the DOM and all npm libraries are not supported.
- **Open visual bugs:** radial gradients below 1 become solid (#3), and hidden back faces can fail in 3D rotation (#4).
- **A fix for automatic CPU fallback is waiting** (PR #5).
- **Maintenance stopped:** main has not changed since December 9; 0.1.2 is an early release.
- **React knowledge can mislead:** JSX looks familiar, but browser layout and every CSS feature are not present. A copied web component may shift or disappear.
- **Encoding differs by computer:** one scene may vary in size, color or speed on Mac and Linux, so choose the delivery machine early.
- **The community is small:** maintenance stopped with five items open, and you may need to find answers in source.
- **Permission matters early:** rights to a video you make and to copy the tool are separate, and neither has a written explanation here.

## Repo health
- **Data as of 2026-12-30:** Stars: **293** · Forks: **13** · Open issues/PRs: **4** · Last commit: [2026-12-09](https://github.com/egoist/motionscript/commit/5b57b790cb43a221b0ace1eb576f5797badbd123) · Latest release: [v0.1.2](https://github.com/egoist/motionscript/releases/tag/v0.1.2) (2026-12-09) · Last push: 2026-12-09 · Archived: no · [GitHub](https://github.com/egoist/motionscript)
- Assessment (2026-12-30): **quiet** — opened on December 9, 2026 and last changed the same day. The documentation and items were reviewed; no video was produced.

## Best practices
- **Scenario:** Personal trial → **How to use:** Start with `mos init` and check three frames using `mos still`.
- **Scenario:** Gradient → **How to use:** Give radial radius in pixels, not a ratio such as `0.5`.
- **Scenario:** Release work → **How to use:** Ask the author for a written license before commercial use or distribution.
- **Scenario:** Setup → **How to use:** Read the script and choose a `MOS_VERSION`. Add the binary version to project notes.
- **Scenario:** Text check → **How to use:** Try the longest title and accented letters on the first frame. Open `mos still` at full size and look for clipping.
- **Scenario:** Gradient → **How to use:** Center uses a ratio while radius acts like pixels. Do not treat them as one unit before #3 closes.
- **Scenario:** 3D card → **How to use:** Test the fault in #4 when nesting front and back turns. Hide the back at a chosen frame yourself if needed.
- **Scenario:** Server without graphics → **How to use:** Try one second first. State the CPU option or wait for the fix if automatic fallback fails.
- **Scenario:** Way out → **How to use:** Keep data and text in separate JSON, making a move to Remotion or hyperframes easier if the project stops.

## Alternatives

- **[bloodshot](https://star-signal.winternai.workers.dev/en/repos/bloodshot/)** — a code-first film studio written in Blood that compiles each film to a single ~5 MB native binary instead of clicking through five apps.
- **[hyperframes](https://star-signal.winternai.workers.dev/en/repos/hyperframes/)** — An open-source, agent-first video rendering framework that turns HTML/CSS pages into deterministic MP4 videos.
- **[motionmaxxing](https://star-signal.winternai.workers.dev/en/repos/motionmaxxing/)** — Use this for layout and animation timing guidance when building motion graphics with a coding agent.

## Verdict summary
- ✅ **Use:** If you want to privately try browserless code video and study its structure.
- ❌ **Skip:** If you need commercial permission, continuing maintenance or complete browser compatibility.
