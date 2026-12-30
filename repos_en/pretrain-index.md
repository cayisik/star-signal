# pretrain-index — A source-linked index of model pretraining techniques

**Repo:** https://github.com/Sudhendra/pretrain-index · **Language:** TypeScript · **License:** CC0-1.0 (knowledge base and earlier code); new code contributions MIT

## What does it do?
Each Markdown entry collects settings, implementation notes and short trial suggestions for a technique. A graph connects related methods.

## Use cases
- Survey literature
- Compare hardware requirements
- Plan experiments
- Retrieve references through an agent

## Pros
- Files work offline
- Highlights paper versus code differences
- Offers REST and MCP
- Suggests short tests

## Cons
- No training infrastructure
- Short tests cannot establish scaling behavior
- External licenses vary
- Repository description and README disagree on entry counts

## Repo health
- **Data as of 2026-12-28:** Stars: **1,829** · Forks: **477** · Open issues/PRs: **3** · Last commit: [2026-12-27](https://github.com/Sudhendra/pretrain-index/commit/65f14630a3ca59c74cc6aae86ad7bdd842f4da38) · Latest release: [v0.7.1](https://github.com/Sudhendra/pretrain-index/releases/tag/v0.7.1) (2026-12-23) · Last push: 2026-12-27 · Archived: no · [GitHub](https://github.com/Sudhendra/pretrain-index)
- Assessment (2026-12-28): Active, content may change beyond v0.7.1.

## Best practices
- **Scenario:** Reproducibility → **How to use:** Record the index commit.
- **Scenario:** Method selection → **How to use:** Check settings against the original paper.
- **Scenario:** Pilot → **How to use:** Measure memory over 100 steps.

## Alternatives
- Zotero — personal bibliographies
- Megatron-LM — running training jobs

## Verdict summary
- ✅ **Use:** You need a sourced shortlist for a pretraining experiment.
- ❌ **Skip:** You expect a ready-to-run training system.
