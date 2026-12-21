# arc-task-gen — Evaluation tool that generates original test tasks matching the ARC-AGI-1 distribution

**Repo:** https://github.com/pathwaycom/arc-task-gen · **Language:** Python · **License:** MIT

## What does it do?
ARC-AGI-1's 400-question public evaluation set has ended up in training data via web scraping, making it impossible to tell whether a model's score on this set comes from memorization or genuine rule induction. This repo feeds reference tasks to any OpenAI-compatible LLM API (OpenAI, vLLM, Ollama, LM Studio) to generate *new* ARC tasks matching that set's statistical distribution (grid size, color count, train/test example pair count). Output is `tasks.json` in standard `{"train": [...], "test": [...]}` format, loading straight into existing ARC evaluation tools. It doesn't train models—it only generates an "exam paper the model has never seen" (released by Pathway for the evaluation needs of the BDH-CQ paper).

## Use cases
- Measuring whether your model/prompt scores from genuine rule induction rather than memorization (a private, unpublished exam set)
- Reproducibly comparing prompt/model/fine-tuning runs without overfitting to the public 400 tasks
- Data augmentation or model-behavior research with large numbers of synthetic tasks matching ARC-AGI-1's distribution
- Generating a more tightly matched ("stratified") set with `generate_tasks_stratified.py` by conditioning each task on a real eval question/category/transformation mechanic
- Feeding a custom test set into your own evaluation harness expecting the ARC format

## Pros
- Measurable matching: in a 400-task `gpt-5.6` run, mean input area was 224.70 vs. 226.92, mean rows 13.19 vs. 13.23, tasks with ≥4 pairs 34.8% vs. 34.2% — the distribution is genuinely close
- Semantic duplicate filters: the model writes the rule for each task, and embedding similarity triggers regeneration for duplicates among generated tasks (threshold 0.80) and tasks too similar to real eval questions (threshold 0.92)
- MIT license, small and readable codebase (5 Python scripts + `pixi` environment); also runs with local OpenAI-compatible models (vLLM/Ollama)
- Generated sets are intentionally not committed to the repo; the README explains the "publish it and it's burned" rationale clearly—proper stance on keeping sets private
- Honestly documents limitations (`instructions.md` Caveats): solvability isn't programmatically verified, duplicate detection depends on how the model phrases things, and task IDs leak the rule
- Supports human inspection with visualization (`visualize_tasks.py`) and two-stage labeling (`describe_eval_tasks.py`, `label_eval_tasks.py`)

## Cons
- Generation quality depends entirely on your LLM + embedding model: it has to satisfy structured JSON + 5 numeric constraints simultaneously; incurs API fees and parse-error retry costs (758 calls and 27 parse errors across 400 tasks)
- "Close distribution ≠ same difficulty": the README's measurement covers only surface statistics (area, rows/cols, colors, pair counts). It doesn't guarantee semantic/deep rule distribution or solvability—in a blind manual check of 20 tasks, 19 were found solvable (1 was not); external reviews also flag the lack of validation/CI/tests
- Serious community objection (open issue #1): 375 of ARC-AGI-1's 400 eval questions already exist in the ARC-AGI-2 training set under D4/symmetry transforms, risking the premise of an "uncontaminated set"; meanwhile newly generated tasks can also leak online over time
- Maintenance looks stalled: last commit 2026-08-11 (months have passed), zero releases, 3 open issues unanswered
- Default setup requires an API key + separate expensive prep steps like `describe_eval_tasks.py`; skipping that step disables the "similarity to real questions" filter with a warning
- Evaluating outputs (running and scoring a model on this set) is deliberately out of scope; you must supply the harness
- Some fields such as `--mechanics`/categories are in English; since it's a small tool, you need to run your own tests on newer models/endpoints as APIs change

## Repo health
- Last commit: 2026-08-11 · Stars: **10,760** · Forks: 78 · Open issues: 3 · Latest release: none (no releases published) · Created: 2026-08-04 · License: MIT · Status: unarchived
- Assessment: **stalled** — commits stopped ~1 week after opening; high star count (10.7K) largely comes from interest around the BDH-CQ announcement, with unanswered open issues and no active maintenance signals.

## Best practices
- **Measure parameters first:** Run `python describe_eval_tasks.py` (~5 min) and `python label_eval_tasks.py` once to warm the cache; otherwise the similarity filter against real eval questions is disabled with a warning.
- **Generate a small pilot set:** Test with `python generate_tasks.py --n 32`, inspect the distribution comparison and retry/parse history in `sanity_check.json`; try a strong model instead of `gpt-5.6` or a lower-cost endpoint. Also check the stratified plan with `--dry-run-plan`.
- **Keep new tasks secret:** Do not add `data/generations/` to a repo/archive; because task IDs (like `diagonal_corner_echo`) in `tasks.json` leak the rule, renumber or anonymize IDs before human inspection.
- **Verify solvability with humans:** Manually solve at least 20–30 tasks per batch using `separated/` or `visualize_tasks.py`; if the unsolvable rate is high, swap models or tighten filters/strategies. Don't skip this step—the README explicitly warns about it.
- **Recompute distribution fit on your own data:** Alongside area/rows/columns, report metrics like color count and test-pair = 1 ratio (in `sanity_check.json`); check the median as well as the mean.

## Alternatives
- **fchollet/ARC-AGI original set** — no need for this repo if you only want the standard reference set (and accept the contamination risk)
- **ARC-AGI-2 / new ARC Prize sets** — if you want a static, officially difficulty-graded new benchmark
- **Writing your own augmentation/filter pipeline over the ARC-AGI-1 public training set** — if you don't want LLM costs and geometric transforms plus uniqueness proofs suffice
- **arc-agi-gym / program-generation research codebases** — if you want rule-based task generation with programmatic verification (this repo relies on LLMs and performs no verification)
- **Fixed evaluation sets in your own eval harness** — if a standard, maintained set suffices instead of a new synthetic set

## Verdict summary
- ✅ **Use:** You want to distinguish whether a model's ARC-AGI-1 score relies on memorization, you have budget for an OpenAI-compatible model/LLM, you're willing to spot-check outputs with humans and keep the set private, and you already have an evaluation harness using the standard ARC format.
- ❌ **Skip:** You're looking for a regularly maintained project with releases, tests, and CI; a fully programmatically verified synthetic set (with solvability proven for every task) is mandatory; you don't want LLM API costs/dependencies; or a one-off static benchmark set already meets your needs.
