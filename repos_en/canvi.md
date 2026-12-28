# canvi — Shared documents for agents and people on Tailscale

**Repo:** https://github.com/sybil-solutions/canvi · **Language:** JavaScript · **License:** Unspecified

## What does it do?
An agent publishes an HTML report and teammates comment in a browser. Feedback returns to the publishing session.

## Use cases
- Discuss a chart in a weekly report.
- Edit slide copy together.

## Pros
- Earlier versions can be restored.
- Tailscale identities support individual commenting permissions.

## Cons
- Requires MagicDNS and HTTPS certificates.
- Page isolation limits reports that fetch external data.

## Repo health
- **Data as of 2026-12-28:** Stars: **267** · Forks: **25** · Open issues/PRs: **17** · Last commit: [2026-12-11](https://github.com/sybil-solutions/canvi/commit/d60390e5ec738a1cc60ec40be32b0fd74fb921e4) · Latest release: [latest](https://github.com/sybil-solutions/canvi/releases/tag/latest) (2026-12-11) · Last push: 2026-12-11 · Archived: no · [GitHub](https://github.com/sybil-solutions/canvi)
- Assessment (2026-12-28): The release uses the latest tag. Record the build you install.

## Best practices
- **Scenario:** Review → **How to use:** Invite one commenter and verify the session receives feedback.
- **Scenario:** Charts → **How to use:** Embed sample data in HTML and test without external requests.

## Alternatives
- **HedgeDoc** — collaborative Markdown.
- **Excalidraw** — quick sketches.

## Verdict summary
- ✅ **Use:** Your team uses Tailscale and edits reports with an agent.
- ❌ **Skip:** Clients outside the network need public links.
