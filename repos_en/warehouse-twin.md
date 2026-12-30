# Warehouse Twin — Simulation framework for 3D replay of warehouse records

**Repo:** https://github.com/crateosai/warehouse-twin · **Language:** Python · **License:** Apache-2.0

## What does it do?
warehouse-twin is a web app that replays product and vehicle movement on a 3D warehouse plan. It reads CSV, XLSX or EPCIS records. It helps show what happened in the past; live tracking requires you to connect a continuous data feed.

## Use cases
- See busy paths in a warehouse.
- Review points a product passed.
- Discuss a shelf layout change.
- Present a digital twin with sample data.

## Pros
- **Familiar files:** start with CSV or Excel.
- **Guesses are not hidden:** routes without records are labelled separately.
- **EPCIS support:** it reads event records used in supply chains.
- **Open license:** Apache-2.0 also permits commercial changes.

## Cons
- **Developer preview:** it is not presented as ready for live warehouse work.
- **All demo data is synthetic:** no real warehouse example shows a gain.
- **An estimated route is not proof:** it does not show where a person or vehicle truly went.
- **Live tracking is not connected:** you provide the feed from readers, vehicles or warehouse software.
- **Graphics support is needed:** old devices without WebGL 2 cannot run it.

## Repo health
- **Data as of 2026-12-30:** Stars: **161** · Forks: **37** · Open issues/PRs: **1** · Last commit: [2026-12-18](https://github.com/crateosai/warehouse-twin/commit/a1ead1f3d9bf1d86a2775005a76aabee40bd2d85) · Latest release: [v0.1.3](https://github.com/crateosai/warehouse-twin/releases/tag/v0.1.3) (2026-12-16) · Last push: 2026-12-18 · Archived: no · [GitHub](https://github.com/crateosai/warehouse-twin)
- Assessment (2026-12-30): **active** — v0.1.3 is available, last changed on December 18, 2026. The documentation was reviewed; it was not run with real data.

## Best practices
- **Scenario:** Data trial → **How to use:** Compare times and positions with one day of CSV data after removing personal details.
- **Scenario:** Congestion → **How to use:** Count recorded passages only and keep estimated paths separate.
- **Scenario:** Layout choice → **How to use:** Confirm the 3D view with site measurements and staff opinion.

## Alternatives
- **FlexSim** — If you will simulate future layouts and workload.
- **Grafana** — If live measures and alerts are enough without a 3D plan.
- **Excel heat map** — If a small warehouse needs one density analysis.

## Verdict summary
- ✅ **Use:** If you have movement records and want to explain past flow on a 3D plan.
- ❌ **Skip:** If you need ready live tracking, proven efficiency gains or critical warehouse control.
