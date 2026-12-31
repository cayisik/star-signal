# RustXNG — Self-hosted Rust server for metasearch and web page extraction

**Repo:** https://github.com/RustXNG/RustXNG · **Language:** Rust · **License:** AGPL-3.0

## What does it do?
RustXNG is a server that joins several search sources in one result list and turns pages into readable text. It runs on your own computer, with a web interface, HTTP API and MCP for agents in the same program. It starts without an API key, and keys for services such as Exa or Tavily can be added later. There is also a multi-query mode for deeper research.

The server joins four jobs. `/search` finds results, `/scrape` turns one page into text, `/research` gathers evidence through several queries, and a web app opens them to people. MCP search, reading and extraction only read. Limiting pages to addresses found in the same session gives an agent a narrower area than opening any address freely.

The independent source count in research is useful. Still, six sites copying one news story are not six separate pieces of evidence.

## Use cases
- Add web search to your own agent.
- Extract Markdown text from technical documents.
- Compare the same question across several search sources.
- Search a local document index without outside requests.
- Search from a Python or TypeScript app.
- Gather release notes and docs for a technical question.
- See the difference between company data and open web search.
- Save links and a stable content fingerprint for a page.

## Pros
- **One program:** search, reading, web interface, API and MCP together.
- **A safe default:** it opens only on the local address and refuses private network addresses when fetching.
- **Ranking can be explained:** `explain: true` shows where the score came from.
- **A local option:** the `clean` profile uses only your own index.
- **Many platforms:** Linux, macOS, Windows and Docker packages.
- **Agents receive setup help:** `setup --json` finds a running server, returns MCP configuration and says which keys are missing in machine-readable form.
- **Research steps are visible:** plan, query, source and evidence arrive as separate events, making long work easier to follow than a silent wait.
- **Page output can be limited:** an agent can receive three sections that answer its question instead of placing the whole document in context.
- **Your own app is not restricted:** use Python and TypeScript packages or ordinary HTTP from any language.
- **A web page helps daily use:** try the same question in a browser before calling it from an agent. This separates a broken setup from a weak query.

## Cons
- **A local server is not private search:** in the default profile your query goes to outside sources.
- **A page section can disappear:** headings starting with "cookie" or "ad" may be dropped by mistake ([#281](https://github.com/RustXNG/RustXNG/issues/281)).
- **Encoding trouble in some languages:** pages in older Japanese encodings may be stored corrupted (#283).
- **A rate limit bug:** suggestions while typing a long query can use up the search allowance and return 429 (#279).
- **MCP has limits:** at most 10 results, and page reading only for addresses found in the same session.
- **AGPL-3.0:** review the source-sharing terms if you offer a modified version over a network.
- **A search hit is not an answer:** a page with matching words may rank high. Read the source and check date and version before trusting an agent.
- **HTTP limits can break work:** suggestions may consume the limit while typing and make the main search fail, so wait or tune the setting.
- **Extracted Markdown may be incomplete:** a harmless heading beginning with "ad" or "cookie" can be mistaken for advertising and disappear silently.

## Repo health
- **Data as of 2026-12-30:** Stars: **1,781** · Forks: **143** · Open issues/PRs: **11** · Last commit: [2026-12-30](https://github.com/RustXNG/RustXNG/commit/6d5d422a2e829cc3a1f51e1cfbe6d6f8352667e3) · Latest release: [v1.9.1](https://github.com/RustXNG/RustXNG/releases/tag/v1.9.1) (2026-12-30) · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/RustXNG/RustXNG)
- Assessment (2026-12-30): **active** — opened on October 18, 2026, with regular releases and fixes. The documentation and open items were reviewed; search quality was not measured.

## Best practices
- **Scenario:** Connecting an agent → **How to use:** Run `rustxng setup`, connect MCP over stdio and require the source address in answers.
- **Scenario:** Reading documents → **How to use:** On an important technical page, compare the Markdown with the headings of the original; a section may be missing.
- **Scenario:** Privacy → **How to use:** Use `--profile clean` and your own index for sensitive searches.
- **Scenario:** Opening to a network → **How to use:** Set an access token, limit allowed hosts and pin the version.
- **Scenario:** Tuning a query → **How to use:** Ask one technical question generally and with a domain limit. Count how many of ten results truly answer it.
- **Scenario:** Checking sources → **How to use:** Find the result title and quote on the original page. Mark old documents separately, because showing a URL is not proof.
- **Scenario:** Opening to a network → **How to use:** Test first on `127.0.0.1`. Then add a reverse proxy, access key and request limits, and send an unauthorized request from outside.
- **Scenario:** Extraction → **How to use:** Prepare English, Turkish and old-encoding pages. Compare heading count and broken characters with the original.
- **Scenario:** Choosing sources → **How to use:** Test whether search stops when one engine fails. Disable an important source by hand and check that missing results are clearly reported; silent empty output is hardest to notice.

## Alternatives

- **[firecrawl-blood](https://star-signal.winternai.workers.dev/en/repos/firecrawl-blood/)** — A 3 MB experimental local scraper: Firecrawl Local's scrape/crawl/map/serve commands rebuilt in Blood.
- **[scrapling](https://star-signal.winternai.workers.dev/en/repos/scrapling/)** — An all-in-one Python web scraping framework with self-healing selectors, scaling from single requests to full crawls.
- **[webxtract](https://star-signal.winternai.workers.dev/en/repos/webxtract/)** — a JavaScript library for extracting article text and metadata from raw HTML.

## Verdict summary
- ✅ **Use:** If you want to give an agent or app a search and page reading service you run yourself.
- ❌ **Skip:** If you want to search the whole web without any outside query, or need a complete copy of a page.
