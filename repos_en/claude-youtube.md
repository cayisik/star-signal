# claude-youtube — a 14-command skill pack that turns Claude Code into a YouTube growth consultant

**Repo:** https://github.com/AgriciDaniel/claude-youtube · **Language:** Python · **License:** MIT

## What does it do?
A YouTube content pack installed into Claude Code, where a single `SKILL.md` orchestrator routes 14 sub-skills to commands such as `/youtube audit`, `/youtube seo`, and `/youtube script`. It first asks for the channel niche, size tier, and primary goal, loads the matching one of 9 channel templates (education, tutorial, vlog, review, Shorts-first, etc.) plus the benchmarks it needs from 9 reference guides, splits channel audits and competitor research across 4 parallel agents each, and checks output against quality gates. Its Python scripts can pull live data via the YouTube Data API v3 (public data) and OAuth (private analytics for your own channel), with optional DataForSEO MCP for live keyword/SERP data; with none of these configured, it works from manually supplied data. It does not shoot, edit, or publish video — it produces scripts, titles, thumbnail briefs, calendars, and upload packages.

## Use cases
- Channel audit: `/youtube audit` produces a scored health report across SEO, performance, content, and monetization; `/youtube analyze` interprets a view drop and the retention graph
- Video preparation: `/youtube ideate` (10 ranked ideas) → `/youtube hook` (5 opening variants) → `/youtube script` (a script with a pattern interrupt every 60-90 seconds) → `/youtube metadata` (a copy-paste upload package)
- Packaging: `/youtube seo` gives 3 title variants plus description, tags, chapters, and VideoObject schema; `/youtube thumbnail` briefs 3 A/B thumbnail variants (color hex codes, composition, title-thumbnail synergy)
- Growth planning: `/youtube strategy` covers positioning and Hub/Hero/Help pillars, `/youtube calendar` builds a monthly calendar, `/youtube shorts` produces a Shorts production package
- Monetization and repurposing: `/youtube monetize` covers 7 revenue streams and a brand-deal rate card, `/youtube repurpose` turns a video into a Shorts/blog/LinkedIn/X/email package
- Competitor research: `/youtube competitor` uses 4 parallel agents to surface top videos, keyword gaps, format gaps, and audience gaps

## Pros
- Coverage in one pack: 14 commands from idea to upload package, from audit to monetization; commands chain by feeding each other's output into the next
- Context instead of generic advice: no sub-skill runs before niche, size, goal, and channel-type template are set, and quality gates reject empty advice such as "post consistently"
- Works without data feeds: YouTube API key, OAuth, and DataForSEO are all optional; without live data it falls back to manual numbers or WebSearch
- Live-data scripts included: 6 Python scripts (channel data ~16 quota units, competitor search 100 units, yt-dlp transcript fallback) plus a 10,000-unit/day quota tracker
- Simple install, permissive license: copy or symlink into `~/.claude/skills/`; MIT-licensed, 39 files / 5,300+ lines of markdown

## Cons
- Beta, unreleased: the README warns of breaking changes before v1.0, the plugin version is 0.1.0, and there are no releases or tags; the main branch has no tests or CI
- Treat the numbers with care: the large 1.0.0 PR (#9), opened on December 23, 2026, acknowledges unsourced CPM/RPM tables, brand-deal rates, and income claims in the main-branch guides and removes them — do not trust the main branch's money figures blindly until that PR merges
- Backlog of open work: the 1.0.0 PR (#9, touching 266 files) and the audit fixes stacked on it (#10) await merge, and the November PR (#6) fixing three transcript-script bugs (manual subtitles missed, short VTT timestamps dropped, UTF-8 output escaped) is still open
- Single maintainer, sparse main branch: all 15 main-branch commits are by one author; after a March-April 2026 burst the main branch was quiet until December (last commit December 14, 2026)
- Credential care needed: the scripts read `YOUTUBE_API_KEY` or a plain-text `~/.claude/youtube-credentials.json` and write the OAuth token under `~/.claude/.tmp`; `SKILL.md` requests Bash access and the uninstall hint pipes a script into bash — read the install/uninstall scripts before running them
- Fast-aging platform data and paid layers: benchmarks rest on 2024-2025 sources; live keyword data needs DataForSEO (claimed ~$0.002-0.04 per command) and real thumbnail images need the NanoBanana MCP with a Gemini key

## Repo health
- **Data as of 2026-12-27:** Stars: **1,198** · Forks: **225** · Open issues/PRs: **5** · Last commit: [2026-12-14](https://github.com/AgriciDaniel/claude-youtube/commit/6b4b9d94c3b2c0f07058610a7d241fb2cea53c1e) · Latest release: none · Last push: 2026-12-24 · Archived: no · [GitHub](https://github.com/AgriciDaniel/claude-youtube)
- Original assessment: maintained — a single-developer beta; the main branch moved again with a December 14 commit and a large 1.0.0 PR stack opened on December 23, but nothing has merged to main yet and there is no release or test suite.

## Best practices
- **First trial (no API):** Copy the skill into `~/.claude/skills/claude-youtube`, give your niche/size/goal, and start with `/youtube audit` + `/youtube ideate` → judge output quality and template fit before wiring up any live data
- **Scenario:** planning a new video → **How to use:** run the `ideate` → `script` → `metadata` chain in one request ("plan and script my beginner meal-prep video"); review each step's output before publishing
- **Scenario:** monetization numbers → **How to use:** cross-check any RPM/CPM or brand-rate figure from the main-branch guides against YouTube's official Partner Program pages, and never put an untagged number into a rate card — update the pack once PR #9 (1.0.0) merges
- **Scenario:** live channel data → **How to use:** pass the key as the `YOUTUBE_API_KEY` environment variable rather than a plain JSON file, set up OAuth only for your own channel, and do not repeat competitor searches (100 quota units each)
- **Safety:** Read `install.sh`/`uninstall.sh` before running them (the installer copies into `~/.claude/skills/youtube`, a different path than the README documents); transcripts need yt-dlp, and manual subtitles can be missed until PR #6 lands

## Alternatives
- **Jakeschincariol/youtube-agent-skill** — if you want hook scoring and retention-CSV analysis with zero-dependency Python tools and no API key; this pack is broader on live API data and niche benchmarks, that one is lighter (and its maintenance looks stagnant; see its own analysis)
- **vidIQ / TubeBuddy** — if you want live SEO scores, competitor, and keyword data inside YouTube instead of Claude Code; paid SaaS, not a prompt pack
- **YouTube Studio analytics + your own Claude prompts** — if zero-install is enough; you carry the audit/script templates yourself
- **n8n / Make + YouTube Data API** — this skill deliberately never publishes; use an automation stack if you truly need automatic uploads and scheduling

## Verdict summary
- ✅ **Use:** You are a creator who works in Claude Code and wants audits, ideas, scripts, SEO/metadata packages, and Shorts planning in one pack — and you are willing to trial it without APIs first, verify its money figures, and update it when the 1.0.0 PRs land.
- ❌ **Skip:** You expect a stable v1 release, tests, and multi-maintainer support; you would build rate cards directly on the main branch's unsourced CPM/RPM and brand-rate figures; or you need video shooting/editing/rendering or automatic publishing.
