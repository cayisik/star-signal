# aperture — Security monitoring for AI agent activity across endpoints

**Repo:** https://github.com/therandomsecurityguy/aperture · **Language:** Go · **License:** BSD-3-Clause

## What does it do?
Aperture is a security system that tracks which tools company AI agents call and which data they touch. A small sensor goes on computers and records gather on your server. It first observes only; once rules mature, it can block some actions.

## Use cases
- List agents and MCP servers in use.
- Report risky commands to a security team.
- Test blocking rules in observe mode.
- Use agent activity in an incident review.

## Pros
- **Gradual move:** observing before blocking reduces work interruptions.
- **Runs on your server:** records can stay in your Postgres database.
- **Conversation text is not the default:** full transcripts must be enabled separately.
- **Quick trial:** a local Docker setup is ready.

## Cons
- **Document versions disagree:** the release is v0.36.0 but the README status says v0.11.x; check docs for your installed version.
- **It collects sensitive records:** paths, commands and user details may be private; set access and deletion periods.
- **Places without a sensor stay hidden:** personal devices and unsupported agents leave gaps.
- **A wrong rule can stop work:** inspect logs before enforcement.
- **There is operating work:** server, database, updates and backups are yours.

## Repo health
- **Data as of 2026-12-30:** Stars: **191** · Forks: **15** · Open issues/PRs: **1** · Last commit: [2026-12-28](https://github.com/therandomsecurityguy/aperture/commit/cb3f670189622c7ed7283e2e1d7906d1fdeea957) · Latest release: [v0.36.0](https://github.com/therandomsecurityguy/aperture/releases/tag/v0.36.0) (2026-12-28) · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/therandomsecurityguy/aperture)
- Assessment (2026-12-30): **active** — v0.36.0 is available and only one pull request is open. The documentation was reviewed; no sensor was installed.

## Best practices
- **Scenario:** Pilot → **How to use:** Start Docker with five volunteer developers in observe mode only.
- **Scenario:** Privacy → **How to use:** Keep transcripts off and tell staff which fields are collected.
- **Scenario:** Rule change → **How to use:** Watch one rule for two weeks, remove false alerts, then enforce it.

## Alternatives
- **Langfuse** — If you mainly track model calls, errors and cost.
- **OpenTelemetry** — If you will add agent records to an existing monitoring system.
- **Built-in agent permissions** — If one person or a small team needs no central panel.

## Verdict summary
- ✅ **Use:** If you will monitor agent use by several developers on your server with gradual rules.
- ❌ **Skip:** If no team can maintain it or permission to collect device records is missing.
