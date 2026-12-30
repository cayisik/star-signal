# botstack — deploy your own always-on AI bots to Vercel with one command, chatting on web, Slack, Telegram and iMessage

**Repo:** https://github.com/ComposioHQ/botstack · **Language:** TypeScript · **License:** MIT

## What does it do?
Botstack is an open-source app for running your own AI bots: everyone who signs in creates their own bots that chat on the web, Slack, Telegram and iMessage, use thousands of apps through Composio, and remember across conversations (memory — retaining context between chats). One command, `npx create-botstack`, asks a few questions (name, model, channels), creates a private GitHub repository and a Vercel project with Postgres and Redis, and deploys; run it again in the same folder to continue or add a channel. It started from create-t3-app.

**Setup.** See [package.json](https://github.com/ComposioHQ/botstack/blob/266f90910c7ebfc5b3aed2bf8eb16ba3d71c7a4b/package.json) for the declared environment. Version constraint — `node >=26.15.0`. The dependency list includes `@ai-sdk/react`, `@bettermemory/core`, `@composio/core`, `@composio/vercel` and `@hookform/resolvers`. Package scripts include `build`, `check`, `dev` and `format`. Inspect what these names invoke before testing a local change.

## Use cases
- Personal/team assistant: per-user bots with conversation memory anyone signed in can own
- Slack/Telegram work bots: starting tasks from team channels, with Composio doing calendar and mail chores
- iMessage access: people adding their own phone number to chat with their own bot
- Tool-rich agents: giving a bot thousands of Composio app integrations as its toolbox without coding each one
- Fast prototyping: a T3 skeleton with Postgres/Redis already deployed to Vercel to build a bot on

## Pros
- One-command deploy: `npx create-botstack` asks name/model/channels, then creates a private repo plus a Vercel project (Postgres and Redis included) and deploys it
- Multi-channel with memory: web is built in; Slack needs no install via Composio's Slack bot, Telegram/iMessage run through Photon, and bots remember across conversations
- Broad tool access: bots can use thousands of apps through Composio — no need to wire every integration by hand
- Your own infrastructure: bots run on your Vercel account, re-running in the same folder continues setup or adds channels; MIT licensed
- Developer-friendly start: local flow is documented (`pnpm install`, `.env`, `./start-database.sh`, `pnpm db:migrate`, `pnpm dev`)

## Cons
- Brand-new, single-maintainer scaffold: created December 22, 2026, 1 contributor, no release, 5 open issues — maintenance rests on one person and Composio's attention
- Triple vendor dependency: you need a Vercel account, a Composio API key and, for Telegram/iMessage, a Photon account; the costs (Vercel, model, Composio/Photon) are yours and can surprise you
- Bleeding-edge runtime requirement: Node.js 26.15 or later plus the GitHub CLI — the newest Node line can clash with frozen enterprise LTS (long-term support) environments
- Wide security surface: an always-on agent that lets anyone create a bot, reaches thousands of tools and enters iMessage with personal numbers — leaked keys and over-broad permissions are a real risk, with no mature audit tooling
- Channel fragility: Slack depends on Composio's bot and Telegram/iMessage on Photon; if either shuts down or reprices, the channel breaks

## Repo health
- **Data as of 2026-12-27:** Stars: **323** · Forks: **56** · Open issues: **5** · Last commit: [2026-12-23](https://github.com/ComposioHQ/botstack/commit/266f90910c7ebfc5b3aed2bf8eb16ba3d71c7a4b) · Latest release: none · Last push: 2026-12-23 · Archived: no · [GitHub](https://github.com/ComposioHQ/botstack)
- Assessment (2026-12-27): **maintained** — created December 22 with the last commit and push on December 23; release-less and single-contributor, a fast-start repo riding on Composio's attention.

## Best practices
- **Scenario:** First setup → **How to use:** Check Node 26.15+ and `gh` are installed; run `npx create-botstack` to create the private repo and Vercel project (with Postgres/Redis), try the first bot on the web channel, then re-run in the same folder to add Slack
- **Scenario:** Key hygiene → **How to use:** Keep Composio and model keys only in `.env`, confirm the generated GitHub repo is private, and do not hand a public bot thousands of tool permissions on day one
- **Scenario:** Cost limits → **How to use:** Set Vercel and model usage alerts and watch the Photon/Composio bills — an always-on bot runs 24/7, so idle spend and runaway loops are real risks
- **Scenario:** Adding channels → **How to use:** Create the Telegram bot in Telegram first and add each person for iMessage with their own number; when filing issues, separate Composio/Photon-side problems from bot-side ones

**Worked example.** Check duplicate delivery in a test channel. Verify persistence and single replies after restart. Matching display names do not establish cross-channel identity.

Related source — [cli/package.json](https://github.com/ComposioHQ/botstack/blob/266f90910c7ebfc5b3aed2bf8eb16ba3d71c7a4b/cli/package.json).

## Alternatives
- **n8n** — if visual workflow automation is enough instead of a chat bot; self-hostable, but the bot-channel experience is less ready-made
- **Botpress** — if you want a hosted, low-code chatbot platform; you move to the vendor's platform instead of your own Vercel stack and Composio tool access
- **Roll your own on create-t3-app + the Vercel AI SDK** — if you want full control of this scaffold yourself; more work, but no vendor lock-in or Photon/Composio dependency
- **OpenClaw and similar open agent forks** — if you need a community scaffold that has run multi-channel agents on one server for longer; audit its security and maintenance model separately

## Verdict summary
- ✅ **Use:** If you want a multi-channel bot (web/Slack/Telegram/iMessage) with Composio tools and cross-conversation memory, deployed to your own Vercel account with one command — and you can run Node 26.15+.
- ❌ **Skip:** If you need a released, mature product; do not want Vercel/Composio/Photon accounts and bills; cannot accept the security risk of an always-on agent anyone can give a bot to; or must run on a frozen enterprise LTS Node.
