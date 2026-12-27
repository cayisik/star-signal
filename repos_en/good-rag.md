# good-rag — a typesetting tool for print and web that balances line breaks without deleting words, marking poor rags in red

**Repo:** https://github.com/jeanxcrj/good-rag · **Language:** JavaScript · **License:** MIT (the LICENSE file is MIT; third-party TeX hyphenation data is noted separately)

## What does it do?
Good Rag is a typesetting tool (typesetting — setting text into lines) that adjusts a paragraph's line breaks, letter spacing (tracking) and word spacing within limits you set, without changing your words. It marks awkward rags (uneven right edges) and short last lines (widows) with a red pen; fixing from the panel keeps the naturally ragged edge and every word you wrote. It runs in the page during development and can bake fixes into the HTML at build time.

## Use cases
- Paragraph imbalance on websites: open the dev panel with `import 'good-rag/dev'` in Vite/React/Vue/Svelte/Next.js projects
- Trying it on a folder of HTML without changing files: `npx good-rag@latest`, or with a port number on WordPress/Rails/Astro-style sites
- Making a fix permanent: paste the panel's **Copy changes** output to an agent (Claude Code/Cursor), or embed it with `data-good-rag` and `goodrag.js`
- Baking at build time: measure at widths from 320 to 1280 with Playwright and write into HTML with container queries (styles by width), leaving no Good Rag code in the page
- Multilingual text: line-breaking rules in more than 50 languages, including spaceless languages (Chinese/Japanese/Thai etc.) and right-to-left text
- Calling the engine yourself: `apply/restore` from `good-rag/engine` when your site measures paragraphs itself

## Pros
- Rule-based balance: neighbouring lines aim to end at visibly different points, so text is never justified; no word is deleted, only spacing within allowed limits moves
- A path from dev to production: the panel runs only on local addresses and does nothing on your live site; a fix becomes permanent either by copying it into settings or by baking it into HTML
- Zero runtime cost with bake: the reader's phone measures nothing, the HTML grows a little but stays under `goodrag.js` (one example went 3→17 KB gzipped, still below the 40 KB script)
- Dependency-free and small: the npm package has no dependencies; engine, runtime and panel are separate files, and the panel loads only on request
- Ambitious, tested language coverage: checked in 50+ languages at 31 column widths for most of them; small words stay with the word they belong to in about 40 languages
- Undo and transparency: Cmd+Z takes a fix back, and the Analysis panel shows each line's length and what was done to it

## Cons
- Very new, unreleased: created December 22, 2026, with no release, 108 stars and 3 contributors as of December 27; maintenance rests on a small team
- No native-speaker review of language rules: the README says so plainly — no rule has been reviewed by a native speaker yet, and hyphenation is English only
- Known limits: paragraphs with a drop cap are often left alone; system fonts are skipped unless `--any-font` is passed, and dynamically changing React text cannot be baked
- Bake needs extra setup: Playwright plus Chromium is downloaded, an unloaded font briefly shows the fallback, and older browsers (before container queries) simply wrap text as usual
- Runtime mode measures every paragraph: real work on a phone for long pages; re-set on width changes, and in React the text must stay static or the element needs a changing `key`
- A panel fix is not permanent by itself: if you forget **Copy changes**, the fix lives only in the browser; the copy step assumes an agent-based workflow

## Repo health
- **Data as of 2026-12-27:** Stars: **108** · Forks: **2** · Open issues: **0** · Last commit: [2026-12-27](https://github.com/jeanxcrj/good-rag/commit/b73c54dbb7889820f53b8398b3160b8901747385) · Latest release: none · Last push: 2026-12-27 · Archived: no · [GitHub](https://github.com/jeanxcrj/good-rag)
- Assessment (2026-12-27): **active** — created December 22 with commits and pushes on December 27 itself; but no release, 3 contributors and no native-speaker review limit the maturity claim.

## Best practices
- **Scenario:** First try on your site → **How to use:** Run `npx good-rag@latest` (it tells you the entry file) and watch the red marks; the port-based trial changes no files if you don't want a line added
- **Scenario:** Fixing one paragraph in the panel → **How to use:** Click the paragraph, keep tracking/word-spacing limits narrow in Adjustments; Cmd+Z undoes it, and **Copy changes** output pasted to an agent makes it permanent
- **Scenario:** Embedding a fix permanently → **How to use:** Simple path: `<p data-good-rag>` plus deferred `goodrag.js` (waiting for fonts is normal); for performance, `npx good-rag bake dist` with Playwright
- **Scenario:** A component with dynamic text → **How to use:** Use `apply` from `good-rag/engine` instead of bake; `restore` before replacing text and `apply` again when column or font changes
- **Scenario:** A language rule looks wrong → **How to use:** Open an issue with the text, column width and a screenshot; the small-word rules live in `SMALL` in `src/engine.js`, so propose a correction for your language

## Alternatives
- **CSS `text-wrap: balance` / `text-pretty`** — if the browser's own balancing settings are enough; rag marking, the panel and the bake flow are in Good Rag
- **Knuth-Plass / TeX line-breaking algorithms** — if you want academically optimal breaks; Good Rag is the ready, browser-running product with panel and bake
- **hyphenopoly / CSS `hyphens`** — if the problem is only hyphenation; Good Rag hyphenates only to close a real gap, under supervision
- **Manual line breaks (`<br>`)** — if content is fixed and the same breaks at every width matter; Good Rag counts hand-broken paragraphs as one paragraph and still tries to balance them

## Verdict summary
- ✅ **Use:** If your paragraphs show short last lines and poor rags and you want balance that keeps the natural edge without deleting words — panel in development, bake with zero runtime code in production.
- ❌ **Skip:** If you must trust language rules reviewed by native speakers in a versioned, mature package; if your paragraphs change text dynamically so the bake path closes; or if you expect a solution for drop-cap heading paragraphs.
