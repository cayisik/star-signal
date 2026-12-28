# RustXNG — Self-hosted Rust server for metasearch and web page extraction

**Repo:** https://github.com/RustXNG/RustXNG · **Language:** Rust · **License:** AGPL-3.0

## What does it do?
RustXNG ranks results from multiple sources. The same server can return text, links and metadata for a selected page.

## Use cases
- Find examples in technical documentation.
- Generate Markdown for a reading list.
- Let an assistant read sources over MCP.

## Pros
- One binary serves the web UI, HTTP API and MCP.
- No API key is required to get started.
- MCP search can explain individual ranking scores.

## Cons
- External search providers may see your queries.
- MCP search returns at most ten results.
- MCP’s `read_page` is limited to search results from the same session.

## Repo health
- **Data as of 2026-12-28:** Stars: **1,758** · Forks: **138** · Open issues/PRs: **2** · Last commit: [2026-12-28](https://github.com/RustXNG/RustXNG/commit/3f9d24b80c979967372dc741515a6e62b41b082e) · Latest release: [v1.7.0](https://github.com/RustXNG/RustXNG/releases/tag/v1.7.0) (2026-12-28) · Last push: 2026-12-28 · Archived: no · [GitHub](https://github.com/RustXNG/RustXNG)
- Assessment (2026-12-28): Active. Development moved here from the [archived repository](https://github.com/sahenjp/RustXNG-old).

## Best practices
- **Scenario:** Ranking → **How to use:** Compare the top three results for one query with `explain: true`.
- **Scenario:** Long document → **How to use:** Pass a query to `read_page` to select relevant passages.
- **Scenario:** Source review → **How to use:** Request Markdown and links together and check quotes against the original page.

## Alternatives
- **SearXNG** — for browser-based metasearch.
- **Trafilatura** — for extracting articles from known URLs.
- **Meilisearch** — for querying your own document index.

## Verdict summary
- ✅ **Use:** If you want search and page reading on one server you control.
- ❌ **Skip:** If you need hundreds of results from one MCP query.
