# SpannerCG — a shared code graph for coding agents backed by Spanner

**Repo:** https://github.com/cloudspannerecosystem/spannercg · **Language:** TypeScript · **License:** MIT

## What does it do?
SpannerCG lets coding agents query who calls a function and which files a change might affect. A platform team indexes each repository once. Engineers query the shared graph through a plugin or MCP. With appropriate access, they can read source from repositories they have never cloned.

Repository management covers onboarding to a shared instance. The user guide focuses on graph queries. Plan query access separately from permissions to add repositories. Relevant files — [repo-management.md](https://github.com/cloudspannerecosystem/spannercg/blob/74ada9f2c3754b084ad21ba70c4278d1cb7e2ecc/repo-management.md) and [using-spannercg.md](https://github.com/cloudspannerecosystem/spannercg/blob/74ada9f2c3754b084ad21ba70c4278d1cb7e2ecc/using-spannercg.md).

**Setup.** See [package.json](https://github.com/cloudspannerecosystem/spannercg/blob/74ada9f2c3754b084ad21ba70c4278d1cb7e2ecc/package.json) for the declared environment. Version constraint — `node ^22.16.0 || >=24.0.0`. The dependency list includes `@clack/prompts`, `@google-cloud/spanner`, `commander`, `fast-string-width` and `fast-wrap-ansi`. Package scripts include `build`, `dev`, `build:kernel` and `test`. Inspect what these names invoke before testing a local change.

**Repository layout.** Of 652 files in the [inspected Git tree](https://github.com/cloudspannerecosystem/spannercg/tree/74ada9f2c3754b084ad21ba70c4278d1cb7e2ecc), 14 sit at the root. Leading directories by file count include `__tests__/` (275), `src/` (250) and `codegraph-kernel/` (51). The most frequent extensions under `__tests__/` account for 236 `.ts`, 8 `.scala` and 7 `.dart` files. 237 source files match test naming patterns, including [__tests__/sync.test.ts](https://github.com/cloudspannerecosystem/spannercg/blob/74ada9f2c3754b084ad21ba70c4278d1cb7e2ecc/__tests__/sync.test.ts) and [__tests__/graph.test.ts](https://github.com/cloudspannerecosystem/spannercg/blob/74ada9f2c3754b084ad21ba70c4278d1cb7e2ecc/__tests__/graph.test.ts). This counts files, not test cases or coverage. There are 4 GitHub Actions definitions. See [.github/workflows/ci.yml](https://github.com/cloudspannerecosystem/spannercg/blob/74ada9f2c3754b084ad21ba70c4278d1cb7e2ecc/.github/workflows/ci.yml) and [.github/workflows/terraform.yml](https://github.com/cloudspannerecosystem/spannercg/blob/74ada9f2c3754b084ad21ba70c4278d1cb7e2ecc/.github/workflows/terraform.yml) for triggers and runner environments.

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

**Development history.** The [30 commits examined on the default branch](https://github.com/cloudspannerecosystem/spannercg/commits/74ada9f2c3754b084ad21ba70c4278d1cb7e2ecc/) span 10 distinct dates from 2026-12-02 through 2026-12-23. Of these, 10 have multiple parents. This window stops at the latest 30 entries. It cannot establish release cadence for older versions.

- [2026-12-22 · 63de825](https://github.com/cloudspannerecosystem/spannercg/commit/63de825867194dbf6646b0db567e529c48710c90) — 17 additions and 16 deletions across 2 files. Files touched — `README.md` and `using-spannercg.md`.

- [2026-12-22 · 0e04548](https://github.com/cloudspannerecosystem/spannercg/commit/0e04548fd3ff957944198db4cb9cccc916210e63) — 69 additions and 45 deletions across 2 files. Files touched — `using-spannercg.md` and `README.md`.

- [2026-12-20 · 5a1d0c5](https://github.com/cloudspannerecosystem/spannercg/commit/5a1d0c51fc56bf24832e9857252b4095f6392a2b) — 40 additions and 2 deletions across 2 files. Files touched — `__tests__/scip-adapter.test.ts` and `src/extraction/scip-adapter.ts`.

## Best practices

**Checking retrieval against the source**

For SpannerCG, choose a definition, an identically named function and a call absent from the indexed revision. Build a small reference set with one unique answer, one ambiguous term and one answer absent from the source. The last case matters because a system that always returns something can pass off a nearby match as a correct answer. Record the expected empty result in advance.

Change the heading or surrounding description without reordering the material. Losing the answer can indicate dependence on neighboring context. If retrieval finds eight of ten relevant passages and only six arrive intact, the user receives six complete results. Report retrieval and final fidelity separately to decide whether to improve search or preparation.

- **Scenario:** Pilot → **How to use:** Index a small repository with Spanner Omni. Compare callers of a familiar function with your editor's results.
- **Scenario:** Java and Python together → **How to use:** Build separate SCIP artifacts in CI and pass both files to the same indexing run.
- **Scenario:** Release change → **How to use:** Run sync after merging and check that a newly added call appears in the graph.

**Worked example.** Use two packages with identically named functions and a caller referencing only one. Compare graph edges with the source. After renaming one function, time how long the obsolete node remains visible. A shared graph answer needs a revision. A teammate working on a different branch may legitimately need different results.

**Scope.** We inspected [README.md](https://github.com/cloudspannerecosystem/spannercg/blob/74ada9f2c3754b084ad21ba70c4278d1cb7e2ecc/README.md) and the corresponding source tree on December 30, 2026. The worked example is a proposed evaluation. We did not run the project or measure performance. Additional documentation — [CHANGELOG.md](https://github.com/cloudspannerecosystem/spannercg/blob/74ada9f2c3754b084ad21ba70c4278d1cb7e2ecc/CHANGELOG.md) and [CONTRIBUTING.md](https://github.com/cloudspannerecosystem/spannercg/blob/74ada9f2c3754b084ad21ba70c4278d1cb7e2ecc/CONTRIBUTING.md).

## Alternatives
Use local references as a control. Split a call chain across repositories and weigh added graph edges against refresh and infrastructure costs.

- **CodeGraph** — evaluate the upstream project for local code exploration.
- **Find References in your editor** — requires less setup for a symbol in the current project.

## Verdict summary
- ✅ **Use:** If agents across teams query the same codebases and someone can maintain the shared index.
- ❌ **Skip:** If you work in one local repository or need compiler verification for a language that lacks it.
