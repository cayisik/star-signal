# Tables — a native Mac spreadsheet with formulas and coding agent support

**Repo:** https://github.com/taylorotwell/tables · **Language:** Rust · **License:** Unspecified

## What does it do?
Tables stores small spreadsheets in a folder you choose on your Mac. Edit cells yourself or ask Codex or Claude Code to build a table through the built-in MCP server.

## Use cases
- Compare three supplier quotes in a common currency.
- Sort expenses imported from a CSV file.
- Look up prices by product code.

## Pros
- Includes over 100 functions, including SUM, IF and XLOOKUP.
- Store tables locally, in iCloud Drive or in Dropbox.
- Watch agent edits and undo them one step at a time with Command-Z.

## Cons
- The packaged app requires an Apple silicon Mac.
- The README does not document XLSX exchange.
- CSV exports lose cell formatting.
- The repository specifies no explicit license.

## Repo health
- **Data as of 2026-12-28:** Stars: **420** · Forks: **41** · Open issues/PRs: **0** · Last commit: [2026-12-24](https://github.com/taylorotwell/tables/commit/48d81e6c27143803a7b525fbbc9ddf62899baf59) · Latest release: [v0.2.0](https://github.com/taylorotwell/tables/releases/tag/v0.2.0) (2026-12-24) · Last push: 2026-12-24 · Archived: no · [GitHub](https://github.com/taylorotwell/tables)
- Assessment (2026-12-27): active, with v0.2.0 still at an early stage.

## Best practices
- **Scenario:** CSV import → **How to use:** Verify product codes with leading zeros after import.
- **Scenario:** Agent setup → **How to use:** Move Tables to Applications and run the MCP command in the README.
- **Scenario:** Quote analysis → **How to use:** Ask the agent to add a total column and calculate the first row by hand.

## Alternatives
- **Numbers** — For ready-made chart templates on Mac.
- **Excel** — For workbooks with macros.

## Verdict summary
- ✅ **Use:** If you want local spreadsheets on a Mac with agent-assisted editing.
- ❌ **Skip:** If you use an Intel Mac or need full Excel workbook fidelity.
