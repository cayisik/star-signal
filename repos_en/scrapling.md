# Scrapling — An all-in-one Python web scraping framework with self-healing selectors, scaling from single requests to full crawls

**Repo:** https://github.com/D4Vinci/Scrapling · **Language:** Python · **License:** BSD-3-Clause

## What does it do?
A web scraping framework that bundles fast HTTP requests, stealth browsers, powerful selectors, and a concurrent spider infrastructure into a single package. `Fetcher` makes fast requests with TLS fingerprint impersonation, `StealthyFetcher` bypasses protections like Cloudflare Turnstile via Playwright/Chrome, and `Spider` provides Scrapy-style concurrent crawling (proxy rotation, AutoThrottle, pause/resume, JSON/CSV/XML export). Its standout feature is **adaptive selectors**: when a page layout changes, it relocates the saved element using a similarity algorithm. On top of that, it includes an MCP server, an agent skill, built-in Markdown generation (`page.markdown()`), and a Docker image.

## Use cases
- **Single page, fast:** Pulling a price/title table in 50 lines without launching a browser.
- **JavaScript-heavy sites:** Infinite scroll, logins, and dynamic content by attaching to an existing browser over CDP.
- **Scaled crawling:** Rule-based (`CrawlSpider`), sitemap (`SitemapSpider`), RSS/CSV feeds, or Shopify store templates; stopping with Ctrl+C and resuming from the same directory.
- **Changing layouts:** Continuing without manual patches via adaptive tracking when selectors break on a monthly scraping job.
- **Agent workflows:** Letting an agent browse, take screenshots, and read background API responses over the MCP server.
- **RAG ingestion:** Converting a page (or an entire site with `ContentSpider`) into clean Markdown without LLM calls.

## Pros
- **End-to-end:** Requesting + stealth + parsing + crawling + output in one library; no need to assemble a Scrapy + Playwright + BeautifulSoup stack.
- **Adaptive selectors make a real difference:** One of the few tools that relocate elements via similarity when site structure changes — reducing maintenance cost (5.5× faster than AutoScraper in its own benchmark).
- **Speed:** 1.99 ms across 5,000 nested elements vs. ~1,562 ms for BS4+lxml and ~3,413 ms for html5lib. On par with Parsel/lxml, with a richer API on top.
- **Agent-friendly:** MCP server + installable Agent Skill; claims protections against prompt injection and payload trimming before content reaches the model.
- **Operational conveniences:** `robots_txt_obey`, per-domain delays, block detection + retries, offline development mode with saved responses, and a ready-to-use Docker image.
- **BSD-3-Clause + mature:** 53 contributors, 55 releases, commits up to November 17, 2026, claimed 92% test coverage, full type hints.

## Cons
- **Dependency footprint:** `pip install scrapling` only installs the parser; `fetchers` requires an extra plus `scrapling install` to download browsers and system dependencies. The Docker image is large.
- **Python-only:** Using it in a Node/Go pipeline requires running a separate service.
- **Bypass arms race:** Cloudflare/Turnstile solving is a cat-and-mouse game that works today; it breaks when sites change, and "bypass" claims remain subject to legal/ethical site policies (also warned in the README).
- **Open bugs affect adaptivity:** #574 similarity scoring picks the wrong element when the target element is deleted; #577 server-returned `euc_kr` encoding is not normalized; #563 `<base href>` is ignored.
- **README is heavy on sponsor ads:** The real documentation lives on Read the Docs; first-time visitors may wonder whether it is a proxy ad or a library.
- **Self-reported benchmarks:** Comparison tables are based on the author's own tests; no independent verification.
- **Learning curve:** Learning the Spider + session + proxy + selector layers together is a noticeable jump from `requests` + simple selector habits.

## Repo health
- **Live (2026-12-03):** Stars: **107,768** · Forks: **11,350** · Open issues/PRs: **21** · Last push: 2026-12-03 · Latest release: **v0.5.2** (2026-11-29)
- Last commit: **November 17, 2026** (`docs: remove a sponsor`) · Stars: **103,834** · Open issues: **4** · Latest release: **v0.5.1 (November 4, 2026)**, 55 releases
- Created: October 13, 2024 · ~16 MB · 53 contributors · BSD-3-Clause · PyPI + Docker (pyd4vinci/scrapling)
- Assessment: **very active** — 2-year track record, regular releases, low open issue count; the risk lies in the scraping targets themselves rather than the library

## Best practices
- **Scenario:** First job → **How to use:** Start with `pip install scrapling` and use `Fetcher` if only HTTP is needed (without downloading browsers). Once you see JS is required, add `pip install "scrapling[fetchers]"` + `scrapling install`.
- **Scenario:** Fragile selector → **How to use:** Save the selector with `auto_save=True` when first locating it; pass `adaptive=True` on subsequent runs so it relocates via similarity when markup changes. Still validate the returned element against a schema — see #574 for mismatch cases.
- **Scenario:** Long crawl → **How to use:** Specify `crawldir` (for pause/resume), keep AutoThrottle and `robots_txt_obey` enabled, and stream results with `to_jsonl()`; use saved-response mode during initial development to avoid hammering the target site.
- **Scenario:** Agent integration → **How to use:** Install `pip install "scrapling[ai]"`, start the MCP server, and expose it as a tool to your agent; connect to an existing session via CDP (`cdp_url`) to avoid relaunching a browser on every agent call.
- **Scenario:** RAG → **How to use:** Generate a Markdown corpus with `page.markdown()` for single pages or `ContentSpider` for whole sites; verify cleanliness against your own thresholds rather than indexing the output blindly.

## Alternatives
- **Scrapy** — if you only want a crawl pipeline and mature ecosystem (middleware, item pipelines); though JS/stealth requires a separate Playwright plugin.
- **Playwright (directly)** — if you are automating a single scenario across a few pages; a full crawling framework is overkill.
- **Crawlee (Node/Python)** — if you are staying in the Node ecosystem; covers the non-Python side of what Scrapling offers.
- **Agent Reach / playwright-mcp (in the archive)** — if the real need is simply "letting an agent read pages," a general-purpose browser tool works with less setup.
- **BeautifulSoup + requests** — for one-off five-page jobs where Scrapling's dependency weight is unnecessary.

## Verdict summary
- ✅ **Use:** You have regular scraping workloads, target JS-heavy sites, and are tired of maintaining selectors; want to give an agent scraping capabilities; and stay within a Python stack.
- ❌ **Skip:** You will not use anti-bot bypasses due to site policies (Scrapy/Playwright are lighter in that case); only have small one-off tasks; or do not plan to pin versions and conduct legal reviews in production.
