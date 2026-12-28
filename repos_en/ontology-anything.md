# ontology-anything — Build traceable knowledge graphs from documents

**Repo:** https://github.com/gogoymh/ontology-anything · **Language:** Rust · **License:** Apache-2.0

## What does it do?
This Rust service maps people, organizations and other entities to a schema and connects them. It can read structured inputs offline and call a language model for more complex material.

## Use cases
- Map roles from a team spreadsheet.
- Combine chats and calendar entries.
- Locate the passage supporting a relationship.

## Pros
- Preserves provenance for each finding.
- Can infer a schema from CSV columns or use supplied YAML.
- Mermaid, JSON-LD and Neo4j outputs serve different workflows.

## Cons
- In project tests, English relation F1 was 0.620 versus 0.889 for entities.
- A claim can appear in a source and still be false.
- External models require a cost and data-sharing review.
- Persistent queries require separate graph storage.

## Repo health
- **Data as of 2026-12-28:** Stars: **1,948** · Forks: **217** · Open issues/PRs: **5** · Last commit: [2026-12-28](https://github.com/gogoymh/ontology-anything/commit/cebf3b5ef81552807b9db7a55de7bc97ef8e8197) · Latest release: [v0.2.0](https://github.com/gogoymh/ontology-anything/releases/tag/v0.2.0) (2026-12-28) · Last push: 2026-12-28 · Archived: no · [GitHub](https://github.com/gogoymh/ontology-anything)
- Assessment (2026-12-28): Active. Record your build as changes have landed since v0.1.0.

## Best practices
- **Scenario:** First trial → **How to use:** Process team.csv offline and compare inferred types with the YAML schema.
- **Scenario:** Merging → **How to use:** Inspect Mermaid output for two namesakes collapsing into one node.
- **Scenario:** Quality review → **How to use:** Sample ten relations and verify subject and object direction against the source.

## Alternatives
- **OpenRefine** — for manually normalizing table values.
- **Neo4j** — for storing an existing graph and querying it with Cypher.

## Verdict summary
- ✅ **Use:** If you need a shared schema across documents and traceable links.
- ❌ **Skip:** If you expect exhaustive relationship extraction without review.
