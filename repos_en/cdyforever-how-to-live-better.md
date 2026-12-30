# cdyforever-how-to-live-better — Automated mirror converting China's viral 2026 book "高性价比人生指南" into a single-file, offline-ready mobile reading page

**Repo:** https://github.com/cdyforever/how-to-live-better · **Language:** HTML · **License:** none (README: Unlicense / public domain)

## What does it do?
This repo doesn't author new content; it compiles and publishes the `eternity4719/HowToLiveBetter` book (in archive: `repos/HowToLiveBetter.md`) into a single `index.html` file. The page opens with zero external dependencies (no CDN, no fonts, no fetch); it renders each item as a card with a title, evidence grade (A/B/C), cost-effectiveness tag, and "plain-language" summary, supporting full-text search, "A-only" and "plain-language only" filters, dark/light themes, mobile layout, and printing. GitHub Actions pulls upstream daily (06:00 TRT), rebuilds via `build.py`, and auto-commits if content changed. Live preview: https://cdyforever.github.io/how-to-live-better/

**Repository layout.** Of 5 files in the [inspected Git tree](https://github.com/cdyforever/how-to-live-better/tree/f847171b100376e7157adcf940df9208353a86e9), 4 sit at the root. Leading directories by file count include `.github/` (1). The most frequent extensions under `.github/` account for 1 `.yml` files. There is one GitHub Actions definition. See [.github/workflows/rebuild.yml](https://github.com/cdyforever/how-to-live-better/blob/f847171b100376e7157adcf940df9208353a86e9/.github/workflows/rebuild.yml) for triggers and runner environments.

## Use cases
- Reading the Chinese life/prevention guide in a phone browser without internet (flights, subways)
- Scanning the book in a single searchable/filterable dashboard instead of a fatiguing long document
- Sharing a single `.html` file over USB/drive for someone else to open on their computer
- Printing directly to A4 paper for offline study
- Providing an always-fresh mirror for readers who don't track upstream updates themselves
- Serving as a small `build.py` example for anyone looking to adapt the format to their own language or generation workflow

## Pros
- Works as a single file: no setup, build step, API key, or network needed—just double-click to open
- Stays current: daily CI rebuild (`pushed_at` 2026-12-21) with manual trigger support
- Strong mobile and reading ergonomics: mobile-friendly search bar, collapsible top bar, and prominent "说人话" (plain-language) blocks
- Content comes from upstream; this repo only adds a presentation layer without altering the source
- Search + A/B/C filtering makes scanning 700+ items far more practical than a plain collapsible list
- Huge community interest: ~15.6K stars and 1,159 forks in 3 months (+14,634 stars in 60 days, Trendshift)

## Cons
- Empty license metadata: GitHub API shows `license: null`; although the README states "Unlicense," you should verify the files before reusing
- Content is upstream-dependent, not maintained here: complaints about inaccurate or dead sources (open issues #11 "nutrition full of errors," #9 "broken source links") must be fixed upstream, not here
- Version and count mismatch: the README still says "32 chapters / 528 items," while upstream content has long grown beyond that (the archived analysis notes 785 items/35 chapters; issue #3 is trying to fix this)
- User complaints: suspected AI-generated content (#5), "accurate but generic advice" (#6), and "slightly laggy" on mobile (#1)
- Nearly single-maintainer operation: owned by `cdyforever`, with 33 of 35 commits made by a bot; if the maintainer loses interest, only the automated mirror keeps running
- Note: Chinese only; a VitePress proposal for a multi-page reading UI remains open in issue #8

## Repo health
- **Data as of 2026-12-22:** Stars: **15,646** · Forks: **1,159** · Open issues/PRs: **11** · Last commit: **2026-12-22** · Latest release: **none** · Last push: 2026-12-22 · Archived: no
- Assessment (2026-12-22): **active** — last commit and last push 2026-12-22; opened on 2026-09-18, the repo reached 15,646 stars, the automated regeneration flow works but there is no release/tag.

## Best practices
- **Scenario:** You want to read offline while traveling → **How to use:** Download `index.html` (raw) from the repo home page, transfer it to your phone, and open it in a browser; no ebook app required.
- **Scenario:** You only want high-confidence items → **How to use:** Toggle the "只看 A 级" filter on the page, type a topic in the search box, and read the cards alongside their cost and evidence tags.
- **Scenario:** You want to build your own up-to-date copy → **How to use:** `git clone --depth 1 eternity4719/HowToLiveBetter` (or use `build.py` in this repo), then run `python build.py all -o index.html --repo <upstream-dizini>`; the `HLTB_REPO` environment variable also works.
- **Scenario:** You want to adapt it to your own language or format → **How to use:** The repo is only 3 files (+ Actions); copy `build.py`, translate the labels in the `index.html` template, and preserve the single-file HTML rule (zero external requests).
- **Scenario:** Deciding whether to file a bug here or upstream → **How to use:** Open issues about UI/search bugs in this repo; content or source errors must be reported upstream to `eternity4719/HowToLiveBetter` (this repo does not edit content).

**Worked example.** Match an offline chapter with its source and note local currency, date and city assumptions before interpreting price examples.

Related source — [build.py](https://github.com/cdyforever/how-to-live-better/blob/f847171b100376e7157adcf940df9208353a86e9/build.py).

## Alternatives
- **eternity4719/HowToLiveBetter (upstream)** — if you care about source files, up-to-date counts, and full editing; this repo is only a single-file reading frontend
- **Upstream GitHub Pages** — the official online version; feedback on "other versions" can go there too
- **Multi-page doc sites like VitePress / Docsify** — if you want to browse hundreds of items chapter by chapter (under discussion in issue #8)
- **Obsidian / local Markdown + Markdown export archive** — if you want to search and organize notes inside your own vault
- **Other Chinese life-guide compilations** (e.g., third-party blog roundups) — if you want to compare topic coverage across lists (content quality unverified)

## Verdict summary
- ✅ **Use:** You want to read the Chinese "high cost-effectiveness life guide" on your phone or offline in a searchable, filterable interface, or share it as a single HTML file—and automated up-to-date access without checking upstream works for you.
- ❌ **Skip:** You need source editing/authorship, unambiguous licensing, versioned releases/APIs, or Turkish/English content—or you expect a mature community repo with fast issue resolution (this is a mirror/presentation layer; the real work happens upstream).
