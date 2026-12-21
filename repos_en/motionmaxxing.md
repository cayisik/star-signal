# motionmaxxing — an agent skill that gets AI agents to produce "motion-designer-crafted-looking" videos

**Repo:** https://github.com/Tejashmakwana/motionmaxxing · **Language:** JavaScript (Node + Python scripts) · **License:** Apache-2.0 (with an embedded GSAP exception)

## What does it do?
motionmaxxing is a skill directory that teaches motion graphics production to Claude Code or any AI agent that reads `SKILL.md`. You provide a website; it automatically captures brand identity (logo, colors, typography, screenshots), drafts the concept and storyboard, builds the film with plain HTML + GSAP, and renders it locally frame by frame using Chrome + ffmpeg. Output: `final.mp4`, editable `index.html`, storyboard, and a "what I did, what's missing" report.

## Use cases
- Generating 15–30s launch films / product promos from a product website
- Brand stings and kinetic typography pieces (e.g., a 6s single "hero" moment with real 3D)
- Scoring an existing "mid" AI video (slop / mid / maxxed) and fixing it with gates
- Vertical (1080x1440) promo videos for social media
- Learning motion design: reading the measured easing/rule library as a reference
- Post-render automated QA: detecting dead frames, "page chrome", and overly long end-cards

## Pros
- Solves a real problem: "AI videos look like slide decks" — offers a concrete solution with ~150 rules and 12 measured easings derived from frame-by-frame measurements of 53 professional motion moments
- Self-auditing: scripted gates (G0–G5) print numbers; the agent cannot just say "looks great" and must cite the numbers in `NOTE.md`
- Fully local and lightweight: zero-npm-dependency Node/Python scripts, Chrome + ffmpeg; no cloud, no fees (except optional ElevenLabs)
- No output lock-in: editable `index.html` + deterministic (seek-safe) Motion runtime — source is delivered, not just video
- Agent-agnostic: works with any agent that reads SKILL.md; Claude Code is not required
- Exemplarily honest documentation: `KNOWN-LIMITS.md` explicitly writes what the gates miss, and `HOW-IT-WAS-BUILT.md` documents the research methodology and weaknesses

## Cons
- No maintenance history: repo was opened on October 6, 2026, all content pushed in 2 commits the same day; no updates for 9 days, no releases/tags, no open issues/PRs — the "more coming" promise is not yet verified
- Render performance: WebGL scenes run at ~7–11 fps at 1080p; full-film rendering is slow, and shutter/blur multiplies the cost
- Partial gates: G1 and G4 are inspected visually; lint cannot see text inside canvas/images; the "9/10 A/B" result is from a single rater — a signal, not a benchmark
- License nuance: the repo is Apache-2.0, but embedded GSAP ships under the "GreenSock Standard License" (not open source) — terms must be checked separately for commercial use
- Requires an agent + shell access: not an importable library; debugging burden falls on the agent, with no classic API
- Style/genre limit: measurements are based on short SaaS launch clips (3–7s); statistics may not transfer to corporate/cinematic genres

## Repo health
- **Live (2026-12-03):** Stars: **1,970** · Forks: **198** · Open issues/PRs: **5** · Last push: 2026-10-06 · Latest release: none
- Last commit: 2026-10-06 · Stars: 529 · Open issues: 0 · Latest release: none (no tags/releases)
- 47 forks · 2 commits (both on launch day) · ~21.8 MB (including media) · According to Trendshift, +158 stars in a single day on October 12 (viral spike)
- Assessment: **new / uncertain** — high star momentum, but technically "silent after a single push"; regular maintenance is not yet proven (neither clearly active nor dormant)

## Best practices
- **Scenario:** Launch film from your website → **How to use:** `/motionmaxxing make a 20s launch film for <URL>; show the concept and storyboard first` — use the pre-build approval gate and ask at the concept stage while changes are cheap
- **Scenario:** Real product UI cannot be captured → **How to use:** Rebuild true-to-scale iPhone/lock screens with the runtime's `native-ui` module; keep text ≥ 0.04 H and elements ≥ 0.55 W for G1
- **Scenario:** Fixing an existing AI video → **How to use:** Pass `draft.mp4` + `index.html` and say "score slop/mid/maxxed, run the gates, and fix"; verify the G0–G5 numbers in `NOTE.md`
- **Scenario:** Adding gates to your own QA pipeline → **How to use:** Run `look.py` and `lint.mjs` standalone (dead frames > 3, end hold > 1.4s, page chrome = red) and call them post-render in CI
- **Scenario:** Film with audio → **How to use:** Build the `voice.py` → `sync.mjs` → `mix.py` (-14 LUFS / -1 dBTP) chain with `ELEVENLABS_API_KEY`; check short SFX by ear since the normalizer can distort them

## Alternatives
- **LottieFiles/motion-design-skill** — if you need UI/product animations (micro-interactions, easing tokens) rather than film
- **Higgsfield motion design skill + MCP** — if you want AI to generate the scene itself (paid credits); motionmaxxing renders HTML rather than generating video
- **motion-video-kit** — similar process skill; a lightweight alternative for the same workflow if motionmaxxing's opinionated style does not suit you
- **Remotion (React)** — if you want to integrate data-driven, code-based video into your existing JS/CI infrastructure
- **After Effects + manual work** — if broadcast quality, complex compositing, and full control are required (no integration with this skill)

## Verdict summary
- ✅ **Use:** If you use Claude Code (or an agent that reads SKILL.md) and want to quickly produce "deliberate-looking" promo films; if you want local, free, editable HTML output; or if you want to learn motion rules or borrow its QA gates.
- ❌ **Skip:** If you need long-term maintenance/stability guarantees (9-day-old repo, single push); if you cannot take on the GSAP license exception in commercial production without legal approval; if integration into an After Effects / broadcast pipeline is required; or if you want live-action / AI video generation rather than code-rendered film.
