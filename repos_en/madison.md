# madison — an open-source AI agent for your Google and Meta ads that watches, proposes changes and waits for your approval

**Repo:** https://github.com/zernio-dev/madison · **Language:** TypeScript · **License:** Apache-2.0

## What does it do?
Madison is an open-source AI agent (agent — software that plans and acts on your behalf) that watches your Google Ads and Meta Ads accounts with hourly, daily and weekly sweeps and reports problems with recommended actions. You can ask about your campaigns in chat, have it write ad copy from your company folder (brand, voice and targets), and save a request once to run on a schedule as a routine. The core rule: it never changes ads by itself — it stages each change (stage — prepares a draft awaiting approval) for you to approve or reject in the web app.

## Use cases
- Ad monitoring: hourly sweeps reporting tired ads, rising frequency and budget problems by severity
- Campaign chat: asking "what is happening in this campaign?" and getting tables with its work shown
- Ad copy drafting: copy in your voice written from the company-brain files
- Scheduled routines: writing a weekly report or check once and having it run itself
- Self-hosting: one-command Docker setup with `npx @zernio/madison`, or the cloud version with your own keys

## Pros
- Approval-first safety: changes are staged for your approve/reject; the only exception is autonomy rules you turn on yourself — one button pauses all of them
- Company-brain flow: "Build my brain" reads your website, drafts brand/target/voice files for your confirmation, and ad copy is written from that knowledge
- Multi-model: your Claude, OpenAI or Gemini key, or your own Claude/OpenAI login; an AGENTS.md-based install prompt for Claude Code/Codex/Gemini CLI is documented
- One-command install: `npx @zernio/madison` (Node 20+) or Node-free `install.sh`; Docker 28+/Compose 2.26+ with a browser setup wizard
- Open license and deep docs: Apache-2.0 code, with self-hosting, updates, backups and each check's defaults documented separately

## Cons
- Very new and vendor-built: created December 23, 2026, at v0.1.6 (December 24) with a single organisation contributor; it connects to ad accounts through the Zernio Ads API — a Zernio account and key are required by design
- Cost and account chain: Zernio plus model-provider bills are yours; the cloud version logs in with Zernio, while self-hosting means you manage Docker and key files yourself
- Agent shell power: with Docker it runs as its own Linux user, but without Docker it runs as you; the README tells you to read `docs/user/agent-user.md` first — routines may open only the sites named in the routine and given at setup
- Ad spend risk sits on your toggle: turning on an autonomy rule removes the approval shield, and a wrong budget/frequency call burns real money — the pause-all button is a rescue, not prevention
- Trademark boundary: the Madison and Zernio names and logos are not covered by the licence (TRADEMARK.md); you cannot sell a fork under the same brand

## Repo health
- **Data as of 2026-12-27:** Stars: **198** · Forks: **26** · Open issues: **4** · Last commit: [2026-12-24](https://github.com/zernio-dev/madison/commit/12a4c389f0564110c7577801f8dfa3b903dbbb5e) · Latest release: [v0.1.6](https://github.com/zernio-dev/madison/releases/tag/v0.1.6) (2026-12-24) · Last push: 2026-12-24 · Archived: no · [GitHub](https://github.com/zernio-dev/madison)
- Assessment (2026-12-27): **active but v0.1.x** — created December 23 with v0.1.6 on December 24; a single organisation contributor and the Zernio dependency define the maintenance risk.

## Best practices
- **Scenario:** Safe first setup → **How to use:** With Docker 28+ run `npx @zernio/madison` or the clone path (`scripts/setup`); never type the Zernio login or model key into chat or a command line — put each key in a file yourself, as AGENTS.md says
- **Scenario:** Building the company brain → **How to use:** Click "Build my brain" on the Brain page or say it in chat; confirm every drafted file it writes from your website — ad copy is only as good as these files
- **Scenario:** Approval-disciplined operation → **How to use:** Stay in the default stage-and-approve flow; ask in chat for the numbers behind each proposal, enable autonomy rules only on small test budgets, and know where the pause-all button is
- **Scenario:** Routine boundaries → **How to use:** Limit scheduled routines to the sites you named at setup; in self-hosting, enable command/file-write powers only deliberately (docs/user/self-hosting.md)
- **Scenario:** Agent-assisted install → **How to use:** Paste the ready-made prompt with AGENTS.md steps into Claude Code/Codex/Gemini CLI; choose the ad account and enter keys yourself — never tell the agent to place your keys

## Alternatives
- **Build your own agent on the Zernio Ads API** — if you want Madison's watch/approve flow bent to your needs; one API covers Google, Meta and more, with a small example in `docs/internals/building-on-zernio.md`
- **Google Performance Max / Meta Advantage+ (built-in automation)** — if you trust the platforms' own automation; no approval screen or company brain, and you submit to platform budget rules
- **The Zernio cloud (app.madison.sh)** — if you want no install; Zernio login plus your own model key, with the vendor running the infrastructure
- **General chat agents (Claude/Codex) + CSV exports** — if a monthly report is enough; routine watching and the stage/approve screen become your own job

## Verdict summary
- ✅ **Use:** If you want an open-source agent that watches your Google/Meta ads, proposes changes without ever changing ads unapproved, and writes copy from your company brain — self-hosted in Docker or in the cloud — accepting Zernio and model bills.
- ❌ **Skip:** If you would tie a critical ad account to v0.1.x single-organisation maintenance; do not want the Zernio dependency and key handling; would run the agent's shell without Docker unread; or plan to sell your own product under the Madison brand.
