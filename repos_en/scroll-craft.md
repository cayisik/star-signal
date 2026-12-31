# scroll-craft — A skill that teaches AI agents to design distinctive, scroll-driven web pages

**Repo:** https://github.com/nateherkai/scroll-craft · **Language:** JavaScript · **License:** MIT

## What does it do?
scroll-craft equips coding agents like Codex and Claude Code with a design process, references, an engine, and verification tools for building long-form, interactive, scroll-driven web pages. It prescribes eight distinct page structures, a bespoke interaction per project, and a divergence check against previous pages. It is not a web framework, but a design/implementation skill that guides the agent and inspects the generated page with local tooling.

**Repository layout.** Of 34 files in the [inspected Git tree](https://github.com/nateherkai/scroll-craft/tree/75d81f74e83692add18cd7a8a8e078b8a887a579), 5 sit at the root. Leading directories by file count include `plugins/` (25), `media/` (3) and `.claude-plugin/` (1). The most frequent extensions under `plugins/` account for 13 `.md`, 6 `.mjs` and 2 `.html` files.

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
- **Data as of 2026-12-22:** Stars: **6,620** · Forks: **933** · Open issues/PRs: **35** · Last commit: **2026-09-30** · Latest release: **none** · Last push: 2026-09-30 · Archived: no
- Assessment (2026-12-22): **maintained** — Last commit and push 2026-09-30; despite 6,620 stars and 933 forks, no new commit or release since then, 35 open issues/PRs remain.

**Development history.** The [16 commits examined on the default branch](https://github.com/nateherkai/scroll-craft/commits/75d81f74e83692add18cd7a8a8e078b8a887a579/) span 5 distinct dates from 2026-08-22 through 2026-09-30. Of these, 0 have multiple parents. These dates describe Git history. Check your release tag to determine which changes made it into a distributed build.

- [2026-09-30 · 75d81f7](https://github.com/nateherkai/scroll-craft/commit/75d81f74e83692add18cd7a8a8e078b8a887a579) — 158 additions and 30 deletions across 11 files. The largest line changes were in `plugins/nateherk-design/skills/scroll-craft/engine/scrollcraft.js` and `plugins/nateherk-design/skills/scroll-craft/scripts/serve.mjs`.

- [2026-09-04 · 0b81622](https://github.com/nateherkai/scroll-craft/commit/0b816225945e45380397d6a0487efa3c98916858) — 7 additions and 0 deletions across 1 file. Files touched — `README.md`.

- [2026-09-04 · b2a1a6f](https://github.com/nateherkai/scroll-craft/commit/b2a1a6fb9504feb3167e6ccb3afbcbb50ee405e3) — 41 additions and 4 deletions across 1 file. Files touched — `README.md`.

## Best practices

**Checking interface behavior across environments**

Mark the boundaries of the first pinned section on a Scroll Craft page. Capture a baseline at default scale. Adjust only one setting at a time. Zoom, width and input method can interact. Note automatic scale changes when switching displays and distinguish physical pixels from logical width in screenshots.

Define what should appear halfway down the page. Rotate and wait for images to load. A changed document height can shift progress. Repeated text on reverse scrolling or a stuck pinned section suggests stale calculations. Test touch and keyboard paging.

- **New brand site:** Provide product facts, target audience, and brand guidelines; apply the design principles without copying copy or assets from example sites.
- **Setup:** Run `doctor.mjs` and `workspace.mjs --ensure` before your first build; verify that ffmpeg and Playwright are detected properly.
- **Originality:** Keep a fingerprint log; plan each new design to differ from previous projects across at least four dimensions.
- **Mobile release:** Test the phone layout and actual scroll flow on a real device; separately verify reduced-motion and keyboard accessibility.
- **Cost control:** Approve the asset plan before generating visuals; limit KIE API usage or supply your own images.

**Worked example.** Count viewports before a price appears. Verify price and purchase link with reduced motion, then deep-link into the middle. Invisible content without the opening animation suggests excessive dependence on the first frame.

Related source — [EXAMPLES.md](https://github.com/nateherkai/scroll-craft/blob/75d81f74e83692add18cd7a8a8e078b8a887a579/EXAMPLES.md).

**Scope.** We inspected [README.md](https://github.com/nateherkai/scroll-craft/blob/75d81f74e83692add18cd7a8a8e078b8a887a579/README.md) and the corresponding source tree on December 30, 2026. The worked example is a proposed evaluation. We did not run the project or measure performance.

## Alternatives

- **[ai-design-skills](https://star-signal.winternai.workers.dev/en/repos/ai-design-skills/)** — Pre-built skill collection teaching AI coding agents Tailwind-based, single-brand landing page and Figma design rules.
- **[juliobsz-skills](https://star-signal.winternai.workers.dev/en/repos/juliobsz-skills/)** — an agent skill that builds award-caliber websites from a one-line brief.
- **[scroll-world](https://star-signal.winternai.workers.dev/en/repos/scroll-world/)** — an agent skill that turns a brand into a seamless, scroll-driven AI-generated 3D world landing page.

## Verdict summary
- ✅ **Use:** You want to produce visually ambitious, page-specific scroll experiences with an agent and are willing to invest time in the design and setup workflow.
- ❌ **Skip:** You want to quickly build a simple, low-motion landing page or are looking for a proven cross-platform workflow.
