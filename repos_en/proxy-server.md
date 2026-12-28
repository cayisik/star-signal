# proxy-server — a Python monitor for reachability across public proxy lists

**Repo:** https://github.com/samiahraf/proxy-server · **Language:** Python · **License:** MIT

## What does it do?
The project removes duplicate entries across lists and stores connectivity results in SQLite. Its dashboard shows reachability. A successful response says nothing about operator trustworthiness.

## Use cases
- Teach the difference between reachability and trust in a network security class.
- Study duplicate entries across sources.
- Review status changes in authorized lab data.

## Pros
- The Python core runs on the standard library.
- Connection and HTTP response checks are separate stages.
- The dashboard shows source schedules and activity history.

## Cons
- External list entries age quickly.
- Checks cannot establish data confidentiality.
- External network requests may conflict with organizational policy.
- The separate React interface requires additional build tooling.

## Repo health
- **Data as of 2026-12-28:** Stars: **170** · Forks: **69** · Open issues/PRs: **4** · Last commit: [2026-12-21](https://github.com/samiahraf/proxy-server/commit/b268b7419313b83d1b26f473ab478b2e54b5b63d) · Latest release: none · Last push: 2026-12-21 · Archived: no · [GitHub](https://github.com/samiahraf/proxy-server)
- Assessment (2026-12-27): recently updated. No release has been published yet.

## Best practices
- **Scenario:** Training → **How to use:** Use separate columns for reachability and approval in a fictional dataset.
- **Scenario:** Privacy → **How to use:** Limit review to synthetic records and exclude real user traffic.
- **Scenario:** Reporting → **How to use:** Date status summaries and flag outdated results.

## Alternatives
- **Uptime Kuma** — for outage alerts on your own services.
- **Prometheus Blackbox Exporter** — for monitoring approved endpoints in an existing metrics system.

## Verdict summary
- ✅ **Use:** If you study list quality and reachability measurements in an authorized lab.
- ❌ **Skip:** If you need a trusted gateway for sensitive traffic or guaranteed anonymity.
