# Cindy — Open-source desktop and mobile client for Claude Code, Codex and Pi

**Repo:** https://github.com/makecindy/cindy · **Language:** TypeScript · **License:** Apache-2.0 (client repository; server code is not in this repo)

## What does it do?
Cindy is an open-source project comprising Electron desktop and Expo/React Native mobile clients, designed to unify agent backends like Claude Code and Codex alongside models and tools in a single workspace. The current README also lists Pi. A switch passes a summary of work so far to the next agent. Confirm that unresolved questions and relevant file paths survive that handoff. It offers mid-task model or agent backend switching, parallel agent execution, and interaction with local files. This repo holds only the client code; the backend is separate and closed-source. There is a "Skip Sign-In" option for local agents, though server-based features are unavailable in that mode.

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
- **Data as of 2026-12-22:** Stars: **11,379** · Forks: **1,576** · Open issues/PRs: **3,324** · Last commit: **2026-12-22** · Latest release: **v0.1.198** (2026-12-21) · Last push: 2026-12-22 · Archived: no
- Assessment (2026-12-22): **active** — last commit and last push 2026-12-22, latest release v0.1.198 came out 2026-12-21; 3,324 open issues/PRs continue as high volume.

## Best practices
- **Scenario:** Personal developer workflow → **How to use:** Try local agents first with "Skip Sign-In", then evaluate separately which features require a cloud account.
- **Scenario:** Sensitive codebase → **How to use:** Inspect official endpoints and model providers; restrict tool permissions and never accept changes without reviewing them.
- **Scenario:** Telemetry-free usage → **How to use:** Consider building from source; follow the README steps to disable TapDB and verify the build output.
- **Scenario:** Team setup → **How to use:** Pin Node/pnpm/Git LFS versions, follow the DCO contribution rule, and account for the fact that this repo alone does not provide a self-hosted backend.

**Worked example.** Create a task plan on desktop, then open the same task on a phone. Record which file paths, attachments and pending approvals appear. Disconnect and ask the local agent to summarize a single file. Client startup, history synchronization and file access are separate capabilities. If self-hosting matters, identify where the proprietary service enters the workflow before choosing a deployment. Repeat with a disposable project and a fresh account. Check whether a previously cached conversation remains readable without a live server. A cached reply provides weak evidence of offline execution. Ask a fresh question about a newly created file to distinguish the two conditions.

Related source — [NOTICE](https://github.com/makecindy/cindy/blob/8145d37d91926bb35b496f2db4193daf66705d85/NOTICE).

## Alternatives

- **[alma](https://star-signal.winternai.workers.dev/en/repos/alma/)** — GUI client that shows herdr coding agents as chats and is itself a multi-provider agent harness for desktop and phone.
- **[t3code](https://star-signal.winternai.workers.dev/en/repos/t3code/)** — control panel to manage coding agents like Claude Code / Codex from a single UI on any device.
- **[infinitary-apps](https://star-signal.winternai.workers.dev/en/repos/infinitary-apps/)** — A desktop app for coordinating multiple AI agents.

## Verdict summary
- ✅ **Use it if:** You want to unify different agent backends and models in a single desktop/mobile workspace and are comfortable with its cloud and telemetry defaults.
- ❌ **Skip it if:** Full self-hosting, zero telemetry/external services, or a mature, low-churn enterprise platform is a hard requirement.
