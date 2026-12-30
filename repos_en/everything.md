# everything — Ambitious monorepo where Puter collects 50+ open-source browser apps meant to replace proprietary software

**Repo:** https://github.com/HeyPuter/everything · **Language:** JavaScript · **License:** MIT

## What does it do?
A monorepo launched by the Puter team aiming to "rewrite the world's software from scratch and open-source it." It hosts dozens of web-based alternatives—including Excel, Word, PowerPoint, Photoshop, Slack, AutoCAD, CRM, accounting, and even chess—separately under `src/<app>`. Each app runs with Node.js 22.12+ via `npm install && npm run dev`, and most have live demos under `*.puter.com`. The promise is huge; for now, scope favors breadth over depth.

**Repository layout.** Of 38227 files in the [inspected Git tree](https://github.com/HeyPuter/everything/tree/29453aee8ca22aa6128d7eb7a5e91353de000631), 8 sit at the root. Leading directories by file count include `src/` (38171), `assets/` (44) and `.github/` (3). The most frequent extensions under `src/` account for 16165 `.js`, 3714 `.ts` and 2870 `.json` files. 10950 source files match test naming patterns, including [src/crm/test/ai.test.js](https://github.com/HeyPuter/everything/blob/29453aee8ca22aa6128d7eb7a5e91353de000631/src/crm/test/ai.test.js) and [src/wiki/tests/setup.js](https://github.com/HeyPuter/everything/blob/29453aee8ca22aa6128d7eb7a5e91353de000631/src/wiki/tests/setup.js). This counts files, not test cases or coverage. There are 3 GitHub Actions definitions. See [.github/workflows/ci.yml](https://github.com/HeyPuter/everything/blob/29453aee8ca22aa6128d7eb7a5e91353de000631/.github/workflows/ci.yml) and [.github/workflows/e2e.yml](https://github.com/HeyPuter/everything/blob/29453aee8ca22aa6128d7eb7a5e91353de000631/.github/workflows/e2e.yml) for triggers and runner environments.

## Use cases
- MIT-licensed, browser-based alternatives for office tasks like Excel/Sheets, Word/Docs, PowerPoint/Slides, PDF, Notes, and Whiteboard
- Media editing with Photo Studio, Video Studio, Vector Studio, Audio/Music Studio, and 3D Studio
- Engineering tools such as CAD, building-design, circuits, and parametric
- Business apps including CRM, Help Desk, POS, Inventory, Hiring, Shifts, Childcare, Legal, Fleet, and Property Management
- Reference web app sources integrating with the Puter ecosystem (hosting, filesystem, user accounts)
- A starting point for developers looking to prototype and fork their own SaaS from a single repository

## Pros
- MIT license: commercial use, modification, and redistribution are permitted with no license restrictions
- Single monorepo with 51 one-command runnable app directories and 52 app demos in the README, all sharing the same stack (JavaScript/Vite)
- Very active: created in October 2026 with near-daily commits through December 2026 (last commit December 18, 2026)
- Strong star growth: jumped from 1,398 to 1,790 in its early days (AC0.AI note) and now stands at 11.2K+ stars
- Broad coverage: recurring "paid subscription" categories from office to finance, games to CAD in a single repo
- Integrates with Puter's main platform and community while apps can also run standalone

## Cons
- Very young: ~2-month-old project; most of the 50+ apps are likely thin shells or initial drafts. "Photoshop alternative" does not mean a full working Photoshop
- Depth risk: broad scope can dilute quality; per-app testing and maturity checks are essential before any critical workload
- No releases: zero GitHub releases published (API 404); version tracking relies solely on commit history
- Missing demos: at least 4 apps in the README (Assets, Expenses, Field Service, Property Management) show "Demo URL not yet provided"
- Coupling: some apps rely on the Puter platform/account; self-hosting them completely independently takes extra work
- 76 open issues/PRs; rapid growth could increase issue load. Almost no independent community reviews (HN post had 8 points, 0 comments)
- Large monorepo (~490 MB); cloning the entire repo is slow

## Repo health
- **Data as of 2026-12-22:** Stars: **11,291** · Forks: **1,270** · Open issues/PRs: **76** · Last commit: **2026-12-18** · Latest release: **none** · Last push: 2026-12-18 · Archived: no
- Assessment (2026-12-22): **active** — last commit and last push 2026-12-18; development continues regularly even though no release is published.

## Best practices
- **Try the demo first, clone second:** Open the `*.puter.com` demo for the app you care about to see if it meets expectations, then clone/copy just `src/<app>`. Avoid downloading the whole repo.
- **Single-app pilot:** Run one of the more mature-looking apps (spreadsheet/documents) locally with `cd src/spreadsheet && npm install && npm run dev` using Node 22.12+.
- **License and dependency check:** If building a commercial product, confirm MIT while also scanning third-party libraries for their own licenses (`LICENSE` and in-app notices).
- **Pin versions:** Since there are no releases, pin a specific commit hash for any production use and test updates yourself.
- **Community expectations:** Open issues and submit PRs if you hit bugs; since the project is young, contribution acceptance may be fast.

**Worked example.** Check one app's offline launch, save and reopen cycle. Transfer the file to a second app and verify format and session compatibility independently.

Related source — [dev/puter-localhost.mjs](https://github.com/HeyPuter/everything/blob/29453aee8ca22aa6128d7eb7a5e91353de000631/dev/puter-localhost.mjs).

## Alternatives
- **HeyPuter/puter** — the cloud OS/platform the apps run on; if you want to self-host Everything apps on your own infrastructure
- **Nextcloud / OnlyOffice / Collabora** — mature, battle-tested self-hosted alternatives for office and collaboration
- **AppFlowy / AFFiNE** — if a single open-source Notion/Miro-style workspace app is sufficient
- **GIMP / Krita / Inkscape / Penpot / Kdenlive** — decades-mature tools for photo, vector, design, and video; safer than Everything as a "Photoshop alternative"
- **LibreCAD / FreeCAD / OpenSCAD** — for CAD users needing community support and maturity
- **Building just your own app** — if you have a single business need, a targeted library makes more sense than a 50-app monorepo

## Verdict summary
- ✅ **Use:** You want to inspect, fork, or use as a prototyping starting point the source code of MIT-licensed browser-based office/productivity apps; you are investing in the Puter ecosystem; or you want to contribute to a young, fast-moving project.
- ❌ **Skip:** You plan to entrust critical production workloads to it (no releases or maturity); you take "alternatives" to Photoshop/CAD/Slack literally for an immediate migration; you need independent community validation and stable APIs; or you want to avoid Puter dependencies.
