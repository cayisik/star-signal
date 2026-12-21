# scroll-world — an agent skill that turns a brand into a seamless, scroll-driven AI-generated 3D world landing page

**Repo:** https://github.com/oso95/scroll-world · **Language:** JavaScript · **License:** MIT

## What does it do?
This is a "skill" package built for Claude Code, Codex, and `SKILL.md`-compatible agents: like Apple product pages, it builds a promo site where scrolling dives the camera from outside into a scene and flies seamlessly into the next one. The visuals are not real-time 3D; AI-generated isometric diorama stops and camera transition videos are scrubbed by scroll position via a vanilla JS engine. Its most critical mechanism is the "seam rule": transition clips are generated not from original images, but from the actual rendered last/first frames of adjacent clips so transitions never jump. The tool generates images via Higgsfield (or Codex CLI with a ChatGPT subscription) and videos via paid APIs—Monid (Seedance) by default, with Higgsfield/Kling as fallbacks.

## Use cases
- Brand storytelling and product launch landing pages: walking through a production line in a single continuous fly-through (Pearl & Co. tea shop, BELVEDERE residential demo)
- Interactive showcases for businesses with physical spaces: hotels, restaurant chains, factories, logistics, real estate
- Fast, impressive pre-pitch previews/prototypes for design studios and agencies
- Generating an additional 9:16 vertical clip chain for mobile to provide natural framing instead of cropped video on phones
- Dropping the standalone `scrub-engine.js` into Next.js, Vue, plain HTML, or Python-served pages (framework-agnostic)

## Pros
- Packages the hard parts (frame-aligned seams + consistent art direction + prompts + scrub engine) into one procedure; the repo contains `SKILL.md` and 5 reference files with no dependency bloat
- Lightweight, portable scroll engine: blob-seek, lazy loading, seam crossfades; real-world gotchas like `prefers-reduced-motion` and CSP are documented
- Cost gate before spending: asks for scenes, camera style, and mobile options, compares the estimated cost against your live balance, and won't generate without approval
- Image generation can ride on an existing subscription: if Codex CLI is present, stops can be generated with GPT Image via a ChatGPT subscription
- MIT license and framework independence; gained rapid attention in 2026 (500K+ view posts on X, numerous community reviews)

## Cons
- Dependent on paid external services: a 6-scene 1080p chain on default Monid costs ~$27; Higgsfield credits share fallback billing, and a mobile chain roughly doubles video generation cost. Does not run fully free/locally
- No cheap iteration: changing content or scenes means regenerating video; every tweak costs money and wait time. No "edit text, update page" workflow
- Maintenance risk: no commits since July 29, 2026, zero published releases, some of the 11 open issues are spam; dependency on short-lived external APIs (Monid/Higgsfield) is fragile
- Output quality isn't guaranteed: AI video object drift, messy endings, 503 errors, and Seedance content filters may require retries
- Heavy media and performance concerns: decoding/seeking can stutter on mobile (mobile is still beta); video weight demands extra work for SEO, accessibility, and low-bandwidth users
- Not for every site: expensive overkill for SaaS/corporate sites needing real-time interaction, data, forms, or frequent updates; requires a story with at least 5–7 strong physical scenes

## Repo health
- Last commit: July 29, 2026 · Stars: **11,958** · Open issues: **11** · Latest release: none (releases 404)
- Assessment: stagnant — created July 6, 2026, with no new commits for ~5 months; among the 11 open issues, real bugs like CSP/`prefers-reduced-motion` and frame-ratio mismatches sit unanswered.
- Very small repo footprint (~49 KB skill, 13 commits): a single-maintainer project that spiked quickly and stopped.

## Best practices
- **Keep the first run small:** Start with 3 scenes + desktop only; verify the cost-estimate approval screen and validate the flow (fly-through, copy, CTA) before enabling the mobile 9:16 chain.
- **Lock down art direction:** Generate all scene stops before approving and inspect consistency (style prefix, lighting, palette); retry any weak stops before moving to video generation.
- **Lock seams with actual frames:** Generate transition clips from boundary frames extracted via `ffmpeg` from neighboring clips rather than the original artwork; don't skip this step by relying on `scrub-engine.js` crossfades.
- **Pre-launch field checks:** Test CSP `media-src` permissions, `prefers-reduced-motion` behavior, posters, and scroll/seek stutter on a real iPhone Safari device; serve video with modern codecs + posters and lazy loading.
- **Sustainable production:** Version generated clips/scenes in your repo and copy/pin `scrub-engine.js` into the project; if external CLI schemas change, patch in one place instead of being forced to regenerate.

## Alternatives
- **ScrollyVideo.js** — if you already shot/generated the video yourself and only need a scroll-scrub player without seams or a prompt pipeline
- **GSAP ScrollTrigger + image sequences / Three.js** — if you want true interactivity, continuous control, or lighter frame sequences on mobile without heavy video payloads
- **Framer / Webflow / simple landing page template** — sufficient for a budget-constrained, frequently updated standard corporate site; scroll-world would be using a sledgehammer to crack a nut
- **Direct AI video tools (Higgsfield, Seedance, Kling) + manual editing** — if you only need one or two hero videos and don't need an agent skill or structured pipeline
- **Traditional motion/3D studio** — for brand-critical, bespoke, high-craft productions; scroll-world is a prototype accelerator, not a studio replacement

## Verdict summary
- ✅ **Use if:** You want an impressive landing page prototype for a brand with physical spaces, and AI image/video generation budgets (at least tens of dollars) plus wait times aren't an issue; you want to set it up with Claude Code/Codex and adopt the frame-aligned seam and cost-gate workflow directly.
- ❌ **Skip if:** You need a free/local solution or frequently updated content; you can't tolerate external service bills and stalled maintenance risk; you need real-time interaction, data, or forms; you're looking for long-term active maintenance and release guarantees.
