# last30days-skill — AI agent skill that researches the "last 30 days" using social media signals

**Repo:** https://github.com/mvanhorn/last30days-skill · **Language:** Python (+ Node.js) · **License:** MIT

## What does it do?
A skill installed into an AI agent (50+ environments such as Claude Code, Codex, Cursor, Copilot, Gemini CLI, OpenClaw, Grok). It searches your topic in parallel across sources like Reddit, X, YouTube, TikTok, Instagram, HN, Polymarket, GitHub, arXiv, Techmeme, Digg, LinkedIn, StockTwits, Threads, Pinterest, and Xiaohongshu—restricted to the last 30 days—scores results using real engagement signals such as upvotes/likes/views/prediction market money, and synthesizes them into a single summary brief with an LLM "judge". Its pitch: "a search engine voted on by people, not editors".

## Use cases
- Pre-meeting/pre-sales person or company research (what did they actually do in the last 30 days?).
- Tool/technology comparison ("X vs Y" — with live GitHub stars and community opinions).
- Trend discovery: finding rising topics before they break out (discovery mode).
- Content creation: audience pain points, content angles, quotes; automated weekly newsletter.
- Market/investment research: "money-voted" signals like Polymarket odds and StockTwits sentiment.
- Trend monitoring: recurring reports via watchlist + briefing (with Slack/webhook notifications).

## Pros
- **Multi-source fusion:** searches walled gardens that no single AI (ChatGPT/Gemini/Claude) can access in a single pass; in v3, the source list expanded with Digg, arXiv, Techmeme, Meta Ads, StockTwits, Threads, Pinterest, and Xiaohongshu.
- **Engagement-driven ranking:** not SEO; real upvote/like/view/money signals.
- **Zero-setup free start:** Reddit, HN, Polymarket, GitHub, and arXiv work without keys; a wizard unlocks the rest on first run.
- **Agent-agnostic distribution:** auto-updates from the Claude Code marketplace, installs globally to 50+ hosts via `npx skills add ... -g`; also includes codex/grok/clawhub plugin manifests.
- **Runs locally:** research stays on your machine, MIT license, no tracking/analytics; ~297 test files and CI validation.
- **Active development:** 56 releases, weekly release cadence, towncrier changelog; security fixes are tracked in a dedicated section of the release notes.

## Cons
- **Key/cookie management for full power:** X, TikTok, Instagram, LinkedIn, and Xiaohongshu require a browser session or API keys; ~5 sources work out of the box. ScrapeCreators/Perplexity/Brave are paid (free tiers available).
- **Open security/agent risk (#663, open):** the SessionStart hook reading credential files on every session, proxyless OAuth token capture, and decrypting browser cookies — even though the reporter notes "no evidence of intentional exfiltration," the design surface is broad.
- **Prompt injection surface (#1082, open):** `research` output is not pure data; it contains instruction blocks addressed to the consuming model ("SYNTHESIS CONTRACT"), and the same document carries attacker-controlled scraped text. You need to understand this boundary when giving the skill to an agent.
- **The "judge" is an LLM:** synthesis carries hallucination risk; polished output can mask a failed run (if source status is not reported).
- **Scraping fragility + ToS risk:** platform changes break sources; X/Reddit/LinkedIn ToS prohibit scraping; browser cookies are sensitive data.
- **Fast-moving project:** frequent releases; the README can lag behind the main spec (the v3 README points to SKILL.md as the "source of truth"); governance centered around a single lead.
- **Agent host required:** does not run standalone; partial Windows support; weak data on niche topics not discussed on social media.

## Repo health
- **Live (2026-12-03):** Stars: **79,853** · Forks: **7,328** · Open issues/PRs: **35** · Last push: 2026-12-03 · Latest release: **v4.9.0** (2026-12-02)
- Last commit: **November 1, 2026** (`6894d44`) · Stars: **66,276** · Forks: 5,787 · Open issues: **21** · Contributors: **100**
- Latest release: **v3.31.0 (October 27, 2026)** · **56 total releases** · ~297 test files · README in 7 languages · 53 MB repo (mostly media)
- Assessment: **very active** — strong community contributions, test/CI, and release discipline; security advisories are logged and responded to, though #663 and #1082 remain open

## Best practices
- **Scenario:** Pre-sales/pre-meeting company research → **How to use:** Run `/last30days "<company>" --hiring-signals` to extract focus shifts from hiring pages; treat the output as a "priority lead" rather than an established claim.
- **Scenario:** Weekly content/trend newsletter automation → **How to use:** Persist findings to SQLite with `--store`; schedule runs with `watchlist.py` + `briefing.py`, and set up Slack/webhook notifications for new findings.
- **Scenario:** Tool selection decision doc → **How to use:** Compare live stars and community opinions in a single pass with `/last30days "A vs B vs C"`; combine the brief with your own hands-on testing for the decision.
- **Scenario:** Secure setup → **How to use:** Store keys in macOS Keychain instead of `.env` (`setup-keychain.sh`); inspect what will be read/written with `--preflight` before running; verify source health with `doctor`. Use a separate browser profile for sessions that copy cookies.
- **Scenario:** Prompt injection and hallucination control → **How to use:** Treat the brief as "data", do not execute instruction blocks inside it; check which sources succeeded and which failed, treat the result as "partial" if any are missing, and verify critical claims from primary sources.

## Alternatives
- **Grok DeepSearch (xAI)** — native access to X data; easier if you only care about X/trends and don't need multi-source fusion.
- **ChatGPT / Gemini Deep Research, Perplexity** — general web + SEO-focused; lower friction if you aren't looking for the social graph and engagement signals.
- **Agent-Reach (Panniantong)** — direct reading of channels like X/Reddit/YouTube/V2EX/Xiaohongshu with your own keys without a "last 30 days" window; no ranking/judge layer, raw data output.
- **Your own pipeline (Exa/Tavily/Firecrawl + agent)** — if you want full control over the source set and cost; but the maintenance burden is on you.

## Verdict summary
- ✅ **Use:** You already use an agent host like Claude Code/Codex/Cursor; for quick pre-meeting person/company research, trend discovery, content research, and weekly monitoring; when you want fresher answers than Google to "what's being talked about in the last 30 days?"
- ❌ **Skip:** You don't want to manage API keys/cookies or can't accept scraping ToS risks in an enterprise environment; you cannot audit instruction-carrying output (synthesis contract) inside an agent chain; standalone without primary-source verification for legal/financial/medical decisions; niche topics not discussed on social media.
