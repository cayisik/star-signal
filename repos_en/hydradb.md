# HydraDB — Distributed graph database engine written in Rust, running on S3-compatible object storage

**Repo:** https://github.com/hydra-db/hydradb · **Language:** Rust · **License:** ELv2 (Elastic License 2.0, source-available)

## What does it do?
HydraDB is a graph database engine that persists graph data (nodes, labels, typed relationships, and properties) in S3-compatible object storage. The persistent layer consists of SlateDB (WAL, manifest, SST) and immutable CSC index generations; `graph-node` and `graph-indexer` processes hold only disposable memory/SSD caches, letting query and indexing layers scale independently. Clients connect via Neo4j Bolt 5.x drivers or an HTTPS JSON/NDJSON API; the query language is a practical subset of OpenCypher, using GraphBLAS for path/neighborhood computations. This repo contains only the engine; the "hosted HydraDB" cloud service and agent plugins (MCP, Claude Code, Cursor) live in separate repositories.

## Use cases
- Infrastructure teams wanting to store graphs on S3: scaling object storage + compute without operating a separate stateful graph DB cluster
- Existing applications wanting to stay compatible with Neo4j drivers (Bolt 5.x, `neo4j://` and `neo4j+s://` with TLS)
- Relationship-heavy AI workloads like GraphRAG / agent memory (the project's primary target scenario, though the cloud side is a separate product)
- Analytical queries requiring snapshot-consistent reads and graph path queries (`algo.SPpaths`, `algo.SSpaths`, `algo.MSpaths`, `algo.degree`)
- Quick local evaluation with Docker: `ghcr.io/hydra-db/hydradb` (linux/amd64 and arm64), Bolt 7687 / HTTP 8443 / admin 9090
- Pre-cloud evaluation or benchmark reproduction: the harness lives in the `hydra-db/benchmark` repo

## Pros
- Object-storage-native architecture: graph records live in S3 as SlateDB keys; restarting compute nodes does not relocate the graph
- Safe writer failover design: object-store CAS leases + SlateDB writer epochs fence out stale writers
- Single pinned snapshot per query → consistent reads; visible WAL tail is applied even if the indexer lags behind
- Familiar client surface: Neo4j Bolt 5.x drivers and typed JSON / streaming NDJSON HTTP API
- Operational guardrails included: auth, timeouts, result limits, backpressure, cancellation, cache budgets, metrics, and tracing (OTLP) exist in the runtime
- Fast release cadence: 5 releases from v0.2.0 to v0.6.0 between September and December 2026; OpenCypher TCK runs in CI

## Cons
- Source-available, not OSI open source: ELv2 prohibits offering the software as a managed/hosted service to third parties (GitHub API reports license as `NOASSERTION`, while third-party sites sometimes mislabel it AGPL-3.0)
- Still 0.x (v0.6.0) and changing fast: the README notes 0.4.x could crash with stack overflow under normal writes (0.5.0+ required); the default Cypher engine is "experimental," with `legacy`/`datafusion` selectable as alternatives
- Not full OpenCypher: a "practical subset"; Cypher 25 syntax like `GROUP BY ALL` fails in v0.3.0 (issue #292). Queries expecting Neo4j compatibility must be tested
- Heavy build from source: requires Rust 1.99+, C/C++ toolchain, `libcypher-parser`, and SuiteSparse GraphBLAS; build/link errors due to missing LAGraph in the setup docs have been reported (issue #399)
- 223 open issues and known bugs: zero-capacity cache evicting the entire cache (#279), `GRAPH_CELLS` default mismatch in the indexer (#271), intermittent failing lease tests (#424)
- Weak community signal: despite 13K+ stars and 5,323 forks, it has only 9 watchers; star count should not be mistaken for maturity. This repo is the engine; the promoted cloud product for agent memory/GraphRAG is separate and paid ($25 / 30-day trial, unclaimed databases deleted after 30 days)

## Repo health
- **Data as of 2026-12-22:** Stars: **13,162** · Forks: **5,321** · Open issues/PRs: **223** · Last commit: **2026-12-18** · Latest release: **v0.6.0** (2026-12-15) · Last push: 2026-12-18 · Archived: no
- Assessment (2026-12-22): **active** — last commit 18 December 2026 (2026-12-18), latest release v0.6.0 came out on 15 December 2026; the load of 223 open issues/PRs is high but development is regular.

## Best practices
- **First trial (Docker, single node):** Run `ghcr.io/hydra-db/hydradb:latest` bound to loopback as in the README, with `CLOUD_PROVIDER=local`, `GRAPH_ALLOW_PLAINTEXT=true`, and a 0600-permission token file → wait on `/readyz` → run a `MERGE`/`MATCH` smoke test with the Neo4j Python driver. Local dev only; enable TLS in production (remove `GRAPH_ALLOW_PLAINTEXT`) and supply tokens from a secret manager.
- **Before building from source:** On Ubuntu/WSL, install `libcypher-parser-dev libgraphblas-dev cmake clang libclang-dev` and verify linking with `just native-check`; if you hit the missing LAGraph error, prefer the Docker image over the README's "Run a local node" step.
- **Cypher compatibility testing:** Compare production queries against `cypher-compat.md` before wiring them up; rewrite unsupported syntax like `GROUP BY ALL`. Pin the engine in Docker via `GRAPH_CYPHER_ENGINE=legacy` or `datafusion` and run regression tests across upgrades.
- **S3 production setup:** Keep persistent data exclusively in S3-compatible storage and put the node cache directory (`GRAPH_DATA_CACHE_DIR`) on ephemeral disk; run at least one `graph-indexer` and set `GRAPH_CELLS` to match `graph-node` (default mismatch #271).
- **Pin versions:** Use a release tag (`0.6.0`) or `sha-<commit>` instead of `latest`; if upgrading from 0.4.x, 0.5.0+ is required for the stack-overflow fix.

## Alternatives
- **Neo4j** — if you want maturity, full Cypher, and a vast ecosystem; not S3-native, but documentation and community are far more established
- **Memgraph** — if Bolt-compatible, fast in-memory graph analytics is the priority and object storage is not required
- **FalkorDB** — if you want a GraphBLAS-based sparse-matrix approach on Redis with a simpler single-node setup
- **SurrealDB / Apache AGE (PostgreSQL)** — if you want to add graph capabilities to existing multi-model or relational infrastructure
- **Kuzu / DuckDB-style embedded engines** — if local analytical graph queries on a single machine suffice without distributed S3 architecture
- **Hosted HydraDB (`npx @hydradb/setup`)** — if you want a managed graph for agent memory without operating the engine yourself (with cloud dependency and the 30-day claim rule)

## Verdict summary
- ✅ **Use:** You want to store a graph in S3-compatible object storage and scale compute independently; you are looking for an experimental/analytical graph layer compatible with Neo4j Bolt drivers; and you are ready to pilot with Docker while accepting an OpenCypher subset and 0.x breaking changes.
- ❌ **Skip:** Production requires a stable, fully Cypher-compatible graph database with low issue volume; ELv2's hosted-service restriction conflicts with your business model; you do not want to deal with system dependencies for building from source; or you only need agent memory (evaluate the cloud product/alternatives first).
