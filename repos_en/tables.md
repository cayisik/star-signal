# Tables — a native Mac spreadsheet with formulas and coding agent support

**Repo:** https://github.com/taylorotwell/tables · **Language:** Rust · **License:** Unspecified

## What does it do?
Tables stores small spreadsheets in a folder you choose on your Mac. Edit cells yourself or ask Codex or Claude Code to build a table through the built-in MCP server.

The MCP path includes listen, accept and answer. Storage distinguishes Doc from Selection. A visible range selection need not imply that values have been saved. Compare the reply with the reopened document. Relevant files — [src/mcp.rs](https://github.com/taylorotwell/tables/blob/8199d594ddcd775beab45f95389e880dd60b7701/src/mcp.rs) and [src/store.rs](https://github.com/taylorotwell/tables/blob/8199d594ddcd775beab45f95389e880dd60b7701/src/store.rs).

**Setup.** See [Cargo.toml](https://github.com/taylorotwell/tables/blob/8199d594ddcd775beab45f95389e880dd60b7701/Cargo.toml) for the declared environment. The dependency list includes `rune`, `rune-kit`, `serde` and `serde_json`.

**Repository layout.** Of 60 files in the [inspected Git tree](https://github.com/taylorotwell/tables/tree/8199d594ddcd775beab45f95389e880dd60b7701), 5 sit at the root. Leading directories by file count include `src/` (28), `website/` (16) and `assets/` (6). The most frequent extensions under `src/` account for 28 `.rs` files. 2 source files match test naming patterns, including [src/ui_tests.rs](https://github.com/taylorotwell/tables/blob/8199d594ddcd775beab45f95389e880dd60b7701/src/ui_tests.rs) and [src/engine/tests.rs](https://github.com/taylorotwell/tables/blob/8199d594ddcd775beab45f95389e880dd60b7701/src/engine/tests.rs). This counts files, not test cases or coverage. There are 2 GitHub Actions definitions. See [.github/workflows/tests.yml](https://github.com/taylorotwell/tables/blob/8199d594ddcd775beab45f95389e880dd60b7701/.github/workflows/tests.yml) and [.github/workflows/release.yml](https://github.com/taylorotwell/tables/blob/8199d594ddcd775beab45f95389e880dd60b7701/.github/workflows/release.yml) for triggers and runner environments.

SUM, IF and XLOOKUP solve different problems. A correct total can hide a wrong item lookup. Add separate rows for a duplicate code, an empty cell and an unknown product.

Inspect whether a percentage cell stores 0.1 or 10. That hundredfold distinction matters when an agent prepares a discount sheet.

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

**Development history.** The [30 commits examined on the default branch](https://github.com/taylorotwell/tables/commits/8199d594ddcd775beab45f95389e880dd60b7701/) span 4 distinct dates from 2026-12-22 through 2026-12-28. Of these, 0 have multiple parents. This window stops at the latest 30 entries. It cannot establish release cadence for older versions.

- [2026-12-28 · 8199d59](https://github.com/taylorotwell/tables/commit/8199d594ddcd775beab45f95389e880dd60b7701) — 2 additions and 2 deletions across 2 files. Files touched — `Cargo.lock` and `Cargo.toml`.

- [2026-12-28 · 4f1f9b6](https://github.com/taylorotwell/tables/commit/4f1f9b615571efc43e78262b9d49ede1f3e76124) — 161 additions and 25 deletions across 6 files. The largest line changes were in `src/actions.rs` and `src/ui_tests.rs`.

- [2026-12-24 · 48d81e6](https://github.com/taylorotwell/tables/commit/48d81e6c27143803a7b525fbbc9ddf62899baf59) — 2 additions and 2 deletions across 2 files. Files touched — `Cargo.lock` and `Cargo.toml`.

## Best practices

**Checking round-trip fidelity**

For Tables, prepare a small budget with a total, a currency column and dates. Preserve an untouched original. Edit one element in a duplicate and save under a new name. Close the preview and reopen it. Verify unchanged areas too. A second reader matching the recipient's actual software can reveal differences hidden by the originating application.

Use decimal commas in a CSV of prices. Verify the sum includes every row even if values appear right-aligned. Text values may be skipped. Add an ambiguous day and month and share the expected total with colleagues using another locale.

- **Scenario:** CSV import → **How to use:** Verify product codes with leading zeros after import.
- **Scenario:** Agent setup → **How to use:** Move Tables to Applications and run the MCP command in the README.
- **Scenario:** Quote analysis → **How to use:** Ask the agent to add a total column and calculate the first row by hand.

**Worked example.** Use separate quantity and unit price columns for a two-item order. Ask the agent for a total, then edit just one quantity manually. A correct initial result could be a constant. A new total after the edit indicates a live formula. Repeat after reopening the document. Check formula preservation separately when transferring through CSV.

**Scope.** We inspected [README.md](https://github.com/taylorotwell/tables/blob/8199d594ddcd775beab45f95389e880dd60b7701/README.md) and the corresponding source tree on December 30, 2026. The worked example is a proposed evaluation. We did not run the project or measure performance.

## Alternatives
Test compatibility early if Excel macros consume the result. Tables supports a focused agent experiment. Separate entry time from chart preparation when comparing Numbers.

- **Numbers** — For ready-made chart templates on Mac.
- **Excel** — For workbooks with macros.

## Verdict summary
- ✅ **Use:** If you want local spreadsheets on a Mac with agent-assisted editing.
- ❌ **Skip:** If you use an Intel Mac or need full Excel workbook fidelity.
