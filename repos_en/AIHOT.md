# AIHOT — Self-hosted news site framework that generates LLM-powered daily industry briefings from your own sources

**Repo:** https://github.com/KKKKhazix/AIHOT · **Language:** TypeScript · **License:** MIT

## What does it do?
AIHOT is the engine behind the aihot.news AI news site operated by Chinese creator "数字生命卡兹克". It collects news from six source types (RSS, web lists, JSON APIs, X accounts, WeChat accounts, script-pushed content); puts each item through a pre-filter, then has an LLM score it twice independently against the same rubric, selects items passing the threshold, and generates Chinese titles/summaries. It merges different sources covering the same story into a single "event", computes heat based on the number of independent sources, and publishes a daily briefing every morning at 08:00 (plus weekly/monthly). By editing the source list, taxonomy, all prompts, and selection thresholds in the `industry/` directory, it adapts to another vertical without touching code. Stack: Node.js 24, Fastify, React Router SSR, PostgreSQL 17, pg-boss, Docker Compose.

## Use cases
- Building your own daily "industry pulse" briefing site in a vertical such as legal, HR, finance, or mining
- Automated daily digest page prepared ahead of a team's morning standup (web + RSS + email/Feishu/DingTalk/GitHub-style push hooks)
- Clean, source-traceable industry news feed to feed into agents: MCP server, `/api/v1`, RSS, `llms.txt`, and Agent Markdown outputs
- Competitor/product tracking: focused monitoring via curated company pages and topic pages (company, direction, content type)
- Quantifying editorial filtering: calibrating the scoring standard via SelectBench/`eval-selection.ts` with 100–200 examples you label yourself
- Content teams wanting more than an RSS reader—wanting an LLM to answer "what matters"

## Pros
- Transparent and swappable editorial logic: all scoring prompts (`industry/prompts/`), thresholds (`industry/selection.ts`), source list, and taxonomy live in one folder; no code changes needed to edit prompts
- Solid engineering discipline: dual independent scoring, tier-based thresholds (T1 60 / T1.5 65 / T2 76), single counting per independent source within a 48-hour window with 24-hour half-life event-based heat, and event assignment that isn't overwritten on top of visual/human corrections
- Built-in cost brakes: idempotent flow writing a "receipt" before every paid request (model, X, WeChat, Jina) so crashes don't double-spend, plus per-minute/hour/day budget circuit breakers
- Agent-ready API surface: MCP, OpenAPI (`/openapi-v1.json`), RSS, `llms.txt`, Agent Markdown; a single unified reading layer
- Very rapid community traction: 12.3K stars and 2.8K forks in 3 months; 557 PRs opened (0 open PRs), 9 issues opened and closed
- Adaptable beyond Turkish/English: README.en.md and README.ja.md exist; steps to change UI language are documented (code and UI default to Chinese)

## Cons
- The author explicitly states "I'm not a professional developer, I rewrote the code with AI"; the repo is a **snapshot** from the live site, not a polished general framework. Upstream sync is not guaranteed
- No release discipline: zero tags/releases, using in-repo `changelog.json` and commits instead of release notes; merging updates is on you
- Language barrier: despite English/Japanese README summaries, documentation, UI, prompts, and generated content default to Chinese
- Token cost depends on the user: the author's 152-item demo run took ~930 model calls. One international news site operator running a broad source pool reported ~$90/day in costs (Panda AI roundup); bills climb if you don't prune low-yield sources
- Switching verticals isn't "change the site name": the 5-axis × 7-content-type weight table and noise thresholds are written for AI news; sourcing from scratch + calibrating on 100–200 examples takes real work
- Brand license: code is MIT, but the AIHOT name and logo are excluded from the license; if taking a fork public, you must replace the name, logo, `mcpPrefix`, and share images everywhere
- Reliance on paid third-party services: X (SocialData), WeChat (paid search service), Jina Reader — half the sources depend on external service quotas/terms
- Real self-hosting overhead: starts at 2 cores / 4 GB, PostgreSQL backups, Docker/Compose, single admin account, not multi-tenant; not a zero-maintenance reader app

## Repo health
- **Live (2026-12-21):** Stars: **12,394** · Forks: **2,830** · Open issues: **0** · Open PRs: **0** (557 total PRs opened) · Last commit: **2026-12-21** · Latest release: **none (no tags/releases)** · Last push: **2026-12-21** · Created: 2026-09-28 · Homepage: aihot.news
- Assessment: **active** — over 100 commits between Dec 12 and Dec 21 (frequent intraday pushes); all 9 issues closed; however, no version tags are published and upstream sync is not guaranteed.

## Best practices
- **Zero-cost trial:** `git clone … && node scripts/init-env.ts --llm-key <key> && docker compose up -d --build` → `localhost:3000`. Content arrives in the first 1–2 minutes, first 100+ items processed in ~30 minutes. Pick DeepSeek/Qwen/Zhipu (OpenAI-compatible) as the model; turn off reasoning mode or allocate `LLM_REASONING_TOKENS`.
- **Start narrow:** Run with the 18 demo AI sources, then swap in only 15–20 high-quality sources from your own vertical. Cost scales linearly as you add sources; avoid "aggregator of everything" sites.
- **Calibration loop:** Label 100–200 items as "select / reject / borderline" → run `node scripts/eval-selection.ts --gold …` to inspect the precision/recall curve across thresholds 40–90 → write failure cases into the prompt's criteria/noise rules → only then touch the threshold. "Criteria first, threshold second."
- **Cost observability:** Check per-step call/token counts under Admin → "Model and evaluation"; move expensive steps to cheaper models via variables like `PREFILTER_MODEL` and `SCORE_MODEL`. Set X/WeChat/Jina limits to 0 in "Settings → Paid request limits" to disable them or set daily caps.
- **Brand cleanup:** Before going live, replace `site/site.ts` (name, vertical vocabulary, publish hours), `site/brand/`, `site/pages/`, `mcpPrefix`, and share images with your own brand; otherwise you violate the MIT brand exception.
- **Agent handoff:** Instruct Claude Code/Codex: "Read AGENTS.md and docs/customize.md, adapt the site to vertical X, then run `npm run typecheck`, `npm test`, `node scripts/smoke.ts`"; `industry/prompts/selection-score.md` is where you'll spend the most time.

## Alternatives
- **Feedly / Inoreader / Google News** — if you only want tracking and reading without LLM costs or selection calibration
- **NewsNow** — if you just want a personal "a little bit of everything" trending feed; not AIHOT's target audience
- **GPT Researcher** — if a one-off deep research report suffices and you don't need a continuously publishing site framework
- **n8n / Dify + RSS + LLM** — if a low-code, small daily digest flow is enough and you don't want full site/SSR/Admin overhead
- **Custom Node/Python script + static site** — if you want 3–5 sources, uniform summaries, and low maintenance without AIHOT's 4 containers and calibration loop

## Verdict summary
- ✅ **Use:** You're a content/intel team publishing regularly in a vertical; you have the source list and domain sense of "what matters"; you can cover LLM API costs, operate Docker/PostgreSQL, and invest effort in score calibration; and you want a single-source publishing layer that agents can read too.
- ❌ **Skip:** You're looking for a zero-maintenance news reader app; you don't want LLM costs or key dependencies; you don't want to deal with Chinese UI/docs; you expect a versioned, guaranteed library with regular upstream releases; or statically summarizing just 3–5 RSS feeds is enough.
