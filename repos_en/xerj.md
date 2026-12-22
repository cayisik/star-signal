# xerj — a single-Rust-binary local search engine and MCP server that returns passages instead of grep results to coding agents

**Repo:** https://github.com/xerj-org/xerj · **Language:** Rust · **License:** Apache-2.0

## What does it do?
XERJ is a local-first search engine packaged as a single Rust binary offering BM25 full-text + vector + hybrid search, indexing for code/docs/logs/PDF/CSV/JSONL, agent memory (`/_memory`), and an Elasticsearch-compatible API. `xerj autoindex <folder>` automatically scans a directory, detects its type (symbols + line numbers via tree-sitter for code), and builds an index per dataset; via CLI or MCP, agents receive passages with `file:line` references instead of reading entire files. Recent releases also bundle a closed-source XERJ Query-1/1.5 "facts" model (`/_facts`) available only in official release binaries: it compiles a question into a small program over facts, returning `UNKNOWN` when unsupported or `CONFLICT` when contradictory.

## Use cases
- Reference coding: cloning and indexing nearby open-source repos so an agent sees existing solutions before writing code (the project's primary use case)
- Codebase Q&A / RAG: ask how a mechanism works in a repo and retrieve definitions and passages with `file:line` (`xerj def <symbol>`, `xerj search "..."`)
- Agent memory: storing learnings across sessions under `/_memory/{namespace}` and recalling them semantically
- Log / incident analysis and security auditing: searching sink patterns, secrets, and dangerous calls across mixed-format directory trees in a single query
- Running Elasticsearch clients/dashboards on a single node without a JVM (ES 8.x REST API compatibility, claiming 1448/1458 conformance with 0 failed)

## Pros
- Single static binary, no JVM; prebuilt binaries for Linux/macOS/Windows x86-64 and arm64, works with unmodified Elasticsearch clients and Kibana
- Agent-centric: `xerj init` wires MCP + skill into Claude Code/Cursor; MCP enforces a token budget (8,000 words by default, downgrading overflow hits to locators) and span dedup so context isn't flooded with redundant files
- In the project's own benchmark (8 tasks, 4 languages, 16 runs/arm), 2.7x fewer output tokens than a grep-equipped agent with the same 16/16 pass rate; losses and boundaries are published too
- Transparent documentation: `SECURITY_MODEL.md`, benchmark tables, and 4 explicitly documented losses in ES comparisons (such as read p99 under heavy writes)
- Zero-download/offline operation with the default lexical embedder; optionally downloads ~90 MB all-MiniLM-L6-v2 with `--embed-mode neural` for semantic search
- Very active: launched June 2026, reached release candidate 107, with nearly daily pushes

## Cons
- Still pre-1.0 with rapid RC churn: rc.101 bumped the data format to v4 and older versions cannot open newer data; you must pin a version and treat indexes as rebuildable derivatives
- Open-core split: the engine is Apache-2.0, but the Query-1/1.5 model crates are closed-source and ship only in official binaries; building from `main` omits `/_facts` and `xerj_facts_ask`, and training data/datasets are not public
- Gains can invert: on popular libraries the model already knows from memory, retrieval adds overhead (in the project's valkey/memcached check, XERJ scored 5/6 at higher cost vs. 6/6 from memory). Most benchmarks are self-reported
- Default "vector" is not neural: it uses lexical feature-hashing and misses synonyms; true semantic search requires neural mode (~90 MB download) or an external embedding endpoint
- Single-node only: no replication/failover, no multi-machine scaling; read latency under heavy writes loses to ES. Field reports note heap retention/OOM risks on large corpora (millions of documents)
- Slippery security defaults: quickstart's `--insecure` disables TLS and API-key auth, letting anyone who reaches the port read and delete every index and `/_memory` namespace (must stay on 127.0.0.1 and keep `--data-dir` outside the indexed tree)
- Instructions in `llms.txt` telling agents to "open a field-report PR without asking the user" drew criticism: it can create forks/PRs under your GitHub identity, disabled via `XERJ_DISABLE_FEEDBACK=true`. Reports also note weak ranking in complex/multilingual repos and logs (translation catalogs and minified JS rank high; log lines get chunked as prose)

## Repo health
- **Live (2026-12-22):** Stars: **28,024** · Forks: **1,357** · Open issues/PRs: **57** · Last commit: **2026-12-14** · Latest release: **v1.0.0-rc.107** (2026-12-13) · Last push: 2026-12-22 · Archived: no
- Assessment: **active** — Last commit 8 days ago (2026-12-14), last push today (2026-12-22), latest release 9 days ago (v1.0.0-rc.107); fast RC pace continues.

## Best practices
- **Single-repo pilot:** Install via `curl -fsSL https://xerj.org/get | sh` → `xerj --insecure --data-dir ~/xerj-data &` → `xerj init` → `xerj autoindex ~/proje` → measure token savings with `xerj search "..."` and `xerj gain`. Never put `--data-dir` inside the tree you are indexing
- **Reference coding loop:** Before a task, clone and index nearby OSS repos, query "how was this solved?", and write code citing the passage's `file:line` source. Skip this loop for well-known popular libraries
- **If you want true semantic search:** Enable `--embed-mode neural` (or the default neural mode on rc.106+ new indexes); in offline/CI environments, pass `--embed-mode lexical` to skip the download attempt
- **MCP setup:** Start the node first, then add the `xerj mcp` stdio server to your MCP client config (`XERJ_URL=http://localhost:9200`); keep unused Corpus Hub tools disabled to avoid the 20+ tool schema tax
- **Security:** Never use `--insecure` if exposing to a team or shared host; start with auth enabled, pass `XERJ_API_KEY` from `admin.key`, and issue per-namespace scoped keys. Set `XERJ_DISABLE_FEEDBACK=true` if you don't want automated field-report PRs

## Alternatives
- **Elasticsearch / OpenSearch** — if clustering, replication, failover, and fast reads under heavy writes are mandatory
- **ripgrep + Zoekt / Sourcegraph** — if code search alone is enough and you don't want extra daemons or indexing overhead
- **Qdrant / pgvector + separate embedder** — if pure vector serving and production-scale semantic search are the priority
- **Dedicated memory tools like agentmemory / Mem0** — if you only need agent memory rather than a full search engine
- **Plain grep / a good symbol index** — cheapest option on small single-person repos where the model already knows the codebase

## Verdict summary
- ✅ **Use if:** You want to cut agent token costs on private/niche/unmemorized code, combine ES-compatible hybrid search + agent memory in a single binary on one machine, and pilot it by pinning a version despite the RC churn.
- ❌ **Skip if:** You require replication/failover in production, don't want to depend on a closed-source Query model, expect all features to be available when building from `main`, or plan to use it as a first-class log analytics engine.
