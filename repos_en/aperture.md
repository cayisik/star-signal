# aperture — Security monitoring for AI agent activity across endpoints

**Repo:** https://github.com/therandomsecurityguy/aperture · **Language:** Go · **License:** BSD-3-Clause

## What does it do?
Aperture is a security system that tracks which tools company AI agents call and which data they touch. A small sensor goes on computers and records gather on your server. It first observes only; once rules mature, it can block some actions.

A sensor is a small program on Mac, Linux or Windows. It separately asks which agents exist, what tools and credentials they can reach and what they truly did. A central server joins this with a user and machine, then gives security staff evidence.

The first protection stage predicts: a rule records "I would block this" while work continues. After false alerts fall, chosen classes may allow, wait or block. Starting with a small scope fits this design better than stopping every agent at once.

## Use cases
- List agents and MCP servers in use.
- Report risky commands to a security team.
- Test blocking rules in observe mode.
- Use agent activity in an incident review.
- See which teams use a new MCP tool.
- Review agent access left from a former worker.
- Compare what two rules would block in past records.

## Pros
- **Gradual move:** observing before blocking reduces work interruptions.
- **Runs on your server:** records can stay in your Postgres database.
- **Conversation text is not the default:** full transcripts must be enabled separately.
- **Quick trial:** a local Docker setup is ready.
- **Secrets are hidden on the device:** tests aim to stop raw keys reaching the server.
- **Repeated records do not multiply:** a fixed event ID joins resent data, avoiding thousands of copies after a network fault.
- **People remain responsible:** findings are clues rather than automatic judgments, and access decisions have their own records.
- **Coverage is broad:** Claude Code, Codex, Cursor, Copilot, Gemini CLI, Goose and OpenHands are among listed sources.

## Cons
- **Document versions disagree:** the release is v0.36.0 but the README status says v0.11.x; check docs for your installed version.
- **It collects sensitive records:** paths, commands and user details may be private; set access and deletion periods.
- **Places without a sensor stay hidden:** personal devices and unsupported agents leave gaps.
- **A wrong rule can stop work:** inspect logs before enforcement.
- **There is operating work:** server, database, updates and backups are yours.
- **56 sources differ:** one app may give full tool calls while another gives only usage. Read support one source at a time.
- **Privacy and safety may conflict:** little data can hide an attack and too much harms workers. A setting alone cannot decide this.
- **New encryption needs review:** using post-quantum choices does not prove the app passed an independent security audit.

## Repo health
- **Data as of 2026-12-30:** Stars: **191** · Forks: **15** · Open issues/PRs: **1** · Last commit: [2026-12-28](https://github.com/therandomsecurityguy/aperture/commit/cb3f670189622c7ed7283e2e1d7906d1fdeea957) · Latest release: [v0.36.0](https://github.com/therandomsecurityguy/aperture/releases/tag/v0.36.0) (2026-12-28) · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/therandomsecurityguy/aperture)
- Assessment (2026-12-30): **active** — v0.36.0 is available and only one pull request is open. The documentation was reviewed; no sensor was installed.

## Best practices
- **Scenario:** Pilot → **How to use:** Start Docker with five volunteer developers in observe mode only.
- **Scenario:** Privacy → **How to use:** Keep transcripts off and tell staff which fields are collected.
- **Scenario:** Rule change → **How to use:** Watch one rule for two weeks, remove false alerts, then enforce it.
- **Scenario:** First demo → **How to use:** Read the script and start the local Docker copy. Check that sample agent, machine and tool details join correctly.
- **Scenario:** Telling workers → **How to use:** Publish fields, storage time, viewers and a way to object. Do not install sensors secretly and explain later.
- **Scenario:** Coverage table → **How to use:** Run one harmless command in five team agents. List which returns full action and which only an app name.
- **Scenario:** Rule trial → **How to use:** Report on one past month. Review twenty findings and false-alert rate before blocking.
- **Scenario:** Incident response → **How to use:** Test the stop button monthly. Name who presses it and how unfinished work is cleaned.
- **Scenario:** Server care → **How to use:** Restore Postgres on another machine and see deletion work. Give fewer people access to security records than to development tools.

## Alternatives
- **Langfuse** — If you mainly track model calls, errors and cost.
- **OpenTelemetry** — If you will add agent records to an existing monitoring system.
- **Built-in agent permissions** — If one person or a small team needs no central panel.
- **osquery** — If computer and app inventory is enough without agent actions.
- **Falco** — If Linux server and container rules are your main need.

## Verdict summary
- ✅ **Use:** If you will monitor agent use by several developers on your server with gradual rules.
- ❌ **Skip:** If no team can maintain it or permission to collect device records is missing.
