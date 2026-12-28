# Webxtract — a JavaScript library for extracting article text and metadata from raw HTML

**Repo:** https://github.com/taehnkim/webxtract · **Language:** JavaScript · **License:** MIT

## What does it do?
Webxtract identifies the title, author, date and main text locally in supplied HTML. You can use plain text or request Markdown.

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

## Best practices
- **Scenario:** Indexing → **How to use:** Check `isArticle` to filter out product pages.
- **Scenario:** Archiving → **How to use:** Call `extract(html, { url })` to preserve links.
- **Scenario:** Note import → **How to use:** Check that images retain the right captions in Markdown.

## Alternatives
- **Mozilla Readability** — for a reader view from an existing DOM.
- **Playwright** — when loading content requires JavaScript execution.

## Verdict summary
- ✅ **Use:** If you want to convert stored article HTML to text locally.
- ❌ **Skip:** If you need one tool to open a URL and render a dynamic page.
