# claude-seo — technical SEO, GEO/AEO, and site audits inside Claude Code with 26 sub-skills and 19 agents

**Repo:** https://github.com/AgriciDaniel/claude-seo · **Language:** Python · **License:** MIT

## What does it do?
An SEO auditing plugin/skill pack written for Claude Code. It consists of 26 sub-skills and 19 specialized agents covering technical SEO, Core Web Vitals, E-E-A-T, Schema.org, AI search optimization (GEO/AEO), local SEO, e-commerce, and international SEO. It also checks agent readiness (Lighthouse). The goal is to improve both Google rankings and citations in interfaces like ChatGPT, Perplexity, and Gemini.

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
- **Live (2026-12-03):** Stars: **34,352** · Forks: **4,263** · Open issues/PRs: **57** · Last push: 2026-12-01 · Latest release: **v2.7.1** (2026-12-01)
- Last commit: **October 22, 2026** (`6be93f4`) · Stars: **25,637** · Forks: 3,365 · Open issues: **79** · Latest release: **v2.5.0 (October 22, 2026)**, 30 total
- Created: February 7, 2026 · 467 files · ~6.9 MB
- Assessment: **active** — versioned and regular; note single-maintainer bus factor and commercial tier

## Best practices
- **Scenario:** First audit → **How to use:** Start on a single subdirectory (e.g., blog), cross-check findings against Search Console and PageSpeed Insights; don't send the raw report directly to a client.
- **Scenario:** Schema recommendations → **How to use:** Test generated JSON-LD in Google Rich Results Test and Schema Markup Validator; broken schema is worse than no schema.
- **Scenario:** Content changes → **How to use:** Pilot on 5–10 URLs first, monitor indexing and traffic impact for 2–4 weeks, then roll out.
- **Scenario:** GEO/AEO → **How to use:** Treat recommendations as experiments; track brand+topic queries regularly for citations rather than trusting a one-off result.
- **Scenario:** Team usage → **How to use:** Pin the version, clarify what the paid tier covers, and tie output to an internal checklist.

## Alternatives
- **Screaming Frog / Sitebulb** — crawl-based technical SEO auditing; deterministic and mature.
- **Ahrefs / Semrush** — backlink, keyword, and competitor analysis; platforms rather than agents.
- **Lighthouse CI** — performance/accessibility gate; non-SEO but measurable.
- **Google Search Console API** — real indexing and query data; should be the primary source in every audit.
- **Your own Python scripts + GSC API** — if you want narrow scope and full control.

## Verdict summary
- ✅ **Use:** If you use Claude Code and want a repeatable SEO audit checklist, and have time to verify findings with primary tools.
- ❌ **Skip:** If you expect ranking guarantees or automated fixes; if you treat GEO/AEO as a proven channel; if you plan to make bulk site changes from audit output without verification.
