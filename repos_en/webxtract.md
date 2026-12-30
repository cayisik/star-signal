# Webxtract — a JavaScript library for extracting article text and metadata from raw HTML

**Repo:** https://github.com/taehnkim/webxtract · **Language:** JavaScript · **License:** MIT

## What does it do?
Webxtract identifies the title, author, date and main text locally in supplied HTML. You can use plain text or request Markdown.

Experimental document mode covers tables, charts and diagrams separately. Successful article extraction does not establish correct table row order. Accuracy, latency and Markdown compatibility in the benchmark answer different questions. Relevant files — [docs/benchmarks.md](https://github.com/taehnkim/webxtract/blob/36afdcec9cd31b28c79ef80b6c661b3932c643bb/docs/benchmarks.md) and [docs/document-mode.md](https://github.com/taehnkim/webxtract/blob/36afdcec9cd31b28c79ef80b6c661b3932c643bb/docs/document-mode.md).

**Repository layout.** Of 154 files in the [inspected Git tree](https://github.com/taehnkim/webxtract/tree/36afdcec9cd31b28c79ef80b6c661b3932c643bb), 5 sit at the root. Leading directories by file count include `packages/` (100), `docs/` (15) and `site/` (13). The most frequent extensions under `packages/` account for 45 `.js`, 23 `.mjs` and 12 `.py` files. 19 source files match test naming patterns, including [tests/extraction/test_tiny_v9.py](https://github.com/taehnkim/webxtract/blob/36afdcec9cd31b28c79ef80b6c661b3932c643bb/tests/extraction/test_tiny_v9.py) and [tests/extraction/test_v2_candidates.py](https://github.com/taehnkim/webxtract/blob/36afdcec9cd31b28c79ef80b6c661b3932c643bb/tests/extraction/test_v2_candidates.py). This counts files, not test cases or coverage. There are 2 GitHub Actions definitions. See [.github/workflows/ci.yml](https://github.com/taehnkim/webxtract/blob/36afdcec9cd31b28c79ef80b6c661b3932c643bb/.github/workflows/ci.yml) and [.github/workflows/release.yml](https://github.com/taehnkim/webxtract/blob/36afdcec9cd31b28c79ef80b6c661b3932c643bb/.github/workflows/release.yml) for triggers and runner environments.

The JavaScript runtime dependency claim concerns the JS package. A separate pyproject.toml covers Python work in the repository. For Markdown archives, review the new frontmatter option. Preserve source addresses when naming output files because different articles can share the same headline.

Losing a caption can change context. When only the caption dates a photograph, check that extraction keeps that date separate from article publication.

## Use cases
- Build a news archive.
- Add authors to a reading list.
- Turn articles into Markdown notes.

## Pros
- Runs in browsers and Node.js.
- Has no runtime dependencies.
- Resolves relative links using a source URL.

## Cons
- You must fetch the page separately.
- Script-loaded content may be missing because scripts never run.
- Input must be nonempty and at most 10 MiB.

## Repo health
- **Data as of 2026-12-28:** Stars: **990** · Forks: **65** · Open issues/PRs: **6** · Last commit: [2026-12-24](https://github.com/taehnkim/webxtract/commit/36afdcec9cd31b28c79ef80b6c661b3932c643bb) · Latest release: [v0.0.7](https://github.com/taehnkim/webxtract/releases/tag/v0.0.7) (2026-12-24) · Last push: 2026-12-27 · Archived: no · [GitHub](https://github.com/taehnkim/webxtract)
- Assessment (2026-12-27): active. Measure field accuracy on samples from your publications.

**Development history.** The [30 commits examined on the default branch](https://github.com/taehnkim/webxtract/commits/36afdcec9cd31b28c79ef80b6c661b3932c643bb/) fall on a single date, 2026-12-24. Of these, 3 have multiple parents. Initial upload fixes are a weak predictor of future response times.

- [2026-12-24 · 36afdce](https://github.com/taehnkim/webxtract/commit/36afdcec9cd31b28c79ef80b6c661b3932c643bb) — 13 additions and 22 deletions across 1 file. Files touched — `site/index.html`.

- [2026-12-24 · 3800652](https://github.com/taehnkim/webxtract/commit/38006526a13b0b398759b68352dcddfe4c781060) — 13 additions and 3 deletions across 1 file. Files touched — `site/benchmarks.js`.

- [2026-12-24 · fcc9de8](https://github.com/taehnkim/webxtract/commit/fcc9de8bd330eb1b3c697e41987176a1efe27d03) — 25 additions and 60 deletions across 1 file. Files touched — `site/index.html`.

## Best practices

**Checking retrieval against the source**

For Webxtract, try an author's name, a term shared by the heading and menu, and a publication date absent from the page. Build a small reference set with one unique answer, one ambiguous term and one answer absent from the source. The last case matters because a system that always returns something can pass off a nearby match as a correct answer. Record the expected empty result in advance.

Preserve the original HTML and a reader-facing reference with paragraphs, notes and link targets. Whitespace normalization can produce harmless differences. A missing footnote can matter considerably. Verify required fields alongside overall text similarity.

- **Scenario:** Indexing → **How to use:** Check `isArticle` to filter out product pages.
- **Scenario:** Archiving → **How to use:** Call `extract(html, { url })` to preserve links.
- **Scenario:** Note import → **How to use:** Check that images retain the right captions in Markdown.

**Worked example.** Put a long category menu before an article and a caption and related links after it. Mark the expected opening and closing sentences. A length check can hide a lost paragraph behind extra menu text. The v0.0.7 notes report exact Markdown matches rising from 207 to 236 across 250 Defuddle fixtures. They also report 466 of 986 product pages still classified as articles. Test page classification separately before admitting material into an archive.

**Scope.** We inspected [README.md](https://github.com/taehnkim/webxtract/blob/36afdcec9cd31b28c79ef80b6c661b3932c643bb/README.md) and the corresponding source tree on December 30, 2026. The worked example is a proposed evaluation. We did not run the project or measure performance.

## Alternatives
Playwright and Webxtract can be consecutive stages. If the initial HTML lacks the article, load it in an authorized browser first. Give Readability and Webxtract the same captured material.

- **Mozilla Readability** — for a reader view from an existing DOM.
- **Playwright** — when loading content requires JavaScript execution.

## Verdict summary
- ✅ **Use:** If you want to convert stored article HTML to text locally.
- ❌ **Skip:** If you need one tool to open a URL and render a dynamic page.
