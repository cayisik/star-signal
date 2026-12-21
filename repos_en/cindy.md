# Cindy — Client unifying Claude Code, Codex, and models into a single local AI agent

**Repo:** https://github.com/makecindy/cindy · **Language:** TypeScript · **License:** Apache-2.0 (client repository; server code is not in this repo)

## What does it do?
Cindy is an open-source project comprising Electron desktop and Expo/React Native mobile clients, designed to unify agent backends like Claude Code and Codex alongside models and tools in a single workspace. It offers mid-task model or agent backend switching, parallel agent execution, and interaction with local files. This repo holds only the client code; the backend is separate and closed-source. There is a "Skip Sign-In" option for local agents, though server-based features are unavailable in that mode.

## Use cases
- Using Claude Code and Codex inside the same desktop/mobile client
- Switching between different models and agent backends mid-task
- Combining agents across planning, parallel execution, and review steps
- Working with agents over local files and signed-in applications
- Connecting tools and automations via MCP, skills, and scheduled jobs

## Pros
- Desktop and mobile clients are developed together in a shared TypeScript/pnpm monorepo
- Documented options to work with an existing Claude Code/Codex plan, your own API keys, or local models
- States that local files remain on your machine by default; product docs highlight change review/rollback features
- Apache-2.0 license permits commercial use and forking
- Desktop distribution packages for macOS, Windows, and Linux plus contribution guidelines are available

## Cons
- Client-only open source; full-stack self-hosting is not possible from this repo
- Default endpoints connect to Cindy's official cloud services; "Skip Sign-In" disables server features
- Official builds send TapDB analytics (device/OS/version tied to account ID), plus limited heartbeats while signed in. The README notes chat and file contents are not sent to analytics. Those who don't want telemetry must disable it when building from source
- Requires Node.js 22, pnpm 10, and Git LFS; the repo is large and the desktop/mobile toolchain is complex
- The repo changes rapidly and the open issue count is very high (1,906 in the API view); support prioritization may be unpredictable
- Because multiple models, accounts, and permissions are involved, you should verify external service and tool permissions before using it on sensitive data

## Repo health
- **Live (2026-12-03):** Stars: **10,952** · Forks: **1,440** · Open issues/PRs: **4,611** · Last push: 2026-12-03 · Latest release: **v0.1.155** (2026-12-02)
- Last commit: October 23, 2026 · Stars: 3,320 · Open issues: 1,906 · Latest release: v0.1.115 (October 23, 2026)
- Assessment: **Very active, early-stage** — frequent commits and releases; high issue count, rapid product churn, and a separate backend make long-term stability hard to evaluate. Data fetched from GitHub API on October 23, 2026.

## Best practices
- **Scenario:** Personal developer workflow → **How to use:** Try local agents first with "Skip Sign-In", then evaluate separately which features require a cloud account.
- **Scenario:** Sensitive codebase → **How to use:** Inspect official endpoints and model providers; restrict tool permissions and never accept changes without reviewing them.
- **Scenario:** Telemetry-free usage → **How to use:** Consider building from source; follow the README steps to disable TapDB and verify the build output.
- **Scenario:** Team setup → **How to use:** Pin Node/pnpm/Git LFS versions, follow the DCO contribution rule, and account for the fact that this repo alone does not provide a self-hosted backend.

## Alternatives
- Continue — when you want to manage model and provider selection inside your IDE.
- Open Interpreter or OpenHands — when you need different local/remote agent execution flows.
- Using Claude Code or Codex directly — if a single agent backend is enough and you don't want an extra client.

## Verdict summary
- ✅ **Use it if:** You want to unify different agent backends and models in a single desktop/mobile workspace and are comfortable with its cloud and telemetry defaults.
- ❌ **Skip it if:** Full self-hosting, zero telemetry/external services, or a mature, low-churn enterprise platform is a hard requirement.
