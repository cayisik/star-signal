# problems-of-life — A research assistant that separates checked calculations from sourced claims

**Repo:** https://github.com/tinyhumansai/problems-of-life · **Language:** TypeScript · **License:** GPL-3.0

## What does it do?
An agent translates the computable part of a question into a totum program. Its answer separates verified steps, statements from publications and unresolved questions.

## Use cases
- Inspect assumptions behind a physics calculation.
- Search OpenAlex and arXiv for references.

## Pros
- A local notebook keeps evidence alongside references.
- Failed claims are identified by line.

## Cons
- A passing calculation cannot establish that the premises hold.
- External literature searches need network access.

## Repo health
- Last commit: [2026-12-24](https://github.com/tinyhumansai/problems-of-life/commit/c14eb58ac6af5c8176e57530ebecaee4f03b14a7) · Stars: **34** · Forks: 57 · Open issues/PRs: 13 · Latest release: None
- Assessment (2026-12-28): Recently updated. An open report flags compatibility with the pinned totum version.

## Best practices
- **Scenario:** Calculation → **How to use:** Record speed and time units when checking distance at constant speed.
- **Scenario:** Source review → **How to use:** Compare a Sourced claim with the relevant table in the original paper.

## Alternatives
- **Zotero** — reference management.
- **Jupyter** — interactive calculation notebooks.

## Verdict summary
- ✅ **Use:** If you want a record of which research steps were checked.
- ❌ **Skip:** If you expect automatic experimental validation.
