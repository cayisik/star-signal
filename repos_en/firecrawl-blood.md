# firecrawl-blood — An experimental Firecrawl client that converts web pages and documents to Markdown locally and exposes tools to agents over MCP

**Repo:** https://github.com/firecrawl/firecrawl-blood · **Language:** Blood + Python (tests and benchmarks) · **License:** AGPL-3.0

## What does it do?

Firecrawl Blood is a command-line tool that reads a URL, extracts the main text as Markdown and follows links to build a documentation archive. It can give an AI agent access to the same operations. For example, you can bring a library’s installation page, release notes and PDF manual into a single investigation. You choose which pages to crawl. Your agent interprets the content and compares sources.

The first release we reviewed on December 24, 2026 in [kllymx/firecrawl-blood](https://github.com/kllymx/firecrawl-blood) was **v0.3.0**. The roughly 3 MB Apple Silicon executable did four things. `scrape` read one page, `map` listed URLs, `crawl` followed links and `serve` exposed a local HTTP interface. Today both GitHub repositories point to commit `3c45f90` for v0.3.0 and `ef95ed5` for v0.6.0. The 28 stars in our first review belonged to the personal repository. Using the Firecrawl repository’s count to calculate growth would be misleading.

There are 160 commits [between the two tags](https://github.com/firecrawl/firecrawl-blood/compare/v0.3.0...v0.6.0), including merges. According to the [changelog](https://github.com/firecrawl/firecrawl-blood/blob/v0.6.0/CHANGELOG.md), v0.3.1 addressed all three issues from our first review. Version 0.4.0 added document parsing, MCP and optional TLS 1.2. Version 0.5.0 added resumable crawls. Version 0.6.0 improved how the tool handles numbered lists, numbers in PDFs and links to sections of the same page. These details matter when citing a specific step in a guide.

**We tested both versions on the same input.** We verified the macOS arm64 downloads against each release’s SHA-256 checksums. With cloud access disabled, a local server returned a page declaring Windows-1254 in its response headers. The original release garbled “İğne ışık Şubat” and reduced a section link to plain text. Version 0.6.0 decoded the Turkish characters correctly and preserved the link’s `#bolum` target.

At a second URL, the server returned 404 to requests that accepted Markdown. The old version made one request and printed the error response body. The new version requested the same address again and received a 200. This was a controlled simulation of the react.dev issue from the first review. For the third issue, unrelated sites under `github.io` being grouped together, we confirmed use of the Public Suffix List and inspected the [regression test](https://github.com/firecrawl/firecrawl-blood/blob/v0.6.0/fcb_tests.blood). We did not run that test.

## Use cases

- **Documentation archives.** Inspect URLs with `fcb map` first. Choose a section and collect a small sample with `fcb crawl https://docs.firecrawl.dev/ --limit 20 --out docs`.
- **Agent research.** Run `fcb mcp` in a client such as Codex to give an agent tools for reading pages, discovering links, parsing documents and handling batches.
- **Mixed document collections.** Combine PDFs with text layers, Word documents, presentations, spreadsheets and EPUB books in one Markdown archive.
- **Existing applications.** Try Firecrawl v2 endpoints on 127.0.0.1 with `fcb serve --port 3002`. Check where each route your application uses is processed.

## Pros

- **Small installation.** The Apple Silicon build now weighs about 8.8 MB. [Downloads](https://github.com/firecrawl/firecrawl-blood/releases/tag/v0.6.0) cover macOS 15 or later and Linux arm64 and x86-64. Local reading requires neither a Blood compiler nor an API key.
- **Work survives interruptions.** Completed pages go to disk. `--resume` retries failed URLs and missing files. Raising the limit lets you extend the same collection.
- **Configurable cloud access.** With network access blocked, our MCP tool listing test returned ten tools under `FIRECRAWL_CLOUD=off`. Selecting `search` added only `firecrawl_search`. We did not submit a live search.
- **Traceable fixes.** User examples informed the list and link fixes in the latest release as well as the first three reports. The [issue history](https://github.com/kllymx/firecrawl-blood/issues?q=is%3Aissue+is%3Aclosed) remains available in the original repository.

## Cons

- **Cloud access defaults to on.** In `auto` mode, `scrape` and `serve` may send the entire URL, including query parameters, to Firecrawl for blocked pages or scanned PDFs. `serve` also forwards some API calls directly. `crawl` and `map` run locally.
- **Content can be incomplete.** There is no JavaScript execution. A successful response might contain only navigation. Local OCR is unavailable. Values in borderless PDF tables may shift columns. We did not independently measure document accuracy.
- **Limited compatibility.** Linux requires glibc 2.34 or newer and x86-64 machines also need v3 CPU features. There are source build instructions for Windows. Windows and Intel Mac downloads are unavailable.
- **Maintenance and security uncertainty.** Blood is in early development. Its TLS stack has had no independent audit. TLS 1.3 is the default and the handwritten TLS 1.2 client is optional. There is no HTTP/2 support. Review AGPL-3.0 terms before integrating it into a product.

## Repo health

- **Data as of 2026-12-31:** Stars: **268** · Forks: **14** · Open issues/PRs: **0** · Last commit: **2026-12-30** · Latest release: **v0.6.0** (2026-12-30)
- Assessment: **Active and experimental.** The Firecrawl repository has eight releases. The [README](https://github.com/firecrawl/firecrawl-blood/tree/v0.6.0) still calls this a personal experiment and points to the Rust implementation of Firecrawl Local for supported use.

The [speed comparison](https://github.com/firecrawl/firecrawl-blood/blob/v0.6.0/BENCHMARKS.md) comes from the first release. With eight workers on 1,478 saved pages, Blood took 0.26 seconds and Rust took 2.84 seconds. Rust also wrote 404 pages. On 100 live pages Rust took 1.34 seconds and Blood took 1.38 seconds. These results cannot tell us how fast v0.6.0 is relative to the first release. We did not repeat the benchmark. An evaluation of the new release should count complete pages alongside elapsed time.

## Best practices

- **Interrupted jobs.** Add `--resume` with the same starting URL, folder and page filters. A hidden JSONL file stores addresses and titles. Supply request headers again. Start a fresh crawl if you need updated content because resuming preserves existing files.
- **Agent permissions.** Pass the cloud setting from the [guide](https://github.com/firecrawl/firecrawl-blood/blob/v0.6.0/GUIDE.md) directly to the process launching MCP. Keyless search is rate limited. Alexandria providers require an account. Local archiving requires no login.
- **Citation quality.** Compare a table value, installation step and section link against the original document. If a value appears under the wrong heading, review that document manually before indexing it.

## Alternatives

- **[Scrapling](https://starsignal.wintern.dev/en/repos/scrapling/)** — Consider it when you need Python selectors to collect specific fields from pages that require a browser.

## Verdict summary

- ✅ **Use:** Try it to convert public documents to Markdown locally, resume interrupted crawls or give an agent a limited set of reading tools.
- ❌ **Skip:** Avoid building a production workflow around it if you require JavaScript execution, local OCR, exact table extraction or an audited network stack.
