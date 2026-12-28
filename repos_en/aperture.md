# aperture — Security monitoring for AI agent activity across endpoints

**Repo:** https://github.com/therandomsecurityguy/aperture · **Language:** Go · **License:** BSD-3-Clause

## What does it do?
Endpoint sensors report agents, accounts and tool access to a central server. Teams can compare potential access with recorded actions.

## Use cases
- Inventory enterprise agents.
- Review MCP connections.
- Reconstruct an incident timeline.

## Pros
- Supports macOS, Linux and Windows.
- Transcript collection is optional.
- Teams can phase in blocking after observation.

## Cons
- Central deployment requires PostgreSQL maintenance.
- Findings need human review.
- False positives can interrupt legitimate work.

## Repo health
- **Data as of 2026-12-28:** Stars: **191** · Forks: **15** · Open issues/PRs: **0** · Last commit: [2026-12-28](https://github.com/therandomsecurityguy/aperture/commit/6a058590a97a735595682892e0ebd24b9b3d9bc1) · Latest release: [v0.36.0](https://github.com/therandomsecurityguy/aperture/releases/tag/v0.36.0) (2026-12-28) · Last push: 2026-12-28 · Archived: no · [GitHub](https://github.com/therandomsecurityguy/aperture)
- Assessment (2026-12-28): Recently released an update. Validate policy changes on pilot devices.

## Best practices
- **Scenario:** Pilot → **How to use:** Begin in observation mode.
- **Scenario:** Privacy → **How to use:** Set retention periods and leave transcripts disabled.
- **Scenario:** Review → **How to use:** Compare alerts against approved tasks and accounts.

## Alternatives
- **osquery** — endpoint inventory.
- **Wazuh** — general endpoint monitoring.

## Verdict summary
- ✅ **Use:** If you audit agent activity across devices.
- ❌ **Skip:** If you cannot operate centralized logging.
