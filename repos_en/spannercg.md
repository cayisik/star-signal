# SpannerCG — a shared code graph for coding agents backed by Spanner

**Repo:** https://github.com/cloudspannerecosystem/spannercg · **Language:** TypeScript · **License:** MIT

## What does it do?
SpannerCG lets coding agents query who calls a function and which files a change might affect. A platform team indexes each repository once. Engineers query the shared graph through a plugin or MCP. With appropriate access, they can read source from repositories they have never cloned.

## Use cases
- Find callers using an old signature before changing a shared library API.
- Walk a new engineer through a request from its entry point to the data layer.
- Inspect definitions and references across languages in a single project.

## Pros
- Engineers avoid repeating the indexing work on every machine.
- SCIP files add compiler-verified references for supported languages.
- Spanner Omni supports a single-machine trial. Terraform examples cover shared deployments.

## Cons
- Requires Node.js 22.16 or later and a Spanner installation. Cloud deployments need a budget and access management.
- Language coverage varies in precision. Swift files are indexed, for example, but Swift is absent from the README's SCIP list.
- The team must refresh the graph. A stale index can miss new callers.

## Repo health
- **Data as of 2026-12-27:** Stars: **3,939** · Forks: **212** · Open issues/PRs: **64** · Last commit: [2026-12-23](https://github.com/cloudspannerecosystem/spannercg/commit/74ada9f2c3754b084ad21ba70c4278d1cb7e2ecc) · No GitHub releases.
- Assessment: young and active. Record the CLI version used during early development.

## Best practices
- **Scenario:** Pilot → **How to use:** Index a small repository with Spanner Omni. Compare callers of a familiar function with your editor's results.
- **Scenario:** Java and Python together → **How to use:** Build separate SCIP artifacts in CI and pass both files to the same indexing run.
- **Scenario:** Release change → **How to use:** Run sync after merging and check that a newly added call appears in the graph.

## Alternatives
- **CodeGraph** — evaluate the upstream project for local code exploration.
- **Find References in your editor** — requires less setup for a symbol in the current project.

## Verdict summary
- ✅ **Use:** If agents across teams query the same codebases and someone can maintain the shared index.
- ❌ **Skip:** If you work in one local repository or need compiler verification for a language that lacks it.
