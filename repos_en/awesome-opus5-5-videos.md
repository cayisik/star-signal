# awesome-opus5-5-videos — A prompt archive of viral videos generated with Claude Opus 5.5

**Repo:** https://github.com/yihui-dev/awesome-opus5-5-videos · **Language:** none (Markdown + JSON) · **License:** MIT

## What does it do?
It collects prompts used to generate short videos (motion graphics, explainers, 3D scenes, games) by having Claude Opus 5.5 write code. Each entry links to the creator's original X post, and most also link to a live remake on Skillry. The goal is simple: copy the prompt, run it in your own agent, and generate the video.

## Use cases
- Ready-made prompt templates for code-based motion graphics and explainer video generation
- Real examples and inspiration for learning Three.js, Canvas, SVG, and GSAP
- Prompt dataset (`data/videos.json`) for your own AI agent/application
- Prototyping social media and product promo videos
- Comparing outputs from different models on the same prompt

## Pros
- 703 ready-to-use prompts; categorized (motion graphics, explainer, 3D, games) and one-click copyable.
- Every entry credits the original creator and post; 418 videos have live remakes.
- Includes both Markdown files and a single JSON file; easy to consume programmatically with scripts or agents.
- MIT-licensed, free, zero setup; the "render as a single HTML file" guide is practical.
- Growing fast and recent: 8.1k stars, 828 forks, 10 commits ~3 weeks after launch.
- The visual mosaic in the README provides a strong discovery surface if you are unsure what to look for.

## Cons
- Curation is volume-driven: "viral" claims are unverified, with no quality or success bar; not all 703 entries are good examples.
- Some prompts are partial (`prompt_partial: true`) or only describe the final result; exact reproducibility is low.
- Commercial funnel: all links go to Skillry with UTM tags, visuals are hosted on Skillry's CDN, and the site sells a monthly subscription. MIT covers only the repo compilation; copyright for videos/prompts remains with creators, leaving commercial rights unclear.
- Single maintainer, 10 commits, 1 contributor; external contributions are effectively limited (open PRs waiting) — bus factor of 1.
- Video files are not in the repo; dependent on X and CDN links. If a post is deleted or the CDN changes, the archive breaks.
- Tied to Opus 5.5; prompt behavior may shift on newer models once the model is retired.

## Repo health
- **Data as of 2026-12-22:** Stars: **18,073** · Forks: **1,961** · Open issues/PRs: **14** · Last commit: **2026-12-19** · Latest release: **none** · Last push: 2026-12-19 · Archived: no
- Assessment (2026-12-22): **active** — it had been quiet since 13 October 2026 and moved again after a two-month break with a commit dated 2026-12-19; stars rose from 17,052 to 18,073, still no release.

## Best practices
- **Scenario:** 30-second motion graphic prototype → **How to use:** Copy the prompt, append "single HTML file, 1920×1080, 30 fps, deterministic; record with MediaRecorder", and run it in the browser.
- **Scenario:** Prompt dataset for your own agent → **How to use:** Pull `data/videos.json`; filter out `prompt_partial: true` entries, filter by `category` and `tech_tags`, and store the source URL as metadata.
- **Scenario:** Model comparison → **How to use:** Run the same prompt on Opus 5.5 and your own model; compare side-by-side against the Skillry remake and note drift.
- **Scenario:** Internal team prompt library → **How to use:** Import only with attribution preserved; record the creator, X link, and access date in every file; obtain creator permission before commercial use.
- **Scenario:** Trend tracking → **How to use:** Check the weekly "Latest prompts" section and latest commit; archive X posts locally, as links are not permanent.

## Alternatives
- **athemeroy/awesome-opus-5-5-videos** — analyzes 1,000+ videos with methodology and analysis docs; pick this if you want research/reports.
- **Skillry (skillry.dev)** — use the site directly instead of the repo to watch originals alongside remakes and click to try them.
- **X/Twitter search + your own archive** — for the freshest content with the clearest licensing, especially if you plan commercial use.
- **gdl11/awesome-videos-prompt and forks** — duplicates of the same content; search noise rather than true alternatives.

## Verdict summary
- ✅ **Use:** If you are looking for quick inspiration, ready-made prompts, learning code-based animation, and a raw dataset for your own agent.
- ❌ **Skip:** If you need a production-verified, clearly licensed, long-term, independent archive; a solo-maintained list tied to a commercial funnel does not meet that bar.
- ↻ **2026-12-03 check:** the "active" label is misleading: no push since October 13 (51 days), no releases. Stars 8,143 → **17,052** — the list is gaining attention while content remains un-updated. Verdict is unchanged; treat the archive as "frozen" rather than "living".
