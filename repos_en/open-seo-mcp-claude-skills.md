# open-seo-mcp-claude-skills — SEO/GEO audit, keyword, and rank-tracking skills for Claude (live data comes from Ryze's paid MCP connector)

**Repo:** https://github.com/Ryze-AI-Adgent/open-seo-mcp-claude-skills · **Language:** Shell · **License:** MIT

## What does it do?
A set of 8 Claude "skills" (`SKILL.md` instruction files) published by Ryze AI covering site audits, keyword research, rank tracking, competitor keyword gaps, backlink checks, content briefs, SEO vs. ads comparisons, and AI-driven traffic analysis. The skills are MIT-licensed and can run offline against Search Console/GA4 CSV exports; however, live Google Search Console, GA4, Google Ads, and DataForSEO data comes solely through the **hosted Ryze MCP connector** at `https://connector.get-ryze.ai/mcp` and requires an active Ryze plan or trial. The repo is not an application—it consists of 8 Markdown instruction files, a 420-byte `install.sh`, and Claude Code plugin/marketplace manifests.

## Use cases
- Running "do an SEO audit on my site" inside Claude Code to generate an indexation, CTR anomaly, declining pages, and quick-wins report from Search Console + GA4 data
- Comparing keywords competitors rank for that you don't (`competitor-gap`) alongside backlink profiles
- Measuring AI visibility (GEO) from ChatGPT/Perplexity/Claude/Gemini referrals in GA4
- Using `seo-vs-ads` to spot whether you are overpaying for ads on keywords where you already rank organically
- Running "evidence-based" audits solely from Search Console/GA4 CSV exports without a Ryze account

## Pros
- Skills are plain Markdown: MIT-licensed, readable, and portable to other clients (Cursor, Claude Desktop, ChatGPT); not a locked-in codebase
- Workflows include concrete MCP tool names and step-by-step checklists (`google_search_console__runRawSearchAnalytics`, `getIndexationSummary`, etc.); the "don't guess when data is missing" rule and CSV fallback are explicitly documented in the README
- One-command plugin install in Claude Code (`claude plugin install open-seo-mcp-skills@ryze-open-seo`), bundling the MCP connector with the plugin
- Low supply-chain risk since they are just instruction files (virtually no executable code; an independent SkillAttest scan reported zero high/critical findings)
- Data is read through the user's own Ryze workspace and connected accounts rather than shared globally; write operations require confirmation

## Cons
- **The core utility is paid:** the "open source" label applies only to the prompt files; live tools require a Ryze plan/trial. Per an independent review, the SEO plan is $129/mo and the ads plan is $89/mo (December 2026 pricing; secondary source)
- Virtually no real code (language stats show Shell = a 420-byte `install.sh`); the "repo" is 8 instruction files plus promo GIFs/PNGs and a marketing-linked README, leaving little room for library/tool contributions
- Community signals don't match the star/fork count: 13K stars alongside only 18 commits, 2 contributors, 10 issues/PRs, and 0 release tags; growth appears driven largely by README promo links and directory listings
- Data flows through a third party (Ryze MCP); you have to authorize a hosted connector to access your Search Console/GA4/Ads accounts
- Weak independent feedback on the product itself: 4.0/5 across 19 Trustpilot reviews, with negative reviews complaining of "numbers don't match", "AI forgets", and "connections drop" (small sample, partially from a competitor's blog)
- Weak maintenance signals: no release tags, `plugin.json` says "0.2.0"; the README install command uses an older repo name (`ryze-open-seo-mcp-claude-skills`), which breaks without GitHub redirects

## Repo health
- Last commit: 2026-12-03 · Stars: **13,082** · Forks: **431** · Open issues/PRs: **5** · Latest release: **none** (0 releases/tags; `plugin.json` 0.2.0) · Language: Shell · License: MIT
- Assessment: **maintained** — created 2026-08-29, 18 commits and 2 contributors total; last commit December 3, 2026, no releases/CI, and issue traffic is largely external promotional/PR requests.

## Best practices
- **Free trial scenario:** Install `claude plugin install open-seo-mcp-skills@ryze-open-seo` in Claude Code, but test `seo-audit` on your own Search Console CSV exports first; only enable the live connector for a single property during a trial period.
- **Account access:** Connect only a test GA4/Search Console property to the connector; review Ryze workspace permissions and approval flows before connecting corporate or client accounts.
- **Data verification:** Manually cross-check clicks/impressions in the `seo-audit` report against the Search Console UI on your first run (negative reviews center on "wrong numbers").
- **Install command gotcha:** The `ryze-open-seo-mcp-claude-skills` name in the README is outdated; the current repo name is `Ryze-AI-Adgent/open-seo-mcp-claude-skills`. Either use `git clone` + `bash install.sh` or the updated repo name.
- **Mixing with your own connector:** You can technically keep the skills strictly as instructions and pair them with your own DataForSEO/GSC MCP server so you aren't tied to a Ryze subscription.

## Alternatives
- **Official or open-source google-search-console / GA4 MCP servers** — if you want to connect directly with your own Google credentials without an intermediary subscription
- **claude-seo (AgriciDaniel)** — if you want broader SEO audit instructions and tools without tying yourself to an MCP connector/subscription
- **DataForSEO MCP + your own key** — if you want to pull keyword/backlink/SERP data through your own API account with no intermediary markup
- **Semrush / Ahrefs** — if a turnkey UI, competitor tracking, and team sharing are the priority (pricier, not embedded in Claude)
- **Other Ryze AI repos** (`ryze-ai-agent-seo-skills`, `ryze-ai-agent-google-search-console-mcp`) — if a narrower Search Console-focused skill set from the same provider is enough

## Verdict summary
- ✅ **Use:** If you do SEO/GEO analysis with Claude Code and already have access to the Ryze ecosystem (or a trial plan); or if you want to use the skills strictly as Markdown instructions with your own metrics/CSV exports; if you want ready-made, readable, MIT-licensed workflow templates.
- ❌ **Skip:** If you expect a free, standalone, intermediary-free open-source SEO tool; if you don't want to authorize a third-party MCP to access your accounts for live data; if you treat the star count as a signal of maturity and plan to embed it in production/enterprise workflows; if you require versioned releases, CI, and a broad contributor community.
