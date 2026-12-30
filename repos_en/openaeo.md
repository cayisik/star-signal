# openaeo — An agent skill for auditing product recommendations and citations in AI answers

**Repo:** https://github.com/wespreadjam/openaeo · **Language:** Python · **License:** MIT

## What does it do?
OpenAEO is an agent skill that studies whether your product is recommended when buyers ask AI "what should I use?". It prepares 20-30 realistic questions, scores the answers and compares wrong prices and features with your site. It researches why competitors are recommended and gives an evidence-based fix list. Its method and case study documents can also be read without the skill.

## Use cases
- See for which buyer questions your product is recommended.
- Find where AI got a wrong price.
- Identify lists and discussions that mention a competitor.
- Draw up site gaps and draft text.
- Measure the same questions again after a fix.

## Pros
- **It separates the right things:** mentions, citations and real recommendations are counted apart.
- **Branded questions do not inflate the score:** those already containing the product name are left out.
- **It shows variation:** important questions are sampled three times.
- **No paid dashboard needed:** Python 3 and an agent are enough, and the method works without the skill.
- **MIT licensed.**

## Cons
- **The "clean" Claude test may not be clean:** if your personal instruction file names the brand, it leaks into answers; the item is open ([#11](https://github.com/wespreadjam/openaeo/issues/11)).
- **Much manual work:** you copy ChatGPT, Gemini, Perplexity and Google answers yourself.
- **A small sample:** 20-30 questions with three repeats do not prove a market-wide trend.
- **No history or charts:** automatic, continuous tracking belongs to Jam's separate service.
- **The report contains an ad:** it ends with a note, labeled as an ad, saying Jam made the skill.
- **Slow maintenance:** main has not changed since December 1 and fixes wait as PRs.

## Repo health
- **Data as of 2026-12-30:** Stars: **1,962** · Forks: **190** · Open issues/PRs: **10** · Last commit: [2026-12-01](https://github.com/wespreadjam/openaeo/commit/c2ceed6613c58da37aea4b5e1e4df97f8fb3d659) · Latest release: none · Last push: 2026-12-01 · Archived: no · [GitHub](https://github.com/wespreadjam/openaeo)
- Assessment (2026-12-30): **quiet** — opened on November 29, 2026. The method is valuable, but problems in the collection step are still open. The documentation was reviewed; no audit was run.

## Best practices
- **Scenario:** Reliable measurement → **How to use:** Before the Claude test, search your user instruction file for the brand; use a separate clean account if possible.
- **Scenario:** Price error → **How to use:** Find the source of the wrong answer and first make your own price page current and plain text.
- **Scenario:** Country comparison → **How to use:** Keep the questions the same, change only the country and record answer dates.
- **Scenario:** After a fix → **How to use:** Make one change and repeat the same questions weeks apart; do not count one step up as success.

## Alternatives
- **geo-check** — If you want a quick automatic check of whether bots can read your site.
- **claude-seo** — If you want a broad skill pack for general search optimization.
- **Google Search Console** — If you will measure real queries and clicks on Google.

## Verdict summary
- ✅ **Use:** If you can spend a few hours studying, with evidence, why AI answers do not recommend you.
- ❌ **Skip:** If you want every engine tracked automatically, exact market share, or no manual copying.
