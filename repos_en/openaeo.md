# openaeo — An agent skill for auditing product recommendations and citations in AI answers

**Repo:** https://github.com/wespreadjam/openaeo · **Language:** Python · **License:** MIT

## What does it do?
OpenAEO is an agent skill that studies whether your product is recommended when buyers ask AI "what should I use?". It prepares 20-30 realistic questions, scores the answers and compares wrong prices and features with your site. It researches why competitors are recommended and gives an evidence-based fix list. Its method and case study documents can also be read without the skill.

The audit does more than ask AI whether it knows a brand. It first separates real buyer sentences by budget, country, use and comparison. It then marks three outcomes: a brand may only appear, be cited or actually be recommended. Combining them would make visibility look better than it is.

The report is written to `aeo/report.md` and draft fixes go under `aeo/fixes/`. Publishing a draft or getting mentioned by another site is not automatic.

## Use cases
- See for which buyer questions your product is recommended.
- Find where AI got a wrong price.
- Identify lists and discussions that mention a competitor.
- Draw up site gaps and draft text.
- Measure the same questions again after a fix.
- Compare buyers' actual words with a new product's page.
- Test whether an agent can install a coding tool from its docs alone.
- Separate questions where nobody receives a strong recommendation as content ideas.

## Pros
- **It separates the right things:** mentions, citations and real recommendations are counted apart.
- **Branded questions do not inflate the score:** those already containing the product name are left out.
- **It shows variation:** important questions are sampled three times.
- **No paid dashboard needed:** Python 3 and an agent are enough, and the method works without the skill.
- **MIT licensed.**
- **Success needs evidence:** the wrong page, a competitor's cited source and reason for a fix stay in one piece of work.
- **The document library has value alone:** 13 common findings, measurement errors and comparison-page steps can be read without installing the skill.
- **It checks prices more deeply:** live plans are compared with answers, then false facts are traced to an old list or another page.
- **Sharing is planned:** question sheets, scoring forms and a rerun log support team work.
- **Agent work and your work are separated:** Claude helps collect answers, while ready question packs for other engines stay with you. You know early which step is not automatic.

## Cons
- **The "clean" Claude test may not be clean:** if your personal instruction file names the brand, it leaks into answers; the item is open ([#11](https://github.com/wespreadjam/openaeo/issues/11)).
- **Much manual work:** you copy ChatGPT, Gemini, Perplexity and Google answers yourself.
- **A small sample:** 20-30 questions with three repeats do not prove a market-wide trend.
- **No history or charts:** automatic, continuous tracking belongs to Jam's separate service.
- **The report contains an ad:** it ends with a note, labeled as an ad, saying Jam made the skill.
- **Slow maintenance:** main has not changed since December 1 and fixes wait as PRs.
- **Answers change by person and time:** language, place, chat history and model updates may alter results; three samples are not a long trend.
- **A fix does not guarantee rank:** you cannot directly control other websites, search results or model training.
- **The price command could accept a file path:** a fix rejecting local paths in `--pricing` waits in PR #14; do not pass untrusted input directly.
- **Finding a source does not prove the reason:** a rival's place in one list does not mean that list caused the recommendation. Several sources and prior model knowledge may matter.

## Repo health
- **Data as of 2026-12-30:** Stars: **1,962** · Forks: **190** · Open issues/PRs: **10** · Last commit: [2026-12-01](https://github.com/wespreadjam/openaeo/commit/c2ceed6613c58da37aea4b5e1e4df97f8fb3d659) · Latest release: none · Last push: 2026-12-01 · Archived: no · [GitHub](https://github.com/wespreadjam/openaeo)
- Assessment (2026-12-30): **quiet** — opened on November 29, 2026. The method is valuable, but problems in the collection step are still open. The documentation was reviewed; no audit was run.

## Best practices
- **Scenario:** Reliable measurement → **How to use:** Before the Claude test, search your user instruction file for the brand; use a separate clean account if possible.
- **Scenario:** Price error → **How to use:** Find the source of the wrong answer and first make your own price page current and plain text.
- **Scenario:** Country comparison → **How to use:** Keep the questions the same, change only the country and record answer dates.
- **Scenario:** After a fix → **How to use:** Make one change and repeat the same questions weeks apart; do not count one step up as success.
- **Scenario:** Question list → **How to use:** Take people's own sentences from three sales calls and support messages. Do not inflate demand with questions written from advertising.
- **Scenario:** Source review → **How to use:** Actually open links in an answer. An address may exist while the stated claim does not appear there.
- **Scenario:** Writing content → **How to use:** Include a rival's strength in a comparison. Invented customer figures or a self-ranked list lowers trust even if it works briefly.
- **Scenario:** Presenting results → **How to use:** Put at most three changes first. Give source, expected effect, owner and retest date for each instead of applying a list of 30 at once.
- **Scenario:** Language difference → **How to use:** Do not only translate English questions for buyers elsewhere. Add real local phrases and state the country clearly.
- **Scenario:** Wrong brand → **How to use:** If an answer confuses companies, align name, founding place, product type and official site in profiles, then ask a separate identity question.

## Alternatives
- **geo-check** — If you want a quick automatic check of whether bots can read your site.
- **claude-seo** — If you want a broad skill pack for general search optimization.
- **Google Search Console** — If you will measure real queries and clicks on Google.
- **Profound** — If you need a paid panel that continuously tracks several AI engines.
- **Ahrefs** — If you mainly need Google search, backlinks and query volume.

## Verdict summary
- ✅ **Use:** If you can spend a few hours studying, with evidence, why AI answers do not recommend you.
- ❌ **Skip:** If you want every engine tracked automatically, exact market share, or no manual copying.
