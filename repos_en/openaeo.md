# openaeo — An agent skill for auditing product recommendations and citations in AI answers

**Repo:** https://github.com/wespreadjam/openaeo · **Language:** Python · **License:** MIT

## What does it do?
OpenAEO tests 20–30 buyer questions to see when assistants recommend your product. It investigates incorrect prices and cited competitor pages, then ranks fixes alongside the evidence.

## Use cases
- Compare recommendations by country.
- Trace outdated pricing.
- Find lists featuring competitors.
- Test setup docs with an agent.

## Pros
- Excludes branded questions from scoring.
- Distinguishes mentions, citations and recommendations.
- Samples priority questions three times.
- Saves the question set for reuse.

## Cons
- Other services require manual pasting outside Claude.
- No continuous monitoring dashboard.
- A small sample cannot represent the whole market.
- Answers can vary across sessions.

## Repo health
- **Data as of 2026-12-28:** Stars: **1,950** · Forks: **188** · Open issues/PRs: **9** · Last commit: [2026-12-01](https://github.com/wespreadjam/openaeo/commit/c2ceed6613c58da37aea4b5e1e4df97f8fb3d659) · Latest release: none · Last push: 2026-12-01 · Archived: no · [GitHub](https://github.com/wespreadjam/openaeo)
- Assessment (2026-12-28): active

## Best practices
- **Scenario:** Pricing error → **How to use:** Compare the cited page with the current plan.
- **Scenario:** New market → **How to use:** Change country while holding budget fixed.
- **Scenario:** After launch → **How to use:** Repeat saved questions and compare recommendation positions.

## Alternatives
- GA4 — To measure referral visits.
- Search Console — To track Google search visibility.

## Verdict summary
- ✅ **Use:** You want evidence-backed fixes for product pages.
- ❌ **Skip:** You need continuous automated monitoring across engines.
