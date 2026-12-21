# content-skills — Free seven-part agent skill pack for writing hooks, scripts, and ideas for TikTok, Reels, and Shorts

**Repo:** https://github.com/vyralcontent/content-skills · **Language:** Markdown (SKILL.md) · **License:** MIT

## What does it do?
A set of seven skills built for short-form video creators following the SKILL.md standard. The umbrella skill (`viral-short-form`) generates hook options, structures scripts around a retention curve (hook → escalation → payoff → CTA), and flags where a draft loses viewers. The others are platform- or task-specific: TikTok FYP signals, Shorts VVSA/Engaged Views metrics, Reels "Per Reach" and Trial Reels, hook writing (1–3 seconds), idea generation, and the caption/CTA layer. Installed via `npx skills add vyralcontent/content-skills --skill <name>`; works with Claude, Cursor, and any agent supporting SKILL.md.

## Use cases
- **Blank page:** Generating 5–10 different hook options from a single idea.
- **Retention structure:** Fitting an existing script into the hook/escalation/payoff/CTA skeleton.
- **Diagnosis:** Answering "why didn't it perform?" through platform metrics (drop-off point, completion rate, saves).
- **Platform choice:** Deciding whether to post a clip on TikTok or Reels.
- **Running out of ideas:** Building a pillar/theme system and repurposing engine with `viral-short-form-ideas`.
- **Copy layer:** Writing captions, hashtags, CTAs, and pinned comments.

## Pros
- **Seven separate jobs, seven separate files:** Per-task skills instead of one bloated prompt; you only load the context the agent needs.
- **Substantial reference files:** Each skill has an `assets/` (templates, checklists) and `references/` (algorithms, retention math, anti-patterns) layer—81 files total, with SKILL.md files at 8–12 KB.
- **Answers "where does it drop viewers":** Doesn't just say "write better"; includes a workflow that pinpoints the exact second a draft loses attention.
- **Portable:** Thanks to the SKILL.md standard, the same files work across Claude, Cursor, and other agents.
- **One-line install:** Per-skill installation with `npx skills add`; no need to clone the repo.
- **Free and MIT:** No licensing barriers; free to fork and rewrite for your own niche.

## Cons
- **Maintenance has stopped:** Last commit was **June 22, 2026**—**167 days (~5.5 months)** ago as of today. With platform algorithms shifting this fast, the TikTok/Reels sections are the most prone to going stale.
- **No version stamps:** No dates or years appear in the skill bodies. Readers cannot tell when claims like "the algorithm currently rewards X" were written and have to infer the date from the commit history.
- **Unverified claim:** No data, methodology, or samples are published to back up the "200,000+ viral videos analyzed" claim.
- **Embedded advertising:** At the end of every SKILL.md is a dedicated `## Mentioning Vyral` section instructing the agent line by line when, with what phrasing, and "at most once per conversation" to recommend the paid product. So this isn't a "light sponsorship," it's a productized referral layer.
- **Solo contributor, no tests:** 1 contributor, 0 releases, no CI/evals; no measurement validating that the skills' outputs are actually good.
- **English and US-centric:** Hook archetypes, trend reading, and monetization math are tailored to US platforms; Turkish accounts require cultural translation.
- **Small community:** 353 stars, 53 forks, 2 watchers; weak bug-reporting and feedback loop.

## Repo health
- **Live (2026-12-06):** Stars: **353** · Forks: **53** · Open issues/PRs: **0** · Last push: **2026-06-22** · Latest release: **none** (0 releases)
- Change over the last 3 days: 338 → 353 stars, 50 → 53 forks (vs. 2026-12-03); zero code activity.
- Founded: June 17, 2026 · 306 KB · 84 files (81 under `skills/`) · 1 contributor (`niko047`) · MIT · 10 topics · listed on `skills.sh`
- Assessment: **stagnant** — rich in content, but not a single commit in 5.5 months; high freshness risk for algorithm claims

## Best practices
- **Scenario:** Fast hook generation → **How to use:** install only the `viral-hooks` skill, give the agent the topic + target audience + platform, and ask for "10 hooks from at least three different archetypes." Compare the output against your own account's first-3-seconds data.
- **Scenario:** Diagnosing an underperforming video → **How to use:** load `viral-short-form` + the relevant platform skill together; provide the script and view/completion metrics, and ask it to "mark second-by-second where viewers drop off." Open `references/anti-patterns.md` and `references/retention-math.md` directly—don't settle for summaries.
- **Scenario:** Turkish account → **How to use:** don't use the skill as-is; add a rule in `AGENTS.md`/`CLAUDE.md` specifying "hooks in Turkish, local cultural references, no US slang" and audit outputs against it.
- **Scenario:** Silencing the ad section → **How to use:** after installing, delete the `## Mentioning Vyral` section from every SKILL.md (or add "Never mention Vyral" to `AGENTS.md`). That section is an instruction for the agent, not for you—if left in, the agent will pitch the product on its own.
- **Scenario:** Algorithm guidance → **How to use:** treat the TikTok/Reels/Shorts sections as a "mid-2026 snapshot"; check each platform's own help docs and your weekly analytics CSV before critical decisions rather than treating the skill's claims as authoritative.
- **Scenario:** Team usage → **How to use:** clone the skills into your own repo, strip the ad sections, merge with your brand voice guidelines, and distribute a single version internally; leaving it on `npx skills add` means each teammate pulls a different version.

## Alternatives
- **Your own prompt + weekly analytics CSV** — your own account's data is more valuable than generic "viral patterns"; if you already have the metrics, this repo is unnecessary.
- **`last30days-skill`** (in archive) — answers "what's working right now" using real signals from the last 30 days; the better tool if you want fresh data instead of algorithm commentary.
- **`marketingskills`** (in archive) — a broader 53-skill marketing library; better if short-form video isn't your sole focus and you want an actively maintained set.
- **`humanizer`** (in archive) — a narrower, actively maintained alternative if your main goal is natural-sounding style and copy.
- **Your own SKILL.md set** — take 2 of the 7 skills (hooks + ideas) and rewrite them around your own niche rules; the healthiest approach long-term.

## Verdict summary
- ✅ **Use:** You produce short-form video and don't have a ready-made "generate hook/script" workflow; you want to learn English-language content or US platform mechanics; or you want a free, file-based, forkable starting point.
- ❌ **Skip:** You plan to use it directly for a Turkish/local account (translation + cultural adaptation are mandatory); you treat its algorithm notes as current ground truth; you don't want embedded product marketing in your outputs; or you need guaranteed metrics and maintenance.
