# Univer — Apache-2.0-licensed open-source Office SDK for browser and Node.js (Sheets, Docs, formula and render engines)

**Repo:** https://github.com/dream-num/univer · **Language:** TypeScript · **License:** Apache-2.0 (core; some modules commercial)

## What does it do?
Univer is an Office SDK written in TypeScript for embedding a spreadsheet (Sheets) and document (Docs) editor inside your own product. It includes a content model, command/undo system, formula engine, Canvas-based render engine, plugin architecture, and Facade APIs (application-facing APIs); it can run as an editor in the browser or as headless calculation in Node.js. The project is increasingly positioning itself as an "AI office": the open-source core is free, while charts, pivot tables, XLSX/DOCX conversion, real-time collaboration, Slides/PDF and the AI SDK are separately sold commercial modules.

## Use cases
- Adding an embeddable Excel-like spreadsheet editor to a web app (cell styles, merged cells, formulas, filter, sort, conditional formatting, data validation)
- Rich-text/document editing in the browser (Docs: paragraphs, lists, links, comments, drawings)
- Headless calculation engine in Node.js: formula recalculation, snapshot editing, automated spreadsheet jobs
- Building a custom Office editor with your own plugins/features (command, mutation and undo/redo infrastructure ready)
- Letting application code or an agent write cells into the same workbook and read formula results via Facade APIs (example: quotation/price table)
- Adding real-time collaboration, XLSX/DOCX/PPTX import/export, and AI agent tooling to the same SDK with a commercial license

## Pros
- License-friendly core: Sheets and Docs editing plus the formula and render engines are Apache-2.0, free to use in commercial applications
- Mature architecture: plugin boundaries, dependency injection, command/mutation separation, composite undo/redo across multi-feature edits, and typed Facade APIs
- One core for browser and Node.js: the same content model and calculation are reused in the editor, on the server, and in agents
- Built-in formula engine and Canvas rendering: core features such as in-cell rich text, filter, and data validation ship out of the box (enabled via presets/plugins)
- Strong maturity signals: 32.7K stars, 845 watchers, active development, a GitHub/Discord community, and regular releases; the official successor to the archived Luckysheet
- Clear commercial upgrade path: if needs grow (charts, pivots, collaboration, file conversion), you can upgrade via license on the same architecture

## Cons
- The "open source" line is strict: XLSX/DOCX/PPTX import/export, charts, pivot tables, printing, real-time collaboration, the Server SDK, the AI SDK, Slides/PDF and relational tables are commercial; the free tier (Freemium) has watermarks and usage limits and is for development/testing only
- Price: the Business plan starts at $99/month or $1,000/year (25 collaboration connections, ~5,000 exports/month); collaboration and conversion require a backend (Server SDK)
- Steep learning curve: dozens of `@univerjs/*` packages, preset/plugin modes, dependency injection, and the command system; versions must be kept in lockstep, and independently released packages have a compatibility table
- Fast, potentially breaking release cadence: stable 1.6.3 alongside 1.7.0 alphas; frequent releases make depending on internal extension points risky without reading the API stability policy
- Excel compatibility and performance claims warrant caution: in competitor GRID's own benchmark, Univer 1.4.0 fully matches 96 of 497 Excel functions (91.2%); independent verification is limited
- Large monorepo and dependency burden: requires Node >=22.18 (>=18.17 for headless), a React 18-based view layer, an `Intl.Segmenter` polyfill, and bundle size/performance tuning

## Repo health
- **Data as of 2026-12-23:** Stars: **32,738** · Forks: **2,833** · Open issues/PRs: **200** (95 issues + 105 PRs) · Last commit: **2026-12-23** · Latest release: **v1.6.3** (2026-12-05; latest tag v1.7.0-alpha.2, 2026-12-17) · Last push: 2026-12-23 · Archived: no
- Assessment (2026-12-23): **active** — last commit 2026-12-23 (23 December 2026), last push the same day, stable release on 5 December; over 2,100 closed issues and a weekly release cadence.

## Best practices
- **Embedding a sheet in a web app →** `pnpm add @univerjs/presets @univerjs/preset-sheets-core`; give the container `height: 100vh`, start the preset with `createUniver`, call `univerAPI.createWorkbook({})`; call `univer.dispose()` when the component unmounts.
- **Wiring application data to the sheet →** After `createWorkbook`, wait for `LifecycleStages.Steady`; write with `sheet.getRange('A1:D4').setValues(...)`, listen to `univerAPI.getFormula().onCalculationResultApplied()` for formula results; persist the `workbook.save()` JSON snapshot to your own database and restore that snapshot on load instead of creating a blank workbook.
- **Headless automation (Node.js) →** With Node >=18.17, use content plugins, models, commands, and calculation without an editor; run formula recalculation and automated spreadsheet jobs without loading the browser UI.
- **Budget and scope decision →** Compare your requirements against the `univer.ai/compare` "Open source only" filter; if file conversion or collaboration is needed, factor in licensing cost ($99+/month) and Server SDK setup from the start.
- **Version management →** Pin all `@univerjs/*` packages to the same version (lockfile/overrides), read `docs/API_STABILITY.md` and the changelog before upgrading; avoid depending on internal (non-public Facade) APIs.

## Alternatives
- **ONLYOFFICE Docs** — when you need XLSX/DOCX/PPTX import/export and a complete office suite; embedded as a separate document server under AGPL-3.0 (Community) or a commercial license
- **Handsontable** — when you need an Excel-feeling data grid rather than a full office engine; formulas come via separate HyperFormula, and commercial use is paid
- **AG Grid** — when you mainly need large-data listing and light editing; the Community edition is MIT with no formula engine
- **SheetJS / ExcelJS / openpyxl** — much simpler when you only need to read/write `.xlsx` and don't need a live editor
- **SpreadJS (MESCIUS) / Syncfusion Spreadsheet** — when an Excel-like feature set and enterprise support come first; commercial license (SpreadJS is per developer + per deployment)
- **Luckysheet / FortuneSheet** — Luckysheet is archived (migration to Univer is recommended); if you need to move off Luckysheet quickly, FortuneSheet (MIT) can be a short-term stopgap

## Verdict summary
- ✅ **Use:** You want to embed an Apache-2.0-licensed spreadsheet/document editor in a product with your own data storage; you need formula + render + plugin infrastructure; you have budget/need for commercial modules or plan to upgrade later, and you're ready for the monorepo/plugin learning curve.
- ❌ **Skip:** XLSX/DOCX/PPTX import/export, charts, pivot tables, or real-time collaboration must be free and out of the box; you have no commercial license budget ($99+/month); it's overkill for a simple grid/table display; or your team lacks capacity to track fast release changes.
