# WeKnora — Tencent's tri-mode open-source LLM knowledge platform: turns documents into queryable RAG, an autonomous agent, and a self-updating Wiki

**Repo:** https://github.com/Tencent/WeKnora · **Language:** Go (backend) + Vue 3 (UI) · **License:** MIT (GitHub API displays "Other" because the LICENSE file includes third-party component notices)

## What does it do?
An open-source LLM knowledge platform from the WeChat team. It lets you use uploaded documents in three ways: citation-backed Q&A (RAG), an autonomous agent (ReAct) executing multi-step tasks with tools, and an automatically generated and maintained Wiki — all operating on the same knowledge base. It is used in production as the engine behind WeChat Dialog Open Platform.

## Use cases
- **Internal document search:** Uploading PDF/Word/Excel/PPT/images and getting source-cited answers
- **Automated Wiki:** Converting scattered documents into a cross-linked Markdown wiki with version history and rollback
- **Agent tasks:** Multi-step research and report generation using a skill sandbox (Docker/E2B), MCP tools, and web search
- **IM deployment:** Q&A across 10 channels including Slack, Telegram, Feishu, WeCom, DingTalk, etc.
- **Serving knowledge to AI tools:** Publishing the knowledge base to Cursor/Claude via the built-in MCP server; agent-first CLI
- **Enterprise governance:** RBAC, audit logs, OIDC, and GraphRAG needs in multi-department environments

## Pros
- Three modes (RAG + agent + wiki) in a single codebase over the same knowledge base — reduces the need to set up separate systems
- Every component is swappable: 29 LLM providers, 8 vector databases (pgvector, Milvus, Qdrant...), 8 object stores, 13 web search engines
- Enterprise features free in an MIT-licensed repo: 4-role RBAC, audit logging, AES-256-GCM encryption, Langfuse tracing — paid tiers in competitors
- Go-based backend: low resource usage, high concurrency; SQLite-based "Lite" single-binary mode for minimal setup
- Wide integration surface: 10 IM channels, MCP server + MCP client, Chrome extension, CLI, Go SDK, embeddable site widget
- Engine behind Tencent's production product + very active development (commits today, releases every 3 weeks)

## Cons
- **Chinese-first documentation:** `.env` descriptions, API reference, and FAQ are largely in Chinese; English content is limited
- **Heavy deployment:** 5+ containers by default; the `full` profile (Neo4j, MinIO, Qdrant, Langfuse) demands significant resources
- **Speed > stability risk:** 660+ open issues/PRs, changelog full of "fix/harden"; upgrading without pinning versions can introduce regressions
- **Expensive re-indexing:** Reparse performs a full recomputation; trial-and-error with chunk settings is costly (a popular open issue)
- **China-ecosystem skewed:** Data sources prioritize Feishu/WeCom/DingTalk/Yuque; no Google Drive / SharePoint support (Confluence, Notion, GitLab, RSS are supported)
- **Security is on you:** Registration is open by default, README recommends running on an internal network in production; steep learning curve

## Repo health
- **Live (2026-12-03):** Stars: **38,738** · Forks: **5,490** · Open issues/PRs: **1,380** · Last push: 2026-12-02 · Latest release: **v0.9.1** (2026-11-24)
- Last commit: **2026-10-15 (today)** · Stars: **34.1k** · Open issues: **376** (+288 open PRs) · Latest release: **v0.8.3 (Oct 14, 2026)**
- Assessment: **active** — commits almost daily, a release roughly every 3 weeks

## Best practices
- **Scenario:** Internal knowledge base where data never leaves the company → **How to use:** Self-host with Docker Compose, pin `WEKNORA_VERSION` in `.env`, run on an internal network; connect Ollama or an enterprise API key for the model.
- **Scenario:** Exposing company knowledge to Cursor/Claude/coding agents → **How to use:** Use the v0.8.2+ built-in MCP Server; define a separate `/mcp/<endpoint>` + dedicated token + KB scope + rate limit for each workspace.
- **Scenario:** Documents are constantly updated, preventing the wiki from going stale → **How to use:** Combine Wiki mode + GitLab/Confluence/RSS auto-sync; budget initial ingestion cost on a per-LLM-call basis (scales up to 40k documents).
- **Scenario:** Asking questions against docs from Slack/Telegram → **How to use:** Configure IM channels per workspace, set response language and scope per channel; restrict sensitive KBs to `@mention` scope.
- **Scenario:** Testing locally with low resources or iterating on chunk quality → **How to use:** Start with the single-binary "Lite" mode (SQLite); in production use chunk editing + version rollback, but test setting changes in batches since reparse is expensive.

## Alternatives
- **RAGFlow** — When the top priority is parsing complex PDFs/scans/templates as accurately as possible; also when English documentation matters
- **Dify** — When you want to build AI apps via visual workflows rather than document management (WeKnora does not offer workflow editing)
- **FastGPT** — For a lightweight, Chinese-friendly KB + workflow that needs fast delivery (runs on 2 cores / 2 GB)
- **AnythingLLM** — When a personal/small-team, single-container, zero-hassle solution is enough
- **Onyx** — When enterprise search relies heavily on Western SaaS connectors like Slack/Google Workspace/Confluence
- **LightRAG** — When you only need a lightweight GraphRAG library

## Verdict summary
- ✅ **Use:** Technical teams building a multi-department enterprise knowledge base; those in the WeChat/Feishu/WeCom ecosystem; teams wanting RAG + agent + auto-wiki under one roof; those wanting to expose a knowledge base to AI tools via MCP; teams with Docker/K8s and DevOps capacity
- ❌ **Skip:** Personal/small teams wanting simple Q&A; limited server resources; English documentation is a hard requirement; Google Drive/SharePoint connectors are mandatory; need to ship an MVP in 1–2 days
