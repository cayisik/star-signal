# hyperframes — An open-source, agent-first video rendering framework that turns HTML/CSS pages into deterministic MP4 videos

**Repo:** https://github.com/heygen-com/hyperframes · **Language:** TypeScript · **License:** Apache-2.0

## What does it do?
You author a video as an HTML file, adding attributes such as `data-start`, `data-duration`, and `data-track-index` to elements and hooking up animations (GSAP, Lottie, CSS, Three.js, WAAPI…). HyperFrames renders this frame-by-frame in headless Chrome and encodes it into an MP4 with FFmpeg—producing the exact same video from the same input every time. Developed by HeyGen, it is specifically designed for AI coding agents to generate videos (with 21 built-in agent skills).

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
- **Live (2026-12-03):** Stars: **95,006** · Forks: **8,949** · Open issues/PRs: **318** · Last push: 2026-12-03 · Latest release: **v0.10.10** (2026-12-02)
- Last commit: Oct 15, 2026 (today) · Stars: ~64.1k · Open issues: 92 (open PRs: 195) · Latest release: v0.8.161 (Oct 15, 2026)
- Assessment: **active** — 64k stars and 5,590 commits in 7 months; very high development velocity and rapid release cadence

## Best practices
- **Video generation with Claude Code:** Install the versioned plugin via the marketplace → start with `/hyperframes:hyperframes`; for other agents (including OpenCode), install the core set with `npx skills add heygen-com/hyperframes` and keep it updated via `npx hyperframes skills update`
- **Initial project loop:** `npx hyperframes init my-video` → `preview` (live reload in browser) → `lint`/`check` → `render`; always iterate in preview and save expensive renders for last
- **Pre-render validation:** Catch overlapping text, leaked prompt text, and missing assets with `lint` + `validate` so you don't waste renders
- **Prefer ready-made blocks:** Before hand-coding effects or transitions, check `hyperframes add <block>` / catalog—this prevents the agent from over-engineering with Three.js/Lottie
- **Follow media rules:** Never manually control video/audio (`play`/`pause`/`currentTime`) from scripts—the framework owns playback; wrap video elements in a wrapper `div` for animations
- **Production at scale:** Use AWS Lambda rendering (`lambda deploy/render`) or HeyGen cloud rendering for volume; set up deterministic video regression tests in CI

## Alternatives
- **Remotion** — Choose this over HyperFrames if you are a React team wanting a mature ecosystem (Remotion Lambda, templates, tutorials) and JSX-based authoring (note: source-available commercial license)
- **Revideo / Motion Canvas** — If you want completely free, open-source video/motion graphics authored in TypeScript
- **After Effects (+ Bodymovin/Templater)** — For designer-crafted cinematic quality and fine-grained manual control
- **FFmpeg / MoviePy scripts** — Simple concatenation/trimming pipelines don't need a framework at all
- **HeyGen (SaaS)** — For marketing videos requiring avatars, dubbing, and publishing; HyperFrames can be used alongside it as a rendering layer

## Verdict summary
- ✅ **Use:** With teams that know HTML/CSS; for automated or scaled video generation with agents; for deterministic motion graphics in CI; when you want to version brand videos as code
- ❌ **Skip:** For non-coding end users; for end-to-end productions requiring avatars, dubbing, and publishing; for teams invested in React wanting a mature ecosystem; for one-off heavy cinematic 3D projects
