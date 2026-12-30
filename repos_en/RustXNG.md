# RustXNG — Self-hosted Rust server for metasearch and web page extraction

**Repo:** https://github.com/RustXNG/RustXNG · **Language:** Rust · **License:** AGPL-3.0

## What does it do?
RustXNG is a server that joins several search sources in one result list and turns pages into readable text. It runs on your own computer, with a web interface, HTTP API and MCP for agents in the same program. It starts without an API key, and keys for services such as Exa or Tavily can be added later. There is also a multi-query mode for deeper research.

## Use cases
- Add web search to your own agent.
- Extract Markdown text from technical documents.
- Compare the same question across several search sources.
- Search a local document index without outside requests.
- Search from a Python or TypeScript app.

## Pros
- **One program:** search, reading, web interface, API and MCP together.
- **A safe default:** it opens only on the local address and refuses private network addresses when fetching.
- **Ranking can be explained:** `explain: true` shows where the score came from.
- **A local option:** the `clean` profile uses only your own index.
- **Many platforms:** Linux, macOS, Windows and Docker packages.

## Cons
- **A local server is not private search:** in the default profile your query goes to outside sources.
- **A page section can disappear:** headings starting with "cookie" or "ad" may be dropped by mistake ([#281](https://github.com/RustXNG/RustXNG/issues/281)).
- **Encoding trouble in some languages:** pages in older Japanese encodings may be stored corrupted (#283).
- **A rate limit bug:** suggestions while typing a long query can use up the search allowance and return 429 (#279).
- **MCP has limits:** at most 10 results, and page reading only for addresses found in the same session.
- **AGPL-3.0:** review the source-sharing terms if you offer a modified version over a network.

## Repo health
- **Data as of 2026-12-30:** Stars: **1,781** · Forks: **143** · Open issues/PRs: **11** · Last commit: [2026-12-30](https://github.com/RustXNG/RustXNG/commit/6d5d422a2e829cc3a1f51e1cfbe6d6f8352667e3) · Latest release: [v1.9.1](https://github.com/RustXNG/RustXNG/releases/tag/v1.9.1) (2026-12-30) · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/RustXNG/RustXNG)
- Assessment (2026-12-30): **active** — opened on October 18, 2026, with regular releases and fixes. The documentation and open items were reviewed; search quality was not measured.

## Best practices
- **Scenario:** Connecting an agent → **How to use:** Run `rustxng setup`, connect MCP over stdio and require the source address in answers.
- **Scenario:** Reading documents → **How to use:** On an important technical page, compare the Markdown with the headings of the original; a section may be missing.
- **Scenario:** Privacy → **How to use:** Use `--profile clean` and your own index for sensitive searches.
- **Scenario:** Opening to a network → **How to use:** Set an access token, limit allowed hosts and pin the version.

## Alternatives
- **SearXNG** — If you want a longer-established, browser-focused metasearch.
- **Trafilatura** — If you will only extract text from pages whose address you know.
- **Meilisearch** — If you will search your own content rather than the web.

## Verdict summary
- ✅ **Use:** If you want to give an agent or app a search and page reading service you run yourself.
- ❌ **Skip:** If you want to search the whole web without any outside query, or need a complete copy of a page.
