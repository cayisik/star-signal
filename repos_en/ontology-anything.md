# ontology-anything — Build traceable knowledge graphs from documents

**Repo:** https://github.com/gogoymh/ontology-anything · **Language:** Rust · **License:** Apache-2.0

## What does it do?
Ontology Anything is a Rust service that extracts entities and the relations between them from documents, tables, code, images, audio and video. It links every fact, such as "Ayşe works at this company", to its source by page, line or time. It reads structured files without a model and sends prose and media to a language model. Results can go to Neo4j, JSON-LD, Mermaid and other formats.

In a knowledge graph, points represent things such as people, products or events, and lines show how they connect. The tool keeps three choices separate: which file to read, how to find relations and how to save results. You can therefore run one document with a cheap model, then compare a stronger one.

A calendar, contact and chat example finds links without a model. Scanned pages, audio or free text may need one; do not assume `--offline` can do the same for every file.

## Use cases
- Extract networks of people, organizations and projects from documents.
- Join tables, calendars and chats in one graph.
- Give a RAG system facts with known sources.
- Map function calls in code files.
- Collect data according to a ready schema.
- Find shared organizations and people across open data files.
- Build a small archive that traces research claims back to a source line.
- Compare responsibilities added between old and new contract text as relations.

## Pros
- **A source is required:** a fact from the model is set aside if its quote is not found in the document.
- **An offline path:** CSV, JSON, code, calendars and chats can be processed without a key.
- **Open measurements:** the 200-document test and model answers are in the repo, so scores can be recalculated.
- **Replaceable parts:** input, method, model and output are chosen separately.
- **Local model support** and the Apache 2.0 license.
- **Page and line evidence moves with results:** instead of only a neat graph, you can return to where a connection appeared.
- **It does not depend on sister projects:** it works alone as the first of a trilogy, without requiring two other experimental tools.
- **Test data can be used again:** saved model answers let you rerun score calculations without a key.
- **File type is not chosen only by extension:** the reader also checks content, helping with wrongly named documents.
- **Output follows its reader:** use Mermaid for people, Neo4j for a database or JSON-LD to share context. The same extraction need not be written again for another team.

## Cons
- **Relations are the weak link:** English scores 0.889 for entities but 0.620 for relations, so many links may be missed or wrong.
- **Sourced does not mean true:** a false sentence in a document enters the graph with its evidence.
- **Turkish performance is unknown:** the README's main table gives English and Korean scores.
- **Server security is unfinished:** local binding and an optional access token wait in PR #2.
- **Not a permanent database:** querying the graph needs a separate store such as Neo4j.
- **Video needs ffmpeg,** and advanced text needs a model and budget.
- **The zero unsupported claims result needs care:** finding 2,757 items in a source does not prove every interpretation or relation type is right.
- **People and organization names need joining:** two people with one name, abbreviations or old titles may become one point.
- **Audio and video have a privacy risk:** remote models may receive the recording, so do not submit a full folder without review.
- **Long documents may lose context in parts:** if an entity appears on page one and its relation on page thirty, links may be missing; do not rely on an overall score.

## Repo health
- **Data as of 2026-12-30:** Stars: **1,976** · Forks: **220** · Open issues/PRs: **4** · Last commit: [2026-12-28](https://github.com/gogoymh/ontology-anything/commit/cebf3b5ef81552807b9db7a55de7bc97ef8e8197) · Latest release: [v0.2.0](https://github.com/gogoymh/ontology-anything/releases/tag/v0.2.0) (2026-12-28) · Last push: 2026-12-28 · Archived: no · [GitHub](https://github.com/gogoymh/ontology-anything)
- Assessment (2026-12-30): **young, moderate pace** — opened on December 6, 2026, version 0.2.0. A security improvement is waiting. The documentation was reviewed; no extraction was run.

## Best practices
- **Scenario:** First try → **How to use:** Run the `team.csv` example with `--offline` and check the resulting schema by hand.
- **Scenario:** Turkish documents → **How to use:** Prepare a ten-page sample with known answers and count entity and relation errors separately.
- **Scenario:** Merging → **How to use:** See whether two people with the same name become one node and add a unique ID field.
- **Scenario:** Server → **How to use:** Until PR #2 is merged, run it only on a local network behind a proxy that checks identity.
- **Scenario:** Choosing a schema → **How to use:** Do not start with ten types. Use person, organization and event, and write which unique ID each receives.
- **Scenario:** Quality check → **How to use:** Inspect 30 random entities and 30 relations separately. Check direction and date as well as whether a source sentence exists.
- **Scenario:** New document → **How to use:** Do not overwrite the old graph. Keep the same fact with old and new versions, then report removed relations.
- **Scenario:** Personal data → **How to use:** Check whether phone, identity numbers or private addresses are needed before sending a file. Unnecessary graph data becomes harder to remove later.
- **Scenario:** Search trial → **How to use:** Ask ten questions through plain document search and the graph. If accuracy does not improve, do not keep the graph only because it looks advanced.
- **Scenario:** Maintenance → **How to use:** Keep a human approval list for bad links and decide which manual corrections survive when the document is processed again.

## Alternatives
- **OpenRefine** — If you want to clean messy tables under human control.
- **Neo4j** — If you will store and query relations you already have.
- **WeKnora** — If you want a more complete app for asking questions of documents.
- **LlamaIndex** — If you will assemble an app that talks to documents in Python.
- **Microsoft GraphRAG** — If you want relation summaries across documents for questions and answers.

## Verdict summary
- ✅ **Use:** If you want to gather different documents in one graph and see the source of every fact.
- ❌ **Skip:** If you expect complete relations without human checks, proven Turkish performance, or a ready knowledge portal.
