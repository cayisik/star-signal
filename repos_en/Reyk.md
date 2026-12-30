# Reyk — a large x-height variable typeface family (nine weights) for small sizes and display use, under the SIL Open Font License

**Repo:** https://github.com/nwah/Reyk · **Language:** HTML · **License:** OFL-1.1

## What does it do?
Reyk is Noah Burney's typeface family (typeface — the lettering design) whose large x-height keeps it legible at small sizes while staying characterful at display sizes; it ships in nine weights from Thin to Black. This repository holds the Google Fonts contribution scaffold: a single editable Glyphs source (`Reyk.glyphs`), built TTF/OTF/variable/WOFF/WOFF2 files, audit scripts and an interactive minisite. The README says it plainly: this is a contribution scaffold, not ready to submit.

**Setup.** See [pyproject.toml](https://github.com/nwah/Reyk/blob/a515c412cb86fc5ba0f924ed69aeec65b7b2f5bd/pyproject.toml) for the declared environment. Version constraint — `Python >=3.10,<3.14`. The dependency list includes `brotli`, `fontmake`, `fonttools`, `fonttools` and `pyclipper`.

**Repository layout.** Of 112 files in the [inspected Git tree](https://github.com/nwah/Reyk/tree/a515c412cb86fc5ba0f924ed69aeec65b7b2f5bd), 10 sit at the root. Leading directories by file count include `fonts/` (81), `minisite/` (13) and `scripts/` (4). The most frequent extensions under `fonts/` account for 21 `.ttf`, 21 `.woff` and 21 `.woff2` files.

## Use cases
- Small-size typography: readable body text thanks to the large x-height
- Variable-font use: weight and slant axes for smooth variation from a single file
- Web typography: embedded use via the WOFF2 files and live previews on the minisite (specimen — type samples)
- Design prototyping: trying a characterful but neutral sans candidate for brand/UI work
- Learning font production: studying the Glyphs-to-build, Fontspector audit and release packaging flow end to end

## Pros
- Free license: the SIL Open Font License 1.1 allows commercial use and embedding, with no Reserved Font Name declared
- Complete set: 18 static TTFs, 18 static OTFs, the Google Fonts variable pair and one slant-axis variable font, plus WOFF/WOFF2 counterparts
- Reproducible build: `./build.sh` with `uv.lock`, Python 3.12 and pinned Fontmake dependencies; the packaging script stops on a version mismatch
- Technical quality gate: a Fontspector Google Fonts profile run reported no FAILs (failures) and 27 WARNs (warnings); the audit script is read-only and exits nonzero on blockers
- Size advantage: a large x-height boosts small-size legibility while display sizes keep character — it works at both ends

## Cons
- Not ready to submit: the README says so directly; source scope, build process, supported styles and technical QA (quality assurance) still need review
- One-day, single-person repo: created December 20, 2026 and released the same day; 1 contributor and 1 fork — design decisions and maintenance rest on one person
- Thin sources: `sources/` keeps only one Glyphs file and kerning (letter-spacing) notes, with the other source files removed from the contribution folder; the intended style set and export configuration are not yet confirmed
- 27 WARNs unresolved: glyph (letterform) coverage, outline and naming/metric warnings are still open, and coverage checks plus Fontspector reports still need to land in `qa/`
- Already quiet: no commits since December 20 (7 days), and zero open issues may mean low attention rather than stability — Google Fonts acceptance is not guaranteed

## Repo health
- **Data as of 2026-12-27:** Stars: **107** · Forks: **1** · Open issues: **0** · Last commit: [2026-12-20](https://github.com/nwah/Reyk/commit/a515c412cb86fc5ba0f924ed69aeec65b7b2f5bd) · Latest release: [v1.000](https://github.com/nwah/Reyk/releases/tag/v1.000) (2026-12-20) · Last push: 2026-12-20 · Archived: no · [GitHub](https://github.com/nwah/Reyk)
- Assessment (2026-12-27): **stale** — created December 20 and released as v1.000 the same day; no commits in a week, 1 contributor and 27 WARNs, still at scaffold stage.

**Development history.** The [7 commits examined on the default branch](https://github.com/nwah/Reyk/commits/a515c412cb86fc5ba0f924ed69aeec65b7b2f5bd/) fall on a single date, 2026-12-20. Of these, 0 have multiple parents. Initial upload fixes are a weak predictor of future response times.

## Best practices
- **Scenario:** Trying the fonts → **How to use:** First look at every weight at small, body and display sizes on the minisite (noahburney.xyz/reyk) and the specimen image; copy the WOFF2 files into your project with the OFL-1.1 license note attached
- **Scenario:** Building from source → **How to use:** Install pinned dependencies with Python 3.12 and `uv sync --locked`, run `./build.sh`, and if `./scripts/build_release.sh` stops on a version mismatch, fix the version in `sources/Reyk.glyphs` first
- **Scenario:** Quality audit → **How to use:** Run the inventory with `python3 scripts/audit_sources.py`, then run `fontspector --profile googlefonts` on the built variable pair, review every FAIL/WARN and keep the report under `qa/`
- **Scenario:** Updating the minisite → **How to use:** After rebuilding the fonts, refresh the `fonts/woff2/Reyk[slnt,wght].woff2` copy under `minisite/` too — the README warns about this specifically

**Worked example.** Compare Turkish lowercase, digits and prices in a table. Watch column widths as weight changes. Headline weights may close counters in small captions.

Related source — [OFL.txt](https://github.com/nwah/Reyk/blob/a515c412cb86fc5ba0f924ed69aeec65b7b2f5bd/OFL.txt).

## Alternatives
- **Inter** — if you want a mature, battle-tested neutral sans everywhere; variable axes and a Google Fonts presence, but less character than Reyk
- **Roboto Flex / the Google Fonts variable family** — if you need multi-axis (weight+width) flexibility and corporate backing; Reyk's slant axis is not standard there
- **Geist Sans** — if you want modern UI typography with a package ecosystem; Reyk's large x-height reads more editorial
- **IBM Plex Sans** — if you need a corporate superfamily with a long support history; Reyk is still a single-designer scaffold

## Verdict summary
- ✅ **Use:** If you like the large x-height's small-size legibility and want variable weight/slant freedom under OFL-1.1 — download v1.000 and try it.
- ❌ **Skip:** If you need a Google-Fonts-accepted family with long-term support right away; cannot wait for the 27 WARNs and the coverage/review pass to finish; or would tie a critical project to a one-week-old, single-designer scaffold.
