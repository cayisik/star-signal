# hyperframes — An open-source, agent-first video rendering framework that turns HTML/CSS pages into deterministic MP4 videos

**Repo:** https://github.com/heygen-com/hyperframes · **Language:** TypeScript · **License:** Apache-2.0

## What does it do?
You author a video as an HTML file, adding attributes such as `data-start`, `data-duration`, and `data-track-index` to elements and hooking up animations (GSAP, Lottie, CSS, Three.js, WAAPI…). HyperFrames renders this frame-by-frame in headless Chrome and encodes it into an MP4 with FFmpeg—producing the exact same video from the same input every time. Developed by HeyGen, it is specifically designed for AI coding agents to generate videos (with 21 built-in agent skills).

**Setup.** See [package.json](https://github.com/heygen-com/hyperframes/blob/5f22c7d692a1ab2b87de4f9c2e947c8c8fa002ec/package.json) for the declared environment. Version constraint — `bun 1.4.4`. The dependency list includes `yaml`. Package scripts include `dev`, `build`, `build:core` and `build:lambda-handler`. Inspect what these names invoke before testing a local change.

**Repository layout.** Of 12337 files in the [inspected Git tree](https://github.com/heygen-com/hyperframes/tree/5f22c7d692a1ab2b87de4f9c2e947c8c8fa002ec), 32 sit at the root. Leading directories by file count include `packages/` (7734), `registry/` (1695) and `docs/` (1443). The most frequent extensions under `packages/` account for 5864 `.ts`, 637 `.tsx` and 342 `.html` files. 3849 source files match test naming patterns, including [scripts/tsc-build.test.mjs](https://github.com/heygen-com/hyperframes/blob/5f22c7d692a1ab2b87de4f9c2e947c8c8fa002ec/scripts/tsc-build.test.mjs) and [scripts/cli-options.test.ts](https://github.com/heygen-com/hyperframes/blob/5f22c7d692a1ab2b87de4f9c2e947c8c8fa002ec/scripts/cli-options.test.ts). This counts files, not test cases or coverage. There are 33 GitHub Actions definitions. See [.github/workflows/ci.yml](https://github.com/heygen-com/hyperframes/blob/5f22c7d692a1ab2b87de4f9c2e947c8c8fa002ec/.github/workflows/ci.yml) and [.github/workflows/docs.yml](https://github.com/heygen-com/hyperframes/blob/5f22c7d692a1ab2b87de4f9c2e947c8c8fa002ec/.github/workflows/docs.yml) for triggers and runner environments.

## Use cases
- Generating videos from prompts using AI agents (Claude Code, Codex, Cursor, Gemini CLI, OpenCode)
- Product launch/promo videos and website walkthroughs (using the site's own visuals)
- PR-to-video: turning GitHub pull requests into narrated change summaries
- Social media videos: kinetic captions, overlays, and music-synced content
- Data visualization: animated charts, chart races, and maps
- Automated, deterministic motion graphics production pipelines in CI/CD

## Pros
- HTML-native: no build step; `index.html` plays and previews directly in the browser without enforcing a proprietary timeline format
- Agent-first: 21 skills, MCP support, and a non-interactive CLI—takes HTML as input, which agents already write fluently
- Deterministic rendering: frame-by-frame capture makes it reliable for CI, regression testing, and automated production
- Adapter-based animation: GSAP, CSS, Lottie, Three.js, Anime.js, WAAPI, or your own runtime
- Apache-2.0: no per-render fees or commercial usage thresholds (a clear advantage over Remotion's proprietary license)
- Rich flagship ecosystem: catalog (ready-made blocks), Studio, AWS Lambda distributed rendering, and HeyGen cloud rendering; used in production by HeyGen, tldraw, and TanStack

## Cons
- Young project (founded March 2026, still at 0.x): APIs may change, and it lags far behind Remotion in ecosystem, templates, and tutorials
- Slow single-machine rendering: an independent review reported a 30s 1080p video taking ~3 minutes locally
- Agent output can be inconsistent: community feedback calls it "token-hungry, slow, and weaker in design than Remotion"; agents can overcomplicate simple motion with Three.js/Lottie
- Requires code: not a no-code end-user product; requires a dev environment, Node 22+, and FFmpeg
- Render layer only: no copywriting, avatars, or multi-platform publishing; output is a single MP4 (multi-format fan-out is out of scope)
- Very rapid development (multiple releases per day) = frequent breaking change risk; full clones are heavy due to ~240MB of test videos in Git LFS

## Repo health
- **Data as of 2026-12-22:** Stars: **111,674** · Forks: **10,484** · Open issues/PRs: **303** · Last commit: **2026-12-22** · Latest release: **v0.10.60** (2026-12-22) · Last push: 2026-12-22 · Archived: no
- Assessment (2026-12-22): **active** — 2026-12-22 both a new commit and v0.10.60 came out; daily development and release pace continue.

## Best practices
- **Video generation with Claude Code:** Install the versioned plugin via the marketplace → start with `/hyperframes:hyperframes`; for other agents (including OpenCode), install the core set with `npx skills add heygen-com/hyperframes` and keep it updated via `npx hyperframes skills update`
- **Initial project loop:** `npx hyperframes init my-video` → `preview` (live reload in browser) → `lint`/`check` → `render`; always iterate in preview and save expensive renders for last
- **Pre-render validation:** Catch overlapping text, leaked prompt text, and missing assets with `lint` + `validate` so you don't waste renders
- **Prefer ready-made blocks:** Before hand-coding effects or transitions, check `hyperframes add <block>` / catalog—this prevents the agent from over-engineering with Three.js/Lottie
- **Follow media rules:** Never manually control video/audio (`play`/`pause`/`currentTime`) from scripts—the framework owns playback; wrap video elements in a wrapper `div` for animations
- **Production at scale:** Use AWS Lambda rendering (`lambda deploy/render`) or HeyGen cloud rendering for volume; set up deterministic video regression tests in CI

**Worked example.** Preload fonts and images. Compare a direct seek to the middle frame against continuous playback. Isolate animations using independent clocks if they diverge.

Related source — [DESIGN.md](https://github.com/heygen-com/hyperframes/blob/5f22c7d692a1ab2b87de4f9c2e947c8c8fa002ec/DESIGN.md).

## Alternatives

- **[bloodshot](https://star-signal.winternai.workers.dev/en/repos/bloodshot/)** — a code-first film studio written in Blood that compiles each film to a single ~5 MB native binary instead of clicking through five apps.
- **[motionscript](https://star-signal.winternai.workers.dev/en/repos/motionscript/)** — A command-line renderer for JavaScript and TypeScript video scenes.
- **[motionmaxxing](https://star-signal.winternai.workers.dev/en/repos/motionmaxxing/)** — Use this for layout and animation timing guidance when building motion graphics with a coding agent.
- **[openfilm](https://star-signal.winternai.workers.dev/en/repos/openfilm/)** — Open-source tool that turns a coding agent into a video agent, authoring films as HTML pages and an editable film.html.
- **[cinecode](https://star-signal.winternai.workers.dev/en/repos/cinecode/)** — Choose this to build a film scene by scene and edit the code that draws each frame.

## Verdict summary
- ✅ **Use:** With teams that know HTML/CSS; for automated or scaled video generation with agents; for deterministic motion graphics in CI; when you want to version brand videos as code
- ❌ **Skip:** For non-coding end users; for end-to-end productions requiring avatars, dubbing, and publishing; for teams invested in React wanting a mature ecosystem; for one-off heavy cinematic 3D projects
