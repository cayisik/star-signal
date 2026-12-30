# Grove — an AI workspace that learns from corrections and versions tool instructions

**Repo:** https://github.com/charles-grove/grove · **Language:** TypeScript · **License:** MIT

## What does it do?
Grove turns corrections into examples and rewrites a tool’s instructions. It keeps the new version only when it outperforms the previous one on held-out examples.

Trace call, stream and runTool in the client engine and openDb on the server. Streaming a reply, invoking a tool and persisting an edit are distinct stages. Identify the last successful one when reporting a failure. Relevant files — [lib/engine.ts](https://github.com/charles-grove/grove/blob/955e48fa957c782dba23b58ce388c95695663fc1/lib/engine.ts) and [server/db.js](https://github.com/charles-grove/grove/blob/955e48fa957c782dba23b58ce388c95695663fc1/server/db.js).

**Setup.** See [package.json](https://github.com/charles-grove/grove/blob/955e48fa957c782dba23b58ce388c95695663fc1/package.json) for the declared environment. The dependency list includes `@anthropic-ai/sdk`, `@fontsource-variable/source-serif-4`, `@modelcontextprotocol/sdk`, `dompurify` and `marked`. Package scripts include `test`, `dev`, `build` and `test:ui`. Inspect what these names invoke before testing a local change.

**Repository layout.** Of 136 files in the [inspected Git tree](https://github.com/charles-grove/grove/tree/955e48fa957c782dba23b58ce388c95695663fc1), 9 sit at the root. Leading directories by file count include `public/` (50), `components/` (16) and `server/` (12). The most frequent extensions under `public/` account for 24 `.svg`, 19 `.webp` and 5 `.png` files. 13 source files match test naming patterns, including [test/ui.mjs](https://github.com/charles-grove/grove/blob/955e48fa957c782dba23b58ce388c95695663fc1/test/ui.mjs) and [test/ui2.mjs](https://github.com/charles-grove/grove/blob/955e48fa957c782dba23b58ce388c95695663fc1/test/ui2.mjs). This counts files, not test cases or coverage.

Before hosting for a team, compare personal and shared instructions. A correction made for one customer may be inappropriate for every other conversation.

Keep a counterexample alongside a correction to show when a new formatting rule should not apply.

## Use cases
- Refine recurring customer replies.
- Simplify a letter.
- Answer questions with citations from a document.
- Verify a record of an accepted answer.

## Pros
- You can inspect and roll back instruction versions.
- Shows the relevant source passage.
- Requests approval for changes outside the chat.
- Acceptance receipts can be verified independently.

## Cons
- Local setup requires Node.js 22 or newer.
- Claude API use can incur charges.
- Few examples make new versions harder to evaluate.
- An acceptance receipt cannot guarantee factual accuracy.

## Repo health
- **Data as of 2026-12-28:** Stars: **115** · Forks: **0** · Open issues/PRs: **0** · Last commit: [2026-12-28](https://github.com/david-pigent/self-improving-ai-tools/commit/955e48fa957c782dba23b58ce388c95695663fc1) · Latest release: none · Last push: 2026-12-28 · Archived: no · [GitHub](https://github.com/charles-grove/grove)
- Assessment (2026-12-27): active with no GitHub release yet. Pin a commit for installation.

**Development history.** The [10 commits examined on the default branch](https://github.com/charles-grove/grove/commits/955e48fa957c782dba23b58ce388c95695663fc1/) span 2 distinct dates from 2026-12-23 through 2026-12-28. Of these, 0 have multiple parents. These dates describe Git history. Check your release tag to determine which changes made it into a distributed build.

- [2026-12-28 · 955e48f](https://github.com/charles-grove/grove/commit/955e48fa957c782dba23b58ce388c95695663fc1) — 1 additions and 3 deletions across 1 file. Files touched — `README.md`.

- [2026-12-23 · d59df59](https://github.com/charles-grove/grove/commit/d59df59aaad674f974e0a2be6b8bf76bef751c9f) — 3 additions and 1 deletions across 1 file. Files touched — `README.md`.

- [2026-12-23 · 85134d2](https://github.com/charles-grove/grove/commit/85134d2fcb03e91af7d73249961577c5bede4f8f) — 0 additions and 0 deletions across 1 file. Files touched — `public/logo-x.png`.

## Best practices

**Tracing the basis of an answer**

Keep one known-good example from the previous instruction whenever Grove records a new lesson. Choose an invariant fact, an opinion open to interpretation and a claim absent from the source. Expect exactness for the first, understandable reasoning for the second and acknowledgement of missing information for the third. A single score can overvalue fluent writing.

A receipt can establish which answer was recorded and when. It cannot make an erroneous date correct. Retain later-disputed examples alongside accepted ones. Compare instruction revisions on unseen cases to expose changes that merely reproduce an old answer.

- **Scenario:** Tone → **How to use:** Correct a recurring mistake and compare the new instruction with its predecessor.
- **Scenario:** Document question → **How to use:** Compare the citation with the original paragraph before sharing the answer.
- **Scenario:** Regression → **How to use:** Restore the previous instructions if the new version fails an earlier example.

**Worked example.** Ask for the product code on the first line of a support reply. After correcting the draft, prepare a second request with a different code. Correct placement of the new value suggests transfer of the formatting rule. Repeating the first code signals confusion between rule and example. Revisit the earlier instruction version with the second request to isolate the behavioral change.

**Scope.** We inspected [README.md](https://github.com/charles-grove/grove/blob/955e48fa957c782dba23b58ce388c95695663fc1/README.md) and the corresponding source tree on December 30, 2026. The worked example is a proposed evaluation. We did not run the project or measure performance.

## Alternatives
Document search can suffice for reference questions. With changing instructions, an external promptfoo evaluation set can catch regressions after Grove corrections.

- **AnythingLLM** — when document chat is the priority.
- **promptfoo** — for comparing prompts in automated tests.

## Verdict summary
- ✅ **Use:** If you want to track how corrections change tool instructions for recurring tasks.
- ❌ **Skip:** If you need fully offline Claude access or guaranteed factual accuracy.
