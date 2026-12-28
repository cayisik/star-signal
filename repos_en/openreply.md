# openreply — self-hosted ManyChat alternative that DMs commenters when an Instagram comment matches your keyword

**Repo:** https://github.com/diwennee/openreply · **Language:** TypeScript · **License:** MIT

## What does it do?
OpenReply is an open-source, self-hosted ManyChat alternative that sends a private message to a commenter via Meta's official API when their Instagram post or reel comment contains a keyword you set. It uses no browser automation, scraping, or Instagram password; you connect an Instagram Business/Creator account through your own Meta app (or Zernio), build a campaign, and a separate worker process handles queued jobs and sends the DM (and, if you want, a public comment reply). It also includes a follow gate, click-tracked links, two-button messages, multi-account/workspace support, an inbox, and a read-only API/MCP.

## Use cases
- Sending a link by automated DM to someone who comments "LINK" on a reel/post — without a ManyChat subscription
- Triggering story replies and incoming DMs with the same keyword rules
- Turning on a follow gate so commenters who don't follow you don't get the link immediately
- Managing multiple Instagram accounts in agency/team workspaces with roles
- Measuring clicks and CTR on campaign links; replying from the inbox within Meta's 24-hour DM window
- Letting agents query campaigns, links, and aggregate stats over the read-only API/MCP

## Pros
- MIT-licensed and self-hosted: no per-seat/per-person plan limits; the software is free, cost is only hosting and an optional provider
- Official Meta API: no scraping, browser automation, or Instagram password; a queue that respects the 750 private-reply/hour limit and per-account rate limiting
- Broad feature set: multi/fragmented keywords, public replies, DM and story triggers, follow gate, `{username}` personalization, two-button messages, click tracking, inbox, logs, 6 UI languages
- Modern stack and docs: Next.js 16/React 19, Prisma 7 + PostgreSQL, BullMQ/Redis, Auth.js, Zod, Vitest; `docs/setup.md` plus a ready-made setup prompt for AI assistants; a free reference install on Vercel + Neon + Redis Cloud + Oracle Always Free + Resend
- High community interest: 3,881 stars and 2,112 forks in 5 months; the lead developer has 123 commits, with community PRs and Discord support

## Cons
- Heavy setup and operations burden: PostgreSQL, Redis (TCP), an always-on worker, an HTTPS web app, Resend, and a Meta app/webhook (App Review included) or paid Zernio; the demo site is not a service — you must deploy your own copy
- Fragile Meta side: postback/DM webhooks don't arrive on Unified-login apps (#141, #138), the follow-gate DM can silently drop after a button tap (#152), and magic-link email scanners can consume the token (#99); fix PRs exist but have not merged yet
- Maintenance and version risk: a young project opened 17 July 2026, no release tags, last commit 26 November 2026, 16 open issues + 23 open PRs piled up; a single lead developer, and updates/rollbacks are your responsibility
- Instagram's unpublished rate limits: even though 750 DMs/hour is documented, `docs/setup.md` says accounts can get throttled to ~134/hour and ~85/hour after 960 DMs in 12 hours; conservative rate settings are essential
- Scope limited to Instagram: no Facebook, LinkedIn, or other channels (#40); no Turkish UI (English, Traditional Chinese, Portuguese, Russian, Spanish; German in PR)
- The Zernio fast path is a paid sponsor service with some feature limits. When migrating from ManyChat, if you don't disconnect the old tool you get a "thread owner" error

## Repo health
- **Data as of 2026-12-22:** Stars: **3,881** · Forks: **2,112** · Open issues/PRs: **39** (16 issues + 23 PRs) · Last commit: **2026-11-26** · Latest release: **none** · Last push: 2026-11-26 · Archived: no
- Assessment (2026-12-22): **active** — opened 17 July 2026 and gathered 3.9K stars in 5 months; last commit 2026-11-26 and community PRs kept arriving in December, but there are no release tags and the PR queue has piled up.

## Best practices
- **Scenario:** Choosing a provider before setup → **How to use:** If you don't want to build your own Meta app, use the paid Zernio connection; if you don't want a Meta app at all, run the AI-assistant setup prompt from `docs/setup.md` inside the clone; don't mix the two paths' settings.
- **Scenario:** Worker and environment sharing → **How to use:** `npm start` (web) and `npm run worker` must run with the same `DATABASE_URL`, `REDIS_URL`, and `ENCRYPTION_KEY` values; put the worker on an always-on VM/Railway service, not Vercel, verify the Resend domain, and run `prisma migrate deploy` on deploy.
- **Scenario:** Migrating from ManyChat → **How to use:** Grant Conversation routing permission to OpenReply in Meta Business Suite and disconnect the old tool; test the comment → DM → button-tap flow end to end with a second account.
- **Scenario:** Rate limits and log watching → **How to use:** Start with `COMMENT_DM_MAX_PER_HOUR=90`; if you see repeated 100/2534001 rejections in DM Logs, lower the value and watch the worker during bulk launches.
- **Scenario:** Version and backup discipline → **How to use:** Since there's no release, pin the commit SHA you deploy; follow or test in your own fork PRs like #146 (magic-link scanners), #153 and #154 (DM/webhook records); set up a PostgreSQL backup and a worker restart policy.
- **Scenario:** Testing the follow gate separately → **How to use:** If you enable `requireFollow`, try the scenarios with accounts that follow and don't follow; check the logs for silent drops like #152.

## Alternatives
- **ManyChat** — if you want zero infrastructure and support; free for 25 people, $17–$199/month plans (~$14–$139 billed yearly)
- **Zernio** — if you don't want to set up your own Meta app but still want to run OpenReply on your own server (paid connection provider)
- **n8n / Make + Meta webhook** — if a single comment→DM flow is enough; queue, follow gate, and admin panel become your job
- **instagram-comment-to-dm (original fork)** — if a simpler, single-feature starting point is enough and you don't want OpenReply's extra surface
- **Chatfuel / SendPulse** — if you want a multi-channel hosted bot and templates; not open source and requires a subscription

## Verdict summary
- ✅ **Use:** If you know how to run PostgreSQL/Redis/a worker, want to escape ManyChat's per-person subscription, and want comment→DM, follow gate, click tracking, and an inbox over the official Meta API — a self-hosted MIT solution is enough.
- ❌ **Skip:** If you need zero maintenance, a ready hosted service, and support; if you don't want a Meta app/App Review or paid Zernio; if you expect a versioned, stable product with guaranteed upkeep; or if setting up infrastructure for a few small campaigns is too much.
