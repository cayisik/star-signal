# git-ai — Server-centric Git for hundreds of coding agents: CAS landing, changeset log, and agent identities

**Repo:** https://github.com/feder-cr/git-ai · **Language:** Go · **License:** MIT (repo claim; license ambiguity exists for bundled Git/GitLab-derived code)

## What does it do?
Classic Git was designed for humans who work for hours and make a single push; when thousands of short-lived agents write to the same branch, clones, merge queues, and client-side history walks become bottlenecks. git-ai is an open-source implementation of Anthropic's published **Scion** design: clients fetch only what they need (`graft clone`/`graft sparse`), history/blame/search run on the server, changes are "landed" via **compare-and-swap** instead of a merge queue, and every accepted update is written to a changeset log. Repository state lives in SQLite (single-node) or PostgreSQL + object storage; server nodes act as caches. Conflicts can be resolved by an LLM of your choice, a deterministic tool, or neither; a model's resolution only lands automatically if `verify.command` passes.

**Repository layout.** Of 3180 files in the [inspected Git tree](https://github.com/feder-cr/git-ai/tree/a17ad0f7f489ddcfd08c0ecde7e4bd975cb2c2b6), 18 sit at the root. Leading directories by file count include `internal/` (2319), `tools/` (263) and `doc/` (156). The most frequent extensions under `internal/` account for 2216 `.go`, 18 `.txt` and 6 `.sig` files. 1394 source files match test naming patterns, including [testhelper_test.go](https://github.com/feder-cr/git-ai/blob/a17ad0f7f489ddcfd08c0ecde7e4bd975cb2c2b6/testhelper_test.go) and [packed_binaries_test.go](https://github.com/feder-cr/git-ai/blob/a17ad0f7f489ddcfd08c0ecde7e4bd975cb2c2b6/packed_binaries_test.go). This counts files, not test cases or coverage. There is one GitHub Actions definition. See [.github/workflows/ci.yml](https://github.com/feder-cr/git-ai/blob/a17ad0f7f489ddcfd08c0ecde7e4bd975cb2c2b6/.github/workflows/ci.yml) for triggers and runner environments.

## Use cases
- Code generation/CI platforms where dozens of agents work in parallel on the same branch.
- "Who can do what" policies via per-agent tokens and RPC allowlists.
- Lowering client overhead with server-side blame/history/search.
- A landing pipeline that automatically resolves and verifies conflicting agent changes.
- "Superfan" agents watching the change stream, plus Slack notifications.
- Agent-friendly review with semantic approval rules (comment-only changes can require fewer approvals).

## Pros
- **Ambitious, implemented design:** Scion's core ideas (object service, sparse tree, server-side history, CAS landing, changeset log, DB + object storage) are all concretely implemented.
- **Measured landing performance:** 50 agents / 250 changes, 20% conflict rate: classic 100–106 lands vs. gitai 200; lands/min 264–385 → 1,487–1,944; p99 4.4–5.2 s → 1.9–2.7 s.
- **Safety-focused conflict resolution:** the model's resolution is only a "suggestion"; it won't land unless `verify.command` passes; deterministic rules can also be verified on the same tree.
- **Agent governance:** per-agent tokens, RPC allowlists, branch policies, semantic approval rules.
- **Serious test infrastructure:** unit, e2e, multi-node, crash, and fuzz tests; benchmarks and design docs (PLAN1–8).
- **Vendor-neutral:** the server doesn't call an LLM itself; works with any provider or none.

## Cons
- **License ambiguity (critical):** README says "MIT"; the LICENSE file carries GitLab Inc. copyright and the phrase "MIT except ee/". Open issue #5 notes that bundled Git is GPL-2.0 and cannot be relicensed to MIT; no response yet. Legal review is mandatory for enterprise/commercial use.
- **0.4.0 and interfaces may change:** pre-1.0; protocol/CLI/config are subject to change.
- **Limited scale proof:** all tests ran on a single machine; nodes across separate machines are untested. S3/GCS/Azure buckets are untested (file/in-memory only). GC is off by default.
- **Operational complexity:** Go 1.26, C toolchain, Meson/Ninja, compiling bundled Git; PostgreSQL/object storage/shadow→authoritative migration; cache daemon.
- **Not a 1:1 drop-in for Git:** `graft` CLI and server-centric workflow; integration with existing Git hosting/CI tools requires adaptation.
- **Small team:** 403 commits, 4 contributors; mostly single-maintainer. No large-scale production reference yet.
- **Benchmarks not re-run:** two runs on the 0.3.0 tree; not re-run for 0.4.0.

## Repo health
- **Data as of 2026-12-22:** Stars: **871** · Forks: **95** · Open issues/PRs: **4** · Last commit: **2026-11-05** · Latest release: **v0.4.2** (2026-11-05) · Last push: 2026-11-22 · Archived: no
- Assessment (2026-12-22): **active** — The last push was exactly 2026-11-22, so it stays active on the threshold; however the last commit on the default branch was 2026-11-05 and latest release v0.4.2 (2026-11-05), pace has clearly slowed.

## Best practices
- **Scenario:** Trying it out → **How to use:** Run `examples/graft/quickstart.sh` for a single-machine server + cache + two agents + land flow; explore the `_build/bin/graft` commands.
- **Scenario:** Pre-production → **How to use:** Close the license question (#5) with legal; import in `shadow` mode before switching to `authoritative`; validate with a file bucket before S3/GCS/Azure.
- **Scenario:** Conflict resolution → **How to use:** Define deterministic rules in `resolve.toml`; use LLM resolution only alongside `verify.command`; never auto-merge raw model suggestions.
- **Scenario:** Agent security → **How to use:** Assign per-agent tokens, RPC allowlists, and branch policies; run superfan/Slack integrations under a separate identity.
- **Scenario:** Scale → **How to use:** Reproduce the benchmark (`doc/graft/BENCH.md`) on your own hardware; test multi-node setups separately; keep GC enabled.

**Worked example.** Submit two changes from one base. Verify revalidation after the first lands. Distinguish proposer and final approver in history.

Related source — [Makefile](https://github.com/feder-cr/git-ai/blob/a17ad0f7f489ddcfd08c0ecde7e4bd975cb2c2b6/Makefile).

## Alternatives
- **Classic Git + merge queue (GitHub/GitLab)** — mature and familiar; bottlenecks under high concurrent agent load.
- **Gerrit** — server-centric review/landing; not agent-friendly.
- **Jujutsu (jj)** — modern client-side VCS; different server/agent scaling model.
- **Sapling** — Meta's scaled VCS; comes with its own ecosystem.
- **Scion (Anthropic, closed)** — the source of the design; not publicly available.
- **Pijul / Darcs** — patch-based VCS; not agent infrastructure.

## Verdict summary
- ✅ **Use:** You run dozens or hundreds of agents on the same branch; you want server-centric landing and conflict resolution; you need agent identity/policy management; you can clear the license with legal; you accept early-stage risk.
- ❌ **Skip:** You plan commercial use before the license ambiguity is resolved; drop-in compatibility with existing Git hosting/CI is required; you need multi-node/S3 production proof; you can't absorb operational/setup complexity; you're waiting for a stable 1.0 API.
