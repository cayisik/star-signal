# openGym — self-hosted open-source workout and body-weight tracker with mobile apps

**Repo:** https://github.com/DuarteSantos8/openGym · **Language:** JavaScript · **License:** AGPL-3.0

## What does it do?
A comprehensive application designed to plan gym workouts, log sets, and track progress (1RM, muscle map, body weight). Runs on your own server (or just on your phone) with a single `docker compose up`; data stays as JSON in your folder under `./data`, with no subscriptions, accounts, or telemetry. Includes a 5,600+ exercise library, passkey login, cross-device field-level merging sync, and iPhone/Android/Apple Watch apps.

## Use cases
- Personal workout log: weekly routines, rotations, supersets, drop sets, warm-up sets, RIR/RPE column, rest timer.
- Progress analytics: estimated 1RM curves, annual activity heatmap, muscle-by-muscle volume and recovery map, body-weight target line.
- Data migration: import/export for FitNotes, Strong, Hevy (CSV or API key), Anneal, and Apple Health.
- Multi-profile use with family or friends on a home server / NAS / Kubernetes (invites, admin panel, session log).
- Optional AI coach (with your own Anthropic/OpenAI/Gemini/Ollama key) and querying workout history via an MCP server for Claude Desktop.
- Apple Health / Health Connect, webhooks (Home Assistant, n8n, ntfy), and logging sets via Apple Watch.

## Pros
- Data ownership: no external accounts, subscriptions, ads, or telemetry; the only thing to back up is the `./data` folder.
- Mature feature set: progression rules (linear, Greyskull, double/triple progression), plate calculator, multiple gym profiles, deloads, injury substitutions.
- True multi-device sync: field-level last-writer-wins merging, retry after 409 conflict; works offline.
- Strong privacy foundation: passkeys stay on the device (server stores only the public key), optional password login, and invite restrictions.
- Steady delivery: releases almost every month since September; 27 languages; prebuilt amd64 + arm64 Docker images.
- Transparency: AI coach and MCP are off by default; the README openly notes the project is developed with Claude Code and explains its test coverage.

## Cons
- Split license: while the code is AGPL-3.0, exercise animations/styles belong to gymvisual.com and sit outside that license; a commercial fork requires a separate license to keep or repackage the visuals.
- Contributor License Agreement (CLA): accepting a PR requires signing a one-time grant allowing copyright use/relicensing, which deters some developers.
- JSON files as storage: a small `node:http`-based API and file-based state; don't expect a database under high concurrency or thousands of users.
- Setup friction: Docker + an HTTPS domain are mandatory for most users (`RP_ID`/`ORIGIN` mismatch for passkeys is the main cause of login issues); requires certificate/passkey effort on a LAN.
- Crowded issue queue: 256 open issues (41 labeled bug) and 258 open PRs; since most of the community is new, some feedback may wait in queue.
- Heavy AI assistance: per the README, a large share of code, tests, and docs is written with Claude Code; increases review burden for teams wary of AI-generated code.
- Single-maintainer risk: releases and architectural decisions rest with one developer; as the project grew rapidly, long-term sustainability isn't proven yet.

## Repo health
- Stars: **27,197** (2026-12-21 live API) · Forks: 3,736 · Last commit: 2026-12-13 · Open issues/PRs: 514 (256 issues + 258 PRs) · Latest release: **v1.4.7** (2026-12-13)
- Assessment: active
- Launched July 18, 2026 and reached 27k stars in 5 months; last push 2026-12-20, releases every 2–4 weeks (v1.4.3 → v1.4.7). High maintenance velocity, though single maintainer + 500+ open items pose an operational risk.

## Best practices
- **Server setup:** Clone the repo, create `.env` from `.env.example`, put your HTTPS domain in `RP_ID` and `ORIGIN`, run `docker compose up -d`, and set `INVITE_ONLY=1` and `FIRST_USER_ADMIN=1` before the first profile.
- **Backup discipline:** Back up the `./data` folder (db.json, state-*.json, secret, vapid.json) daily; copy the folder before upgrading.
- **Migrating existing data:** If you are a Hevy/Strong user, import a CSV export first; try the phone app (serverless) for a 1–2 week trial to map workouts to your routine.
- **AI coach is optional:** No AI service is called in the default setup. Leave `COACH_DISABLED=1` if not using it; if using it, enter only your own provider key following `docs/AI_COACH.md`. The MCP server is not included in the Docker image and is installed separately.
- **Privacy settings:** Leave `AUDIT_IP=off` (default) and `ALLOW_GUEST=0`; use behind non-public HTTPS; enable `INTEGRATIONS_ALLOW_LAN` only if you want Home Assistant webhooks.

## Alternatives
- **Hevy / Strong** — if you want a mature mobile app and broad integrations without dealing with self-hosted setup (subscription, cloud data).
- **wger** — if you prefer a Django-based, database-backed, multi-user open-source tracker with a more "classic server" architecture.
- **FitNotes** — if an Android-only, completely offline, very lightweight logbook is enough (one of openGym's import sources).

## Verdict summary
- ✅ **Use:** If you want your data to stay on your own home server, want comprehensive workout logging + progress analytics, can set up Docker/HTTPS, and want a community-backed project with regular releases.
- ❌ **Skip:** If you want an easy zero-setup start (a Play Store app is enough), want to build a commercial product without AGPL + gymvisual media restrictions, or are looking for a database-backed high-scale infrastructure or a mature project with low issue load.
