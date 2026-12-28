# freedns — Moderated subdomain registration under your own domain

**Repo:** https://github.com/freedns-my/freedns · **Language:** PHP · **License:** MIT

## What does it do?
This registry portal runs on PHP 8.2 and MySQL. Operators approve name requests and review subsequent DNS changes in a queue.

## Use cases
- Assign club addresses
- Name servers hosting student projects
- Manage multiple DNS zones
- Review www records

## Pros
- No JavaScript required.
- Includes six language catalogs.
- Users submit their own changes.
- Zone file export is documented.

## Cons
- Administration is English-only.
- No Turkish catalog.
- Manual review adds delays at volume.
- DNS publication requires separate configuration.

## Repo health
- **Data as of 2026-12-28:** Stars: **2,432** · Forks: **60** · Open issues/PRs: **113** · Last commit: [2026-12-28](https://github.com/freedns-my/freedns/commit/1d5e8ea5cef45f1269dc7eca7b60739f9c5316b1) · Latest release: none · Last push: 2026-12-28 · Archived: no · [GitHub](https://github.com/freedns-my/freedns)
- Assessment (2026-12-28): Recent development with no published GitHub release.

## Best practices
- **Scenario:** Pilot → **How to use:** Use a separate test zone.
- **Scenario:** Publication → **How to use:** Verify approved records on the authoritative server.
- **Scenario:** Handoff → **How to use:** Assign a daily reviewer for pending requests.

## Alternatives
- PowerDNS-Admin — for operator-managed DNS
- DNSControl — for Git-based record management

## Verdict summary
- ✅ **Use:** If you review community requests before assigning names.
- ❌ **Skip:** If record changes must publish immediately.
