# proxy-server — a Python monitor for reachability across public proxy lists

**Repo:** https://github.com/samiahraf/proxy-server · **Language:** Python · **License:** MIT

## What does it do?
The project removes duplicate entries across lists and stores connectivity results in SQLite. Its dashboard shows reachability. A successful response says nothing about operator trustworthiness.

Scheduling and filtering live in different files. Absence from a report cannot by itself establish unavailability. Distinguish excluded, unobserved and negatively observed records. Relevant files — [filters.py](https://github.com/samiahraf/proxy-server/blob/b268b7419313b83d1b26f473ab478b2e54b5b63d/filters.py) and [scheduler.py](https://github.com/samiahraf/proxy-server/blob/b268b7419313b83d1b26f473ab478b2e54b5b63d/scheduler.py).

**Repository layout.** Of 26 files in the [inspected Git tree](https://github.com/samiahraf/proxy-server/tree/b268b7419313b83d1b26f473ab478b2e54b5b63d), 16 sit at the root. Leading directories by file count include `console/` (9) and `data/` (1). The most frequent extensions under `console/` account for 2 `.md`, 2 `.json` and 2 `.tsx` files.

For a classroom exercise create three fictional rows. Give the first an observation from last week. Date the second today but leave its result missing. Give the third a positive observation without institutional approval. Freshness, measured status and permission clearly require separate columns. A green badge on the last row could be misread as approval. Check that readers can distinguish all three situations when the document is printed without color. Keep endpoint addresses and real user traffic out of the sample. Discuss which rows deserve a stale-data label before summarizing anything.

Retain the scope of each historical report. Dropping a source retrospectively can silently alter earlier weekly percentages.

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

**Development history.** The [6 commits examined on the default branch](https://github.com/samiahraf/proxy-server/commits/b268b7419313b83d1b26f473ab478b2e54b5b63d/) fall on a single date, 2026-12-21. Of these, 0 have multiple parents. Initial upload fixes are a weak predictor of future response times.

- [2026-12-21 · b268b74](https://github.com/samiahraf/proxy-server/commit/b268b7419313b83d1b26f473ab478b2e54b5b63d) — 415 additions and 0 deletions across 4 files. The largest line changes were in `README.md` and `DEPLOY.md`.

- [2026-12-21 · dd1f9ab](https://github.com/samiahraf/proxy-server/commit/dd1f9ab0a6ce93fb202675fe731d4f75616e5739) — 2222 additions and 0 deletions across 9 files. The largest line changes were in `console/src/App.tsx` and `console/src/index.css`.

- [2026-12-21 · 5b5013f](https://github.com/samiahraf/proxy-server/commit/5b5013f85181d705d0247003ef5107ee35c642eb) — 1644 additions and 0 deletions across 5 files. The largest line changes were in `data/sample_1000.txt` and `sources_extra.txt`.

## Best practices

**Accounting for shared resources**

In a proxy inventory, source provenance helps explain when a record was visible and why coverage changed between reporting periods. Keep original identifiers when combining records. Equal names may refer to different tasks and distinct names to the same resource. Double counting inflates daily totals and obscures origin. Keep per-source summaries alongside combined totals.

Check clock source and timezone when timestamps differ. Adding overlapping durations overstates elapsed time. Two tasks starting together and lasting five and eight minutes consume thirteen task-minutes but only eight elapsed minutes. This distinction helps identify blocking work and resource reuse.

- **Scenario:** Training → **How to use:** Use separate columns for reachability and approval in a fictional dataset.
- **Scenario:** Privacy → **How to use:** Limit review to synthetic records and exclude real user traffic.
- **Scenario:** Reporting → **How to use:** Date status summaries and flag outdated results.

**Worked example.** Work from saved sample reports only. Counting an expired observation and an empty result as the same failure distorts source quality. An address repeated across lists is not independent verification. A total without dates and provenance has an ambiguous reporting period. Reachability results provide no guarantee of privacy or trustworthiness.

**Scope.** We inspected [README.md](https://github.com/samiahraf/proxy-server/blob/b268b7419313b83d1b26f473ab478b2e54b5b63d/README.md) and the corresponding source tree on December 30, 2026. The worked example is a proposed evaluation. We did not run the project or measure performance.

## Alternatives
For your own services, Uptime Kuma supports direct alert ownership and Blackbox Exporter fits existing metrics. Changing third-party lists complicate service-level comparisons.

- **Uptime Kuma** — for outage alerts on your own services.
- **Prometheus Blackbox Exporter** — for monitoring approved endpoints in an existing metrics system.

## Verdict summary
- ✅ **Use:** If you study list quality and reachability measurements in an authorized lab.
- ❌ **Skip:** If you need a trusted gateway for sensitive traffic or guaranteed anonymity.
