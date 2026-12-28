# Grove — an AI workspace that learns from corrections and versions tool instructions

**Repo:** https://github.com/charles-grove/grove · **Language:** TypeScript · **License:** MIT

## What does it do?
Grove turns corrections into examples and rewrites a tool’s instructions. It keeps the new version only when it outperforms the previous one on held-out examples.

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

## Best practices
- **Scenario:** Tone → **How to use:** Correct a recurring mistake and compare the new instruction with its predecessor.
- **Scenario:** Document question → **How to use:** Compare the citation with the original paragraph before sharing the answer.
- **Scenario:** Regression → **How to use:** Restore the previous instructions if the new version fails an earlier example.

## Alternatives
- **AnythingLLM** — when document chat is the priority.
- **promptfoo** — for comparing prompts in automated tests.

## Verdict summary
- ✅ **Use:** If you want to track how corrections change tool instructions for recurring tasks.
- ❌ **Skip:** If you need fully offline Claude access or guaranteed factual accuracy.
