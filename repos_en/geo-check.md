# geo-check — A zero-dependency auditor that scores sites for search engines and AI crawlers

**Repo:** https://github.com/DevBruceWayne/geo-check · **Language:** JavaScript · **License:** MIT

## What does it do?
geo-check audits whether Google and AI search (ChatGPT, Perplexity, Claude) can read a site, and scores it out of 100. It looks at bot permissions, raw HTML, JSON-LD (structured data), the sitemap and files such as `llms.txt`, then lists the gaps and generates ready-made fix files. It ships as a command line tool, a 19-tool MCP server, a local web dashboard, a GitHub Action and 10 agent skills (9 specialists + 1 router).

## Use cases
- Find blocked bots, missing canonical/description tags and SPA pages that arrive empty on a live site.
- Scan a Next.js, Astro, Nuxt or static project locally before release.
- Compare your site with a competitor side by side or in a batch ranking.
- Crawl a site for broken links, redirect chains and duplicate titles.
- Stop a deployment in CI when the score drops below a threshold.
- Use your own API key to check whether your brand appears in Perplexity or OpenAI answers.

## Pros
- **Zero dependencies holds up:** there are no runtime packages and Node 18+ is enough. All 93 of 93 tests passed locally, and the `doctor` check was clean.
- **Quick start without keys:** tried on the Star Signal site with a single command, it returned 87/100 and three concrete gaps (`sameAs`, `llms-full.txt`, `agent-card.json`).
- **Separates levels of evidence:** the visibility matrix labels results as "live API", "public API", "crawl readiness only" or "manual check".
- **Catches fake 200s:** SPAs that return HTML in place of `llms.txt` earn no points.
- **Turkish support:** reports are available in Turkish with `--lang tr`; keyword and Search Console CSV parsing also handle Turkish.
- **Cautious defaults:** IndexNow submission over MCP is a dry run, and `--apply` does not overwrite existing files.

## Cons
- **The score does not measure visibility:** 15 of the 100 points go to `llms.txt`, `llms-full.txt` and `agent-card.json`. [Google's own guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) says Google Search does not use files of this kind and that generative search needs no special schema.
- **Some criteria are shallow:** half of the "citability" score comes from having a single list, table or question heading on the page, the other half from image alt text; with no images at all, that half is awarded in full.
- **Bot access is tested by imitation:** requests only change the User-Agent. Behind a firewall that verifies IPs, the real bot may get a different result.
- **The command in the skills may not work:** most skill files say `npx geo-check`, but npm has no package by that name (404 on December 30). The correct form is `npx github:DevBruceWayne/geo-check`; a fix is pending in [PR #1](https://github.com/DevBruceWayne/geo-check/pull/1).
- **Versions are scattered:** the code is 4.5.0, the npm package 4.0.3 and the latest GitHub Release v4.2.0; the README counts 19 MCP tools in one place and 16 in another.
- **A gap in the GitHub Action:** `compare` mode ignores the `min-score` input, so the threshold will not stop a deployment in that mode.
- **No Host/Origin check in the local dashboard:** it listens only on 127.0.0.1 but can read project folders named in a request; close it when you are done.
- **Very young, one person:** it went from 2.0 to 4.5 in three days; no independent user reviews were found.

## Repo health
- **Data as of 2026-12-30:** Stars: **5** · Forks: **1** · Open issues/PRs: **1** · Last commit: [2026-12-29](https://github.com/DevBruceWayne/geo-check/commit/5d3264813fd6bedc4cbadcb3848ff27109d0f7c9) · Latest release: [v4.2.0](https://github.com/DevBruceWayne/geo-check/releases/tag/v4.2.0) (2026-12-27; latest tag v4.5.0) · Last push: 2026-12-29 · Archived: no · [GitHub](https://github.com/DevBruceWayne/geo-check)
- Assessment (2026-12-30): **active** — the repo opened on December 25, 2026, and 43 of its 44 commits come from one developer; the latest CI run succeeded. Long-term maintenance is not yet proven.

## Best practices
- **Scenario:** First look at a live site → **How to use:** Run `npx -y github:DevBruceWayne/geo-check audit https://site.com`; fix bot access, raw HTML and technical items first, and leave the `llms.txt` family for last.
- **Scenario:** CI gate → **How to use:** Use `min-score` in `audit`, `project` or `batch` mode; set the threshold slightly below today's score and pin the Action to a commit SHA instead of the moving `v4` tag.
- **Scenario:** Connecting it to an agent over MCP → **How to use:** Put `github:DevBruceWayne/geo-check#v4.5.0` in the configuration, so the agent does not run the latest unreviewed code on every start.
- **Scenario:** Moving from an SPA to server-rendered HTML → **How to use:** Run `audit` before and after and compare the raw HTML word count; confirm the result against indexing data in Search Console.
- **Scenario:** Tracking a brand in AI answers → **How to use:** Run `cite` regularly with your own key and the same questions; each question is asked only once, so do not read a single result as a trend.

Evaluate a homepage, product page and article separately. Look for repeated omissions in the shared template. When fixing an isolated issue, keep the other two pages as controls.

## Alternatives

- **[claude-seo](https://star-signal.winternai.workers.dev/en/repos/claude-seo/)** — technical SEO, GEO/AEO, and site audits inside Claude Code with 26 sub-skills and 19 agents.
- **[open-seo-mcp-claude-skills](https://star-signal.winternai.workers.dev/en/repos/open-seo-mcp-claude-skills/)** — SEO/GEO audit, keyword, and rank-tracking skills for Claude (live data comes from Ryze's paid MCP connector).

## Verdict summary
- ✅ **Use:** If you want a free technical SEO and bot access checklist with no installation and Turkish support, and will read the score as a hint rather than a goal.
- ❌ **Skip:** If you want to measure how visible you really are in AI answers, get a ranking guarantee, or rely on an established tool backed by a team.
