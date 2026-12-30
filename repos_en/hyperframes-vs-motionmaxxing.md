# HyperFrames vs motionmaxxing — A comparison of two agent workflows that generate video from HTML

Date: 2026-10-15

> ↗ Comparison note: this entry points to the `heygen-com/hyperframes` page; a separate `repos/hyperframes.md` record in the archive goes to the same URL. Both are intentional: one is a framework analysis, and this file is a HyperFrames–motionmaxxing comparison.

## Repo health
- **hyperframes** · **Data as of 2026-12-22:** Stars: **111,674** · Forks: **10,484** · Open issues/PRs: **303** · Last commit: **2026-12-22** · Latest release: **v0.10.60** (2026-12-22) · Last push: 2026-12-22 · Archived: no
- **motionmaxxing** · **Data as of 2026-12-22:** Stars: **2,350** · Forks: **249** · Open issues/PRs: **5** · Last commit: **2026-10-06** · Latest release: **none** · Last push: 2026-10-06 · Archived: no

**Development history.** The [30 commits examined on the default branch](https://github.com/heygen-com/hyperframes/commits/5f22c7d692a1ab2b87de4f9c2e947c8c8fa002ec/) fall on a single date, 2026-12-30. Of these, 0 have multiple parents. Initial upload fixes are a weak predictor of future response times.

## In one sentence
- **HyperFrames (HeyGen):** A company-backed, open-source rendering framework with a broad ecosystem that turns HTML/CSS/JS into deterministic MP4s — **the infrastructure layer**.
- **motionmaxxing:** A standalone agent skill with measured motion rules and QA gates that uses the same rendering technique, but whose real value is producing "films that look like design decisions were made" — **the taste/audit layer**.

## Quick comparison (2026-10-15)
| | HyperFrames | motionmaxxing |
|---|---|---|
| Repo | heygen-com/hyperframes | Tejashmakwana/motionmaxxing |
| Owner | HeyGen (company) | Tejas Makwana (individual; linked to the FinalMotion product) |
| Language | TypeScript | JavaScript (+ Python scripts) |
| License | Apache-2.0 | Apache-2.0 (bundled GSAP: GreenSock Standard License) |
| Stars / Forks | 64.0k / 5.7k | 529 / 47 |
| Open issues | 287 | 0 |
| Created / last commit | Mar 10, 2026 / 2026-10-15 | Oct 6, 2026 / launch day (quiet for 9 days) |
| Latest release | v0.8.160 (2026-10-15) | none (no tags/releases) |
| Repo size | ~504 MB | ~22 MB |
| Setup | CLI/npx, npm packages, Docker, Studio app | git clone + install.sh (skill folder) |
| Requirements | Node 22+, FFmpeg (+Docker optional) | Node 22+, Python 3, ffmpeg, Chrome |

## Philosophy and approach
- **HyperFrames:** "HTML is the format of video." Composition = DOM + `data-` timing attributes; animation adapters (GSAP, Lottie, Three.js, Anime.js, CSS, WAAPI…); frame-by-frame seek in headless Chrome + FFmpeg encode. Inputs: website URL, GitHub PR, Figma, brief, existing footage, music. Ecosystem: core/engine/producer/studio/player packages, MCP, Claude/Codex plugins, Vercel template, HeyGen cloud render. In production at HeyGen; adopters include tldraw and TanStack.
- **motionmaxxing:** "Video should look decided." ~150 rules and 12 measured eases derived from frame-by-frame measurements of 53 professional moments; slop autopsy (25 patterns); 10-step protocol; G0–G5 gates; page-chrome lint; `NOTE.md` honesty report. Has its own small runtime (`motion.js` + GSAP, hero3d, native-ui) and a zero-dependency script toolbox.

**Setup.** See [package.json](https://github.com/heygen-com/hyperframes/blob/5f22c7d692a1ab2b87de4f9c2e947c8c8fa002ec/package.json) for the declared environment. Version constraint — `bun 1.4.4`. The dependency list includes `yaml`. Package scripts include `dev`, `build`, `build:core` and `build:lambda-handler`. Inspect what these names invoke before testing a local change.

## Strengths / weaknesses
- **HyperFrames strengths:** Maturity and daily releases; ecosystem and adapter diversity; Studio (visual editor); cloud render; Docker/CI; preview–render parity; corporate backing.
- **HyperFrames weaknesses:** 287 open issues (large surface area); dependency on a corporate framework; no taste/audit layer—does not guarantee output looks "decided"; using the GSAP adapter brings GSAP licensing considerations.
- **motionmaxxing strengths:** Ready-made taste/QA layer; zero dependencies; single-folder install; measured motion findings (educational value); gates + honesty report; free and fully local.
- **motionmaxxing weaknesses:** No maintenance track record (9 days, 2 commits, solo developer, no releases); partial gates (G1/G4 require visual inspection, lint cannot see inside `<canvas>`); WebGL ~7–11 fps; GSAP commercial license nuance; no Studio/cloud/CI integrations.

## When to choose which?
- **Choose HyperFrames:** If you are running a production pipeline or team workflow; need CI, Docker, cloud rendering, or human editing via Studio; want diverse inputs like Figma/PR→video; value long-term maintenance guarantees and adapter flexibility (Lottie/Three/Anime); or are building a product on top of the framework.
- **Choose motionmaxxing:** For one-off launch films that need to look great; for a "score and fix my existing AI slop" workflow; to learn motion rules and QA gates; or to experiment without installing anything beyond Chrome and Node.

## Can they be used together?
Partially. Both use the same core technique (headless Chrome seek + FFmpeg), but they are two separate stacks—you have to pick one as the rendering engine for a given project. Because motionmaxxing's gate scripts expect its own composition structure, they won't plug directly into a HyperFrames project. Realistic combination: use HyperFrames for rendering/ecosystem, and borrow motionmaxxing's rule set (dead frames, page chrome, end hold) as review criteria when evaluating the film. (motionmaxxing already nods to this ecosystem with its "hyperframes" topic tag and "same license" note.)

**Worked example.** Use the same six-second title card. Lock type size and easing to test repeatable rendering. Then change only design guidance. This separates timing drift from visual preference and clarifies each tool's contribution.

Related source — [DESIGN.md](https://github.com/heygen-com/hyperframes/blob/5f22c7d692a1ab2b87de4f9c2e947c8c8fa002ec/DESIGN.md).

## Summary
HyperFrames is **infrastructure**; motionmaxxing is a **taste filter**. HyperFrames wins on scale, maintenance, and integration; motionmaxxing backs up its "looks like design decisions were made" claim with measurements and gates. For a larger team or workflow, pick HyperFrames; for fast, local, and "make it look better" work, pick motionmaxxing.
