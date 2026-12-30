# Warehouse Twin — Simulation framework for 3D replay of warehouse records

**Repo:** https://github.com/crateosai/warehouse-twin · **Language:** Python · **License:** Apache-2.0

## What does it do?
warehouse-twin is a web app that replays product and vehicle movement on a 3D warehouse plan. It reads CSV, XLSX or EPCIS records. It helps show what happened in the past; live tracking requires you to connect a continuous data feed.

A warehouse record often says only that two items left bin B-07 at 12:04. It does not say how a worker arrived. Warehouse Twin separates measured pickup points from estimated walking lines. A smooth animation does not mean every movement between them was recorded.

Four samples show different work: trailers and shipping, robot-assisted picking, a storage shuttle and an import. For your site prepare a floor plan, one shift of events and, if possible, bins and products. An agent may ask questions and create three ready files.

A new warehouse may begin with a PDF, PNG or JPG floor plan, or with an activity export. "Show me" points to a guide step on screen, while "Copy for my agent" turns it into text for an agent. A site manager and the person preparing files can therefore discuss the same step.

## Use cases
- See busy paths in a warehouse.
- Review points a product passed.
- Discuss a shelf layout change.
- Present a digital twin with sample data.
- Teach a new worker an order route safely on screen.
- Compare robot and cart picking for the same synthetic order.
- Find missing time or impossible stock movement in records.

## Pros
- **Familiar files:** start with CSV or Excel.
- **Guesses are not hidden:** routes without records are labelled separately.
- **EPCIS support:** it reads event records used in supply chains.
- **Open license:** Apache-2.0 also permits commercial changes.
- **Sample stock can be checked:** four picks have stated results; taking two units from B-07 should leave 16.
- **Help asks for missing data:** an agent skill requests files one by one and marks blanks instead of guessing.
- **Replays can stay in the browser:** saved work remains on one computer and can leave as ZIP.
- **Downloads have hashes:** SHA-256 files help catch a wrong or partial package.

## Cons
- **Developer preview:** it is not presented as ready for live warehouse work.
- **All demo data is synthetic:** no real warehouse example shows a gain.
- **An estimated route is not proof:** it does not show where a person or vehicle truly went.
- **Live tracking is not connected:** you provide the feed from readers, vehicles or warehouse software.
- **Graphics support is needed:** old devices without WebGL 2 cannot run it.
- **A realistic demo may be fully synthetic:** smooth robots and fast moves do not show a real site's capacity.
- **Private files join easily:** SKU, worker, hour and floor plan can reveal customer operations. A shared ZIP carries every chosen file.
- **A plan may lack scale:** one meter between drawing and shelf can create a wrong route without changing the attractive view.

## Repo health
- **Data as of 2026-12-30:** Stars: **161** · Forks: **37** · Open issues/PRs: **1** · Last commit: [2026-12-18](https://github.com/crateosai/warehouse-twin/commit/a1ead1f3d9bf1d86a2775005a76aabee40bd2d85) · Latest release: [v0.1.3](https://github.com/crateosai/warehouse-twin/releases/tag/v0.1.3) (2026-12-16) · Last push: 2026-12-18 · Archived: no · [GitHub](https://github.com/crateosai/warehouse-twin)
- Assessment (2026-12-30): **active** — v0.1.3 is available, last changed on December 18, 2026. The documentation was reviewed; it was not run with real data.

## Best practices
- **Scenario:** Data trial → **How to use:** Compare times and positions with one day of CSV data after removing personal details.
- **Scenario:** Congestion → **How to use:** Count recorded passages only and keep estimated paths separate.
- **Scenario:** Layout choice → **How to use:** Confirm the 3D view with site measurements and staff opinion.
- **Scenario:** Example check → **How to use:** Import the four README records first. Do not continue until B-07 leaves 16.
- **Scenario:** One shift → **How to use:** Choose 50 movements, state time zone and replace names. Separate a record showing two impossible places at one time.
- **Scenario:** Route check → **How to use:** Walk two routes with a person on site. Compare estimated distance before moving shelves based only on colors.
- **Scenario:** Source labels → **How to use:** Use separate columns for measured, recorded and guessed. Do not present an animation as proof to a customer.
- **Scenario:** Live connection → **How to use:** Make old records work before adding a new feed. Show last update time when a link stops instead of treating old position as live.
- **Scenario:** Sharing ZIP → **How to use:** Read its file list before giving it to an agent. Remove names, customer orders and private photos.
- **Scenario:** Local opening → **How to use:** Run `python3 -m http.server 8080 --bind 127.0.0.1`. Keep `127.0.0.1` if others on your network should not reach the warehouse screen.
- **Scenario:** Development → **How to use:** Prepare Node.js 22.18 or later and Python 3.11 when changing code. Do not install everything first just to watch a sample.
- **Scenario:** Backup → **How to use:** Do not leave a replay only in the browser. Export ZIP before clearing data and check that it opens in another profile.

## Alternatives
- **FlexSim** — If you will simulate future layouts and workload.
- **Grafana** — If live measures and alerts are enough without a 3D plan.
- **Excel heat map** — If a small warehouse needs one density analysis.
- **AnyLogic** — If you want future scenarios for traffic, robots and order volume.
- **ThingsBoard** — If live devices on a panel are enough without 3D replay.

## Verdict summary
- ✅ **Use:** If you have movement records and want to explain past flow on a 3D plan.
- ❌ **Skip:** If you need ready live tracking, proven efficiency gains or critical warehouse control.
