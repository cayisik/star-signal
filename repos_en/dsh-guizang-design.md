# dsh-guizang-design — plugin bundling 歸藏's design and content creation skills for DeepSeek Harness

**Repo:** https://github.com/op7418/dsh-guizang-design · **Language:** HTML + JavaScript · **License:** AGPL-3.0

## What does it do?
Bundles five skills from Chinese content creator 歸藏 into a single DSH plugin: web PPT, social card, web page layout, "de-AI-ifying" text, and a style profile that learns your writing habits. All four generation skills share the same design system: when the same content is exported as a PPT, card, and web page, the theme, fonts, and grid stay consistent. Adds a "歸藏设计" page to the sidebar with a gallery of works, ready-made production workflows, official examples, and a "make one like this" button.

## Use cases
- **Presentations:** single-HTML-file, horizontally transitioning magazine- or Swiss-style web decks; WebGL backgrounds, speaker notes, data posters
- **Social cards:** 小红书 3:4 image sets, WeChat 21:9 covers, and 1:1 share cards; dimension-verified PNG output
- **Long-form layout:** turning an article or note into a polished single-page website; PDF and long-image export
- **Text cleanup:** stripping clichés, repetition, and filler sentences from Chinese copy while preserving facts and the author's voice
- **Brand work:** mapping a given brand color into an OKLCH-constrained theme and computing text/border colors against contrast rules (WCAG + APCA)
- **Multi-format output:** generating a web page + card set + cover from the same article using a unified theme

## Pros
- **Genuine design quality:** instead of generic "AI slop", there is a defined system — 6 magazine and 4 Swiss themes, pinned font versions, grid and typography rules
- **Four outputs in one system:** because PPT, cards, and web share the same tokens, brand/editorial consistency comes without manual tweaking
- **Scientific brand color handling:** doesn't apply raw colors directly; adjusts them into an OKLCH lightness/chroma range and calculates contrast
- **Works offline:** fonts are embedded as subsets; generated pages and cards render properly without network access
- **Portable:** the four generation skills have standalone repos and can also be used independently in other agents like Claude Code or Codex
- Local data (`$DSH_HOME/guizang-design/`), UI follows DSH language (Chinese/English); holds the highest star count among these four plugins (638)

## Cons
- **AGPL-3.0:** if you modify and distribute the code or serve it over a network, you must open-source it. Corporate usage policies often flag AGPL as "risky" — a major restriction compared to MIT-licensed alternatives
- **No authentication on local HTTP endpoints (open issue #1):** `POST /api/works/remove` deletes saved works, `POST /api/voice/collect` reads conversation corpora and writes to disk, and any web page or process on the machine can call them. A fix has been proposed but not yet merged
- **Single maintainer, 9-day-old project:** 16 commits, one author, version 0.1.4. Two open proposals remain unanswered; no guarantee of long-term maintenance
- **Heavy install footprint:** requires Node 22.19+, pnpm, Playwright Chromium (~hundred MB download) for card rendering, and local Chrome or `CHROME_PATH` for PDF/long-image export
- **No desktop CLI:** `dsh plugin --profile desktop` does not work; installation and **every update** require uninstalling + reinstalling from the UI
- **Chinese-centric:** typography, 小红书/公众号 dimensions, and text-cleanup rules are tailored for Chinese. For Turkish/English content, "de-AI-ifying" and the balance of magazine themes do not achieve the same quality
- **Skill snapshots pinned to fixed commits:** updates in the standalone repos reach the plugin with a delay; manually editing the `skills/` directory is not supported

## Repo health
- **Live (2026-12-03):** Stars: **1,195** · Forks: **67** · Open issues/PRs: **8** · Last push: 2026-11-30 · Latest release: none
- Last commit: **November 5, 2026** · Stars: **638** · Open issues: **2** · Latest release: **npm 0.1.4** (no GitHub releases)
- Assessment: **Active but fragile.** Star and fork velocity are high and the last commit was three days ago; on the other hand, it's a single maintainer, zero GitHub releases, an open security proposal, and a 0.1.x version. Too early to call "production-ready."

## Best practices
- **Initial setup:** Install the plugin via the UI and click "enable immediately" (if you dismiss it, the plugin stays installed but disabled). Then run `npx playwright install chromium` and set `CHROME_PATH` if PDF export is needed; generate a small test card before your first real job.
- **One theme, three outputs:** Use the "One article, three outputs" workflow; generate the web page first, then derive the cards from the same theme. This avoids theme drift across three separate conversations.
- **Brand work:** Feed your brand color into the system and do not hand-edit `gallery/gz-swiss.css` — it is a generated file. Make adjustments via theme tokens instead.
- **Security:** Until #1 is closed, do not run the plugin on untrusted machines or on a DSH instance accessible to others; keep DSH bound strictly to `127.0.0.1` and do not expose it via a reverse proxy.
- **Style profile:** "Learn from my DSH conversations" only collects messages you wrote that are 30+ characters long. If your chat history is sparse, use "supplement with articles I wrote" first and review every generated trait along with its supporting evidence.

## Alternatives
- **Standalone skill repos** (`guizang-ppt-skill`, `guizang-social-card-skill`, `guizang-pages-skill`, `Humanizer-zh`) — if you only need one output type, you get the same quality without the plugin overhead or AGPL scope.
- **`anthropic-frontend-design` skill** — for web UI/landing page aesthetics; no PPT or card generation, but lighter license and dependency footprint.
- **Marp / reveal.js** — if you want to generate decks as code with your own theme and CI pipeline; doesn't come with a ready-made design system.
- **Canva / Figma** — when final human polish and team sign-off are required; no automation or agent integration.
- **dsh-media-desk** — if your primary need is a video/social media production pipeline; guizang focuses on design output.

## Verdict summary
- ✅ **Use:** You produce Chinese (or Chinese-aesthetic) content, want a consistent, non-"AI-slop" visual language across PPT/card/web outputs, and the AGPL constraint is acceptable.
- ❌ **Skip:** You want to avoid AGPL risk in a commercial/distributed product; unauthenticated local HTTP endpoints are unacceptable for your setup; you don't want the Node/Playwright/Chrome installation overhead; or you don't want to be tied to Chinese rules for Turkish/English content.
