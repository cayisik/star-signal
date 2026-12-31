# OpenMuse — self-hostable personal agent with its own browser, terminal, and files

**Repo:** https://github.com/CopilotKit/openfuse · **Language:** TypeScript · **License:** MIT (repo); CopilotKit Intelligence is separate and non-MIT

> ↻ 2026-12-03: the project was renamed from `openmuse` to `openfuse` (repo: `CopilotKit/openmuse` → `CopilotKit/openfuse`). This entry remains under the `openmuse` slug in the archive. Analysis dated 2026-10-23; 6,647 stars today.

## What does it do?

OpenMuse is an open-source skeleton for a Meta Muse-style "personal agent" application. It gives the agent a persistent Chromium browser, an optional isolated Linux terminal, and a file workspace; the agent plans the work, asks for approval on risky steps, and displays the result inside the app. A single codebase runs on iOS, Android, and web; you own the server, task worker, and browser worker.

## Use cases

- Running a Meta Muse-like personal agent on your own server and data.
- Working starter template for teams building an agent product (Expo/React Native + Hono + AG-UI).
- In-browser research, page reading, form filling, and PDF processing workflows.
- Drafting, sending, and creating events via Gmail/Google Calendar (every step approved).
- Price/stock/text-change monitoring and alerts; expense analysis from bank CSVs.
- Human-in-the-loop automation prototypes: plan, pause, resume, cancel, retry.

## Pros

- MIT licensed, full source; you can run and modify it on your own infrastructure.
- Serious architecture: durable tasks, crash recovery with SQL leases, approval and receipt records.
- Single codebase across iOS, Android, and web; the same agent session can be monitored on all three.
- "Take control" lets you take over the browser session opened by the agent and continue manually.
- Honest verification culture: 154 tests, real Chromium and Docker smoke tests; gaps are openly documented in `VERIFICATION.md` and `ROADMAP.md`.
- One-click deploy to Render; local sample mode requires no model, Google account, or Docker.

## Cons

- **Alpha:** live model quality, real Google account integration, Rich Threads replay, and Android device testing are still "pending".
- **Cloud dependency:** `CPK_INTELLIGENCE_API_KEY` is required in every mode; chat history lives on CopilotKit's hosted Intelligence service, which is not covered by the MIT license. PR #94 to run fully offline is still open.
- **Single-user:** single owner protected by a shared access key; no multi-user identity, retention policies, or export.
- **Heavy setup:** requires Node 24, pnpm 11.19, three services, Docker/Chromium, more than 512 MB RAM for PGlite, and Google OAuth configuration.
- **Narrow scope:** no autonomous payments/bookings, terminal network access is disabled, and only supported AcroForm PDFs are filled (no OCR).
- **Very young and volatile:** created September 15, 2026, no releases/tags, 125 commits; APIs may change. Telemetry is enabled by default (PostHog) and web search queries go to Parallel. Also carries confusion risk with `diggerhq/openmuse` of the same name.

## Repo health
- **Data as of 2026-12-22:** Stars: **6,725** · Forks: **993** · Open issues/PRs: **70** · Last commit: **2026-12-09** · Latest release: **none** · Last push: 2026-12-21 · Archived: no
- Assessment (2026-12-22): **active** — Last push 2026-12-21 and last commit 2026-12-09, no published GitHub release; opened on 15 September 2026, the repo reached 6,725 stars, alpha development continues with 70 open issues/PRs.

## Best practices

- **Quick evaluation:** Run local sample mode without a model, Google account, or Docker; see the task/approval/PDF flow in about half an hour via the "Complete the permission slip" scenario.
- **Building your own agent product:** Fork it, customize the `apps/mobile` UI to your brand, and keep the `apps/server` task engine and AG-UI layer; connect your model via `AGENT_BACKEND=model` + `OPENAI_BASE_URL` to a gateway like LiteLLM/OpenRouter.
- **Going to production:** Use the Render blueprint or compose file; pick the Standard plan + persistent disk, set `OPENMUSE_ACCESS_KEY` to at least 24 characters, `TOKEN_ENCRYPTION_KEY` to 32 random bytes (base64), and enforce HTTPS and restricted network access.
- **Browser worker:** Define the same `WORKER_TOKEN` on both the API and worker; do not expose the worker publicly, back up persistent Chromium profiles, and protect short-lived signed links for "Take control".
- **Gmail/Calendar:** Verify OAuth with a Google test user first; do not bypass the stored review flow for any send/modification; never auto-retry after an ambiguous external write.
- **Privacy priority:** Wait for PR #94 to merge—or implement local thread persistence yourself—before connecting a real Gmail account; disable telemetry.

Close the browser and restart the agent. Check which test site sessions, downloads and tabs carry over to the next task. Keep different users’ files separate.

## Alternatives

- **[openbot](https://star-signal.winternai.workers.dev/en/repos/openbot/)** — open-source, self-hosted "AI coworker" platform that gives every AI employee its own computer.
- **[OpenDots](https://star-signal.winternai.workers.dev/en/repos/OpenDots/)** — Open-source skeleton for always-on AI coworkers with their own computers.
- **[rakazo](https://star-signal.winternai.workers.dev/en/repos/rakazo/)** — an open-source, self-hosted AI teammate platform that gives every bot its own computer and memory.

## Verdict summary

- ✅ **Use it if:** You're a developer or team prototyping a self-hosted personal agent product, learning approval-gated browser/email/PDF automation architecture, or looking for an MIT-licensed starter skeleton.
- ❌ **Skip it if:** You're looking for a "set and forget" daily assistant for a non-technical user, require 100% offline/privacy operation, plan a multi-user deployment, or expect autonomous payments/bookings.
