# jev-doc-search — An open-source sample project that locates the page answering a question in long PDFs without using a vector database

**Repo:** https://github.com/VectifyAI/jev-doc-search · **Language:** Python · **License:** Apache-2.0

## What does it do?

Finds which page of a 300-page report answers a question without using a vector database or embeddings (converting text into numerical vectors). PageIndex turns the document into a section → subsection → page tree; at each step, Jev (TypeSafe's selection-only model that generates no free text) makes a multiple-choice decision on "which branch?" and descends the tree. The repo is not a library, but a reference implementation consisting of two runnable scripts.

**Setup.** See [requirements.txt](https://github.com/VectifyAI/jev-doc-search/blob/7b1008c437c8c9a88da8a427a76052fb0454977a/requirements.txt) for the declared environment. The dependency list includes `pageindex`, `typesafe-sdk`, `tiktoken` and `pypdf`.

**Repository layout.** Of 12 files in the [inspected Git tree](https://github.com/VectifyAI/jev-doc-search/tree/7b1008c437c8c9a88da8a427a76052fb0454977a), 7 sit at the root. Leading directories by file count include `assets/` (5). The most frequent extensions under `assets/` account for 3 `.gif` and 2 `.png` files.

## Use cases

- Finding a specific figure or tax item in annual financial reports (10-K, etc.)
- Page-level citation search in long contracts, regulations, or technical documents
- Single-document Q&A demos such as employee handbooks or product documentation
- Learning or prototyping the "tree search" idea without setting up a RAG (retrieval-augmented generation) pipeline
- Lightweight search experiments for teams that don't want to operate vector infrastructure
- Producing auditable search outputs that require page citations

## Pros

- Very simple setup: two scripts, a few dependencies; no vector DB/embedding infrastructure
- Works on very long documents: tested on a 318-page Citigroup 10-K and located the right page
- Returns page-level results + probability scores; you can trace which page it stopped on and why
- Jev is very cheap: ~$0.042 per million input tokens, free output—cost is practically negligible
- Hardening patterns like beam search (following multiple candidates) + verification via Noul are already implemented in the code
- Flexible Apache-2.0 license; easy to adapt the code into your own project

## Cons

- Going from demo/scripts to production is on you: no pip-installable package, no tests, and no CI
- Depends on two paid third-party APIs: PageIndex (cloud) + TypeSafe Jev; cannot run fully locally/offline
- Single-document focused; multi-document corpus search across 1,000+ documents hits this approach's scaling limit (community analyses confirm this)
- Very young repo (launched September 2026, 21 commits, no releases) — high risk of API and model version changes
- Jev cannot generate text; you still need a separate LLM to write the final answer from the retrieved page
- In an independent test, Jev's accuracy lagged behind frontier models (72.5% vs ~84%) — risk of returning the wrong page on hard questions

## Repo health
- **Data as of 2026-12-22:** Stars: **172** · Forks: **10** · Open issues/PRs: **0** · Last commit: **2026-10-02** · Latest release: **none** · Last push: 2026-10-03 · Archived: no
- Assessment (2026-12-22): **maintained** — Last commit 2026-10-02 and last push 2026-10-03; past the 30-day threshold but within 90 days, no release and 0 open issues.

**Development history.** The [21 commits examined on the default branch](https://github.com/VectifyAI/jev-doc-search/commits/7b1008c437c8c9a88da8a427a76052fb0454977a/) span 3 distinct dates from 2026-09-30 through 2026-10-02. Of these, 2 have multiple parents. These dates describe Git history. Check your release tag to determine which changes made it into a distributed build.

## Best practices

- **Scenario:** Q&A on a single long PDF → **How to use:** Upload the PDF on the first query and save the returned `doc_id`; pass `doc_id` instead of the PDF on subsequent queries to avoid re-indexing costs
- **Scenario:** Short document (<30–50 pages) → **How to use:** Use `page_search.py` (flat search) instead of `tree_search.py`; fewer API calls and fewer failure points
- **Scenario:** Integrating into your own product → **How to use:** Instead of copying the code verbatim, adopt the patterns: build an index with PageIndex and implement the "small Choice at each level + beam K + Noul verification" flow with your own LLM
- **Scenario:** High accuracy on sensitive financial documents → **How to use:** Raise the `BEAM` (branch width) and `VERIFY_MIN` (0.5 acceptance threshold) constants in `tree_search.py`; accuracy improves at a slight cost/latency trade-off
- **Scenario:** Generating final answer text for end users → **How to use:** Search only gives you the page; pass the retrieved page to an LLM (as in the README) to write the answer — build a two-stage flow

**Worked example.** Use a PDF whose printed numbering differs from file order. Search a term in the contents and body. Verify the supporting sentence on the returned page.

Related source — [page_search.py](https://github.com/VectifyAI/jev-doc-search/blob/7b1008c437c8c9a88da8a427a76052fb0454977a/page_search.py).

## Alternatives

- **PageIndex standalone / pageindex-mcp (39k stars, MIT)** — if you want tree indexing while searching with your own LLM instead of Jev
- **LlamaIndex / LangChain + vector DB** — the standard, mature solution for multi-document corpus search
- **Passing "read the document" directly to a long-context LLM** — the simplest zero-infrastructure option if the document fits in the context window
- **Mafin 2.5 (VectifyAI cloud product, 98.7% on FinanceBench)** — no-code, paid, production-ready financial document Q&A
- **Classic BM25/keyword search** — the fastest and most transparent option when exact matches suffice

## Verdict summary

- ✅ **Use:** You want page-level, traceable search over a single long PDF; you don't want to set up vector infrastructure; you want to learn/prototype the tree-search approach with concrete code; and paying for the two APIs isn't an issue
- ❌ **Skip:** You need multi-document (corpus) search, fully local/offline privacy, a production SLA, or enterprise support; you expect a maintained pip library; or you need guaranteed ongoing maintenance
