# Warehouse Twin — Simulation framework for 3D replay of warehouse records

**Repo:** https://github.com/crateosai/warehouse-twin · **Language:** Python · **License:** Apache-2.0

## What does it do?
The framework maps timestamped picks onto a warehouse layout. It labels inferred routes between bins and lets you compare changes in simulation.

## Use cases
- Shift reviews
- Robot flow experiments
- Layout comparisons
- Inventory reconciliation

## Pros
- Distinguishes estimates from observations.
- Accepts CSV, XLSX and EPCIS JSON.
- Synthetic examples support trials.
- Replays can be exported as ZIP files.

## Cons
- Developer preview.
- Pick records cannot establish actual walking paths.
- Live tracking needs a data connection.
- Browser-local replays require explicit sharing.

## Repo health
- **Data as of 2026-12-28:** Stars: **159** · Forks: **37** · Open issues/PRs: **1** · Last commit: [2026-12-18](https://github.com/crateosai/warehouse-twin/commit/a1ead1f3d9bf1d86a2775005a76aabee40bd2d85) · Latest release: [v0.1.3](https://github.com/crateosai/warehouse-twin/releases/tag/v0.1.3) (2026-12-16) · Last push: 2026-12-18 · Archived: no · [GitHub](https://github.com/crateosai/warehouse-twin)
- Assessment (2026-12-28): Active. Users must validate the model on site.

## Best practices
- **Scenario:** Pilot → **How to use:** Match one shift’s bin IDs to the layout.
- **Scenario:** Inventory → **How to use:** Load opening balances and compare results with closing counts.
- **Scenario:** Layout → **How to use:** Test two arrangements against the same orders.

## Alternatives
- **SimPy** — for custom discrete-event models in Python.
- **AnyLogic** — for combining simulation methods.

## Verdict summary
- ✅ **Use:** When visualizing shifts and testing layout assumptions.
- ❌ **Skip:** If you expect precise location tracking from pick logs alone.
