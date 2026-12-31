# claude-seo — technical SEO, GEO/AEO, and site audits inside Claude Code with 26 sub-skills and 19 agents

**Repo:** https://github.com/AgriciDaniel/claude-seo · **Language:** Python · **License:** MIT

## What does it do?
An SEO auditing plugin/skill pack written for Claude Code. It consists of 26 sub-skills and 19 specialized agents covering technical SEO, Core Web Vitals, E-E-A-T, Schema.org, AI search optimization (GEO/AEO), local SEO, e-commerce, and international SEO. It also checks agent readiness (Lighthouse). The goal is to improve both Google rankings and citations in interfaces like ChatGPT, Perplexity, and Gemini.

**Setup.** See [pyproject.toml](https://github.com/AgriciDaniel/claude-seo/blob/63e1a5905c709e2149f0143d6c29b67892baa140/pyproject.toml) for the declared environment. Version constraint — `Python >=3.11`. The dependency list includes `beautifulsoup4`, `requests`, `idna`, `lxml` and `lxml_html_clean`.

**Repository layout.** Of 646 files in the [inspected Git tree](https://github.com/AgriciDaniel/claude-seo/tree/63e1a5905c709e2149f0143d6c29b67892baa140), 20 sit at the root. Leading directories by file count include `tests/` (232), `skills/` (176) and `scripts/` (73). The most frequent extensions under `tests/` account for 230 `.py`, 1 `.txt` and 1 `.json` files. 230 source files match test naming patterns, including [tests/conftest.py](https://github.com/AgriciDaniel/claude-seo/blob/63e1a5905c709e2149f0143d6c29b67892baa140/tests/conftest.py) and [tests/test_agentic.py](https://github.com/AgriciDaniel/claude-seo/blob/63e1a5905c709e2149f0143d6c29b67892baa140/tests/test_agentic.py). This counts files, not test cases or coverage. There are 3 GitHub Actions definitions. See [.github/workflows/ci.yml](https://github.com/AgriciDaniel/claude-seo/blob/63e1a5905c709e2149f0143d6c29b67892baa140/.github/workflows/ci.yml) and [.github/workflows/v2.yml](https://github.com/AgriciDaniel/claude-seo/blob/63e1a5905c709e2149f0143d6c29b67892baa140/.github/workflows/v2.yml) for triggers and runner environments.

## Use cases
- Technical SEO audit of a site: crawl, indexing, site speed, canonicals, hreflang.
- Identifying and prioritizing Core Web Vitals issues.
- Generating and validating Schema.org / structured data recommendations.
- AI search visibility (GEO/AEO): recommendations to improve content citability.
- Local SEO (Google Business) and e-commerce category page audits.
- International SEO checks for multilingual/multi-country sites.
- Producing repeatable audit reports in agency or internal team workflows.

## Pros
- **Broad coverage:** 26 sub-skills + 19 agents; everything from technical SEO to GEO/AEO in one package.
- **Lightweight repo:** ~6.9 MB, 467 files — easy to clone and load into agent context.
- **Release discipline:** 30 releases, latest v2.5.0 (October 22, 2026); easy to track changes.
- **MIT license:** usable for commercial agency work.
- **Specialized agents:** work is divided rather than stuffed into one giant prompt; each agent has a narrow scope.
- **Actionable output:** geared toward generating itemized findings rather than vague "improve this" advice.

## Cons
- **Output is advice, not a ranking guarantee:** SEO outcomes depend on algorithms, competitors, and time; "audit passed" does not mean "rankings went up."
- **GEO/AEO is new and unproven:** citation mechanisms in AI search are still shifting; recommendations here should be treated as experimental.
- **Commercial tier exists:** the README includes a "Pricing" section; clarify the boundary between the free core and paid services before adopting.
- **Single-maintainer heavy:** 79 open issues and uncertain long-term sustainability; no enterprise SLA.
- **Coupled to Claude Code:** requires adaptation to run in other agents; Python tools may require separate installation.
- **Audit ≠ implementation:** applying findings to the site, testing, and planning rollbacks remain on you.
- Bulk change suggestions can be risky: automated edits across hundreds of URLs can cause indexing losses.

## Repo health
- **Data as of 2026-12-22:** Stars: **36,520** · Forks: **4,779** · Open issues/PRs: **58** · Last commit: **2026-12-16** · Latest release: **v3.0.0** (2026-12-14) · Last push: 2026-12-16 · Archived: no
- Assessment (2026-12-22): **active** — last commit 2026-12-16, latest release v3.0.0 published on 2026-12-14; growth continues with 36,520 stars.

**Development history.** The [30 commits examined on the default branch](https://github.com/AgriciDaniel/claude-seo/commits/63e1a5905c709e2149f0143d6c29b67892baa140/) span 6 distinct dates from 2026-12-01 through 2026-12-24. Of these, 0 have multiple parents. This window stops at the latest 30 entries. It cannot establish release cadence for older versions.

## Best practices
- **Scenario:** First audit → **How to use:** Start on a single subdirectory (e.g., blog), cross-check findings against Search Console and PageSpeed Insights; don't send the raw report directly to a client.
- **Scenario:** Schema recommendations → **How to use:** Test generated JSON-LD in Google Rich Results Test and Schema Markup Validator; broken schema is worse than no schema.
- **Scenario:** Content changes → **How to use:** Pilot on 5–10 URLs first, monitor indexing and traffic impact for 2–4 weeks, then roll out.
- **Scenario:** GEO/AEO → **How to use:** Treat recommendations as experiments; track brand+topic queries regularly for citations rather than trusting a one-off result.
- **Scenario:** Team usage → **How to use:** Pin the version, clarify what the paid tier covers, and tie output to an internal checklist.

**Worked example.** Compare the visible name, structured data and title. Consolidate duplicate findings and recheck rendered HTML after changing the template.

Related source — [PRIVACY.md](https://github.com/AgriciDaniel/claude-seo/blob/63e1a5905c709e2149f0143d6c29b67892baa140/PRIVACY.md).

## Alternatives

- **[geo-check](https://star-signal.winternai.workers.dev/en/repos/geo-check/)** — A zero-dependency auditor that scores sites for search engines and AI crawlers.
- **[open-seo-mcp-claude-skills](https://star-signal.winternai.workers.dev/en/repos/open-seo-mcp-claude-skills/)** — SEO/GEO audit, keyword, and rank-tracking skills for Claude (live data comes from Ryze's paid MCP connector).
- **[openaeo](https://star-signal.winternai.workers.dev/en/repos/openaeo/)** — An agent skill for auditing product recommendations and citations in AI answers.

## Verdict summary
- ✅ **Use:** If you use Claude Code and want a repeatable SEO audit checklist, and have time to verify findings with primary tools.
- ❌ **Skip:** If you expect ranking guarantees or automated fixes; if you treat GEO/AEO as a proven channel; if you plan to make bulk site changes from audit output without verification.
