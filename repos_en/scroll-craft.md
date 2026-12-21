# scroll-craft — A skill that teaches AI agents to design distinctive, scroll-driven web pages

**Repo:** https://github.com/nateherkai/scroll-craft · **Language:** JavaScript · **License:** MIT

## What does it do?
scroll-craft equips coding agents like Codex and Claude Code with a design process, references, an engine, and verification tools for building long-form, interactive, scroll-driven web pages. It prescribes eight distinct page structures, a bespoke interaction per project, and a divergence check against previous pages. It is not a web framework, but a design/implementation skill that guides the agent and inspects the generated page with local tooling.

## Use cases
- Product and brand landing pages
- Visual narrative scrollytelling pages
- Portfolio and campaign sites
- Scroll-driven video/animation experiences
- Reducing repetitive design patterns in teams shipping multiple sites

## Pros
- Includes concrete standards and examples for design, originality, and typography
- Eight distinct page structures encourage non-cookie-cutter layouts
- Headless browser checks can catch dead scroll zones, contrast, readability, and video playback issues
- Includes both a Claude Code plugin and a skill installer for Codex/other agents
- MIT-licensed; references, scripts, templates, and engine files come bundled together

## Cons
- Intentionally opinionated and restrictive; can be over-engineered for standard landing pages or simple sites
- Requires Node.js 18+, full ffmpeg, Playwright, and Chrome; the setup and verification toolchain is not lightweight
- Generated media/asset costs are not free: an optional KIE API key can be used for image generation, though working with your own assets is free
- **Limited platform verification:** The README states that the scripts search Windows/macOS/Linux paths, but have only been built and tested on Windows
- Scroll-driven animated pages still require manual human testing for performance, accessibility, and mobile experience; automated checks do not fully cover these
- Repo was opened on August 22, 2026; last commit was September 30, 2026. Long-term maintenance support is not yet clear

## Repo health
- **Live (2026-12-03):** Stars: **5,688** · Forks: **796** · Open issues/PRs: **33** · Last push: 2026-09-30 · Latest release: none
- Last commit: **September 30, 2026** · Stars: **4,114** · Open issues: **11** · Latest release: **No GitHub Release** (latest tag `nateherk-design--v0.2.0`; the README describes 0.3.0 features)
- Assessment: **Early stage; last code update was roughly a month ago.** Stars and example sites show interest, but regular maintenance and long-term usage track record are limited.

## Best practices
- **New brand site:** Provide product facts, target audience, and brand guidelines; apply the design principles without copying copy or assets from example sites.
- **Setup:** Run `doctor.mjs` and `workspace.mjs --ensure` before your first build; verify that ffmpeg and Playwright are detected properly.
- **Originality:** Keep a fingerprint log; plan each new design to differ from previous projects across at least four dimensions.
- **Mobile release:** Test the phone layout and actual scroll flow on a real device; separately verify reduced-motion and keyboard accessibility.
- **Cost control:** Approve the asset plan before generating visuals; limit KIE API usage or supply your own images.

## Alternatives
- **GSAP official skills** — for general GSAP APIs and animation patterns when a full-page design methodology is unnecessary.
- **Framer Motion** — for smaller UI animations inside React.
- **Webflow/Framer** — if you prefer a visual editor over a coding agent.
- **Remotion** — for generating programmatic video instead of a web page.

## Verdict summary
- ✅ **Use:** You want to produce visually ambitious, page-specific scroll experiences with an agent and are willing to invest time in the design and setup workflow.
- ❌ **Skip:** You want to quickly build a simple, low-motion landing page or are looking for a proven cross-platform workflow.
