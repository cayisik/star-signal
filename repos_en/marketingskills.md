# marketingskills — an open-source library of 53 skills that teaches agents to work like a marketing specialist

**Repo:** https://github.com/coreyhaines31/marketingskills · **Language:** Markdown (skills) + JavaScript (CLIs) · **License:** MIT

## What does it do?
A skill pack that gets agents like Claude Code, Codex, and Cursor to execute marketing work. It includes 53 distinct skills: conversion rate optimization (CRO), ad copy, SEO and "AI search citation" (AIO/GEO), email, SMS, pricing, churn, events, partner marketing, sales enablement collateral, and revops. The skills are interconnected: all of them first read `.agents/product-marketing.md` to pull product and positioning context, then perform their own task. What truly sets the pack apart is its ability to read data from real accounts (GA4, Search Console, Semrush, Ahrefs, HubSpot, Google/Meta Ads) via 111 tool integration guides and 68 Node CLIs.

## Use cases
- Diagnosing why a landing/pricing page isn't converting, with an itemized breakdown and prioritized list of changes.
- Designing product launches, pricing, email sequences, cold email outreach, and referral programs.
- Generating SEO audits + content plans + comparison pages ("X vs Y"); building a citation strategy for AI search.
- Writing ad creative, headline, and hook variants while pruning underperformers.
- Pulling read-only data from accounts like GA4/Meta/Google Ads to produce reports and diagnostics (per-tool setup guides included).
- Building a marketing/GTM plan and a recurring weekly "marketing loop" for your own project (marketing-loops, marketing-plan).

## Pros
- **Truly full-stack scope:** 53 skills and 287 reference files; covers everything from strategy (pricing, positioning) to tactics (popups, SMS, ad creative) in one pack.
- **Shared context, consistent output:** All skills read a single product marketing document, eliminating the need to re-explain the product each time.
- **Serious measurement culture:** `validate-skills.sh` checks against the Agent Skills spec, with 152 regression tests + trigger eval sets, and 5 CI workflows validating versions and rules. Skills enforce a 500-line cap, with details moved to `references/`.
- **Connects to real accounts:** Not just advice; includes a guided setup flow (`tools/SETUP.md`), local credential storage via `.env.marketing`, and a read-only-first rule.
- **Plenty of install paths:** `npx skills`, Claude plugin marketplace, Codex plugin, git submodule, downloadable ZIP.
- **Fast, disciplined maintenance:** Near-daily commits, weekly releases, and changelog entries in `VERSIONS.md` tracking per-skill version bumps.

## Cons
- **High context cost:** Average `SKILL.md` is 15.4 KB (~400 lines), plus 287 reference files (averaging 8.7 KB). Triggering a skill spends significant tokens, and installing all of them occupies substantial space in the skill list.
- **List truncation risk:** Claude Code truncates the skill list at ~30,000 characters; before v2.14.3, 26 of the 53 skills showed up as "name-only". With 24 skills already installed on this machine, adding all 53 at once may break triggering.
- **Entirely in English:** Body text, examples, templates, and output patterns are in English. Generating Turkish copy is left to the model; Turkish marketing idiom and local regulations (commercial communication consent, İYS, KVKK) are absent — email/SMS advice assumes US defaults and requires separate compliance checks in Turkey.
- **Commercial incentives exist:** 5 "verified partners" (Converly, Ploy, AIsa, Omnia, Livestorm) pay to be listed; the README also promotes the author's agency, training, and own product. `PARTNERS.md` states this "does not influence recommendations," but neutrality isn't verifiable and warrants monitoring.
- **Quality claims are self-measured:** Trigger evals are single-run tests with Sonnet; the README itself notes ±4–7% variance across runs (89.6% in crowded environments). So "the right skill triggers at the right time" is not a guarantee.
- **Single-maintainer dependency:** There are 64 contributors and 113 releases, but direction rests with one person; keeping 53 skills updated at this pace is heavy work, and version numbers climb rapidly.
- **"Broad pack vs. narrow skill" debate remains open:** A community review (r/skillfully) praises the breadth while criticizing that evals aren't independently run and noting the risk of being more "jack-of-all-trades, average at each" than single-purpose skills.

## Repo health
- **Live (2026-12-03):** Stars: **64,089** · Forks: **9,428** · Open issues/PRs: **103** · Last push: 2026-12-03 · Latest release: **v2.14.30** (2026-12-01)
- Last commit: **Nov 18, 2026** · Stars: **61,400** · Open issues/PRs: **105** · Latest release: **v2.14.13** (Nov 18, 2026)
- Created Jan 15, 2026 · 8,948 forks · 64 contributors · 113 releases · 840 files, 6.7 MB · 152 tests
- Assessment: **active** — near-daily commits, weekly releases, spec validation in CI; reaching this volume in 11 months shows strong maintenance discipline

## Best practices
- **Scenario:** Using with DSH on this machine → **How to use:** Don't install everything. Selectively add with `npx skills add coreyhaines31/marketingskills --skill cro copywriting seo-audit ai-seo`, or copy the relevant `skills/<name>/` folders from the repo into `~/.agents/skills/`. Adding 53 skills on top of the existing 24 will truncate the skill list and degrade triggering.
- **Scenario:** First-time use on a new project → **How to use:** Run the `product-marketing` skill first to generate `.agents/product-marketing.md`; other skills will then read this file. Let the agent draft the first version from the codebase, then refine it.
- **Scenario:** Reading real ad/analytics data → **How to use:** Follow the `tools/SETUP.md` flow: pick one tool, create `.env.marketing` with `umask 077`, and request a read-only report first. Do not paste tokens into chat; the CLIs do not refresh tokens, so manually renew access tokens when they expire.
- **Scenario:** Turkish marketing output → **How to use:** After opening the skill, explicitly state the output language and market ("Turkish, TR market, SMB"); ask it to localize examples and templates. Add consent and İYS checks as a separate step for email/SMS rather than trusting the pack's default regulatory assumptions.
- **Scenario:** Version tracking → **How to use:** Compare `metadata.version` in the installed skill's `SKILL.md` frontmatter against the corresponding row in `VERSIONS.md` in the repo; for plugin installs, update via `codex plugin marketplace upgrade` / the `/plugin` menu. Triggering behavior may change after updates; pin the version for critical workflows.

## Alternatives
- **claude-seo** ([local analysis](claude-seo.md)) — technical SEO/GEO auditing only; 26 sub-skills and 19 agents, lacks broader marketing breadth but offers deeper SEO coverage.
- **content-skills** ([local analysis](content-skills.md)) — content and short-form video creation; no strategy, analytics, or advertising.
- **agent-skills** ([local analysis](agent-skills.md)) — general skill catalog; don't expect marketing-specific depth.
- **Your own narrow skill** — if you have a single workflow (such as landing page CRO only), a 1–2 page checklist of your own is cheaper and more accurate than a 15 KB skill.
- **Prompt + framework only** — if you lack budget/context, copying CRO and copy frameworks into a single system prompt gives you 80% of the pack, without tool connections and multi-skill routing.

## Verdict summary
- ✅ **Use:** If you run marketing workflows with an agent and want a comprehensive, tested framework that can connect to real accounts; if you work with English content; and if you know how to install skill packs selectively.
- ❌ **Skip:** If you plan to install all 53 skills at once and bloat your context; expect out-of-the-box compliance with Turkish and Turkish regulations; treat the author's own eval scores as guarantees; or want a neutral recommendation list completely independent of paid partners.

> Review basis: GitHub API (metadata, releases, commits, issues/PRs, contributors), repo tree metrics (840 files, 53 SKILL.md files, 287 references, 152 tests, 111 integration guides), README/CONTRIBUTING/VERSIONS/SETUP/REGISTRY and `evals/triggers/README.md`, and one community review (Reddit r/skillfully). Skills were not installed or executed; trigger rates and output quality are the author's own measurements and were not independently verified.
