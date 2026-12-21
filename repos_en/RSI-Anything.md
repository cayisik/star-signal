# RSI-Anything — Domain-agnostic agent framework that recursively self-improves through world model predictions

**Repo:** https://github.com/Gen-Verse/RSI-Anything · **Language:** Python (HTML leads in repo stats; bulk is in docs/figures) · **License:** Apache-2.0

## What does it do?
A framework that lets code generate a candidate solution, a "world model" (JEPA-Anything) predict the outcomes of those candidates, and real feedback select the best one. The policy and world model are updated using the selected outcomes; this loop (propose → predict → select → evaluate → learn → retain) repeats across different domains such as code repair, GUI interaction, lab planning, reaction optimization, and immunology. In short, it is a concrete, working code implementation of the idea of an "agent that improves slightly on every iteration through trial and error."

## Use cases
- Code repair research: prediction-guided candidate selection on CodeContests, APPS, and LiveCodeBench
- GUI/computer-use agents: MiniWoB++ and OSWorld experiments
- Laboratory protocol planning (LabHorizon F200) and chemical reaction condition optimization (Suzuki)
- Hypothesis generation in scientific agent workflows (immunology application)
- Reference implementation for recursive self-improvement (RSI) and world model research
- Porting the same loop to a new domain by writing a "domain adapter" (a security/CTF proposal is discussed in issue #2)

## Pros
- Unusually rigorous for a research repo: SHA256-verified asset manifest, versioned release (`assets-v1`), CI workflows, 124+ tests, smoke configs
- Ambitious and diverse results: 96.15% vs. 82.16% Bayesian optimization in reaction optimization; 21.80% → 46.01% over 5 iterations in lab planning
- A single shared loop (propose→predict→select→evaluate→learn→retain) adapted to 5 different domains; extensible adapter architecture
- Apache-2.0 — open for commercial use, with models/checkpoints and datasets published on Hugging Face
- CLI workflow (`rsi plan/run/status/report`) supports resume and smoke tests; `--inputs recorded` enables partial verification without heavy training
- Very active: repo opened on October 8, 2026, ~26 commits in ~1 week, PRs merged quickly, issues receiving responses

## Cons
- Very new (October 2026) and developed by a single group (Gen-Verse / PhAI Labs); no independent verification/replication yet
- High hardware bar: reproduction experiments are packaged for 8× A800-class GPUs; issue #5 reports that `recorded` evaluation crashes on an RTX 4070 due to bf16 rounding differences — meaning the "same code, different GPU, different result" risk is real
- The "recursive self-improvement" claim is disputed: in issue #3, the community notes that the coder is kept frozen in code repair and there is no optimizer update during evaluation, asking whether this looks more like feedback-guided refinement than true RSI — no clear answer yet
- Tedious setup: pinned to Python 3.10, separate venv per task (`.venv-code-repair`, `.venv-gui`), ~6.2 GB (evaluate) or ~21.4 GB (full) base model downloads, Linux-centric workflow
- No PyPI package; the only release is an asset archive (experimental checkpoints), not code; some domains like the immunology application cannot be reproduced as code
- Star count (735) reflects the popularity of the arXiv paper rather than code adoption; no proof of maturity for production use

## Repo health
- **Live (2026-12-03):** Stars: **1,226** · Forks: **129** · Open issues/PRs: **4** · Last push: 2026-10-13 · Latest release: **assets-v1** (2026-10-10)
- Last commit: Oct 13, 2026 (2 days ago) · Stars: 735 · Open issues: 4 · Latest release: `assets-v1` (Oct 10, 2026, "Code repair reproduction assets v1")
- Assessment: **active** — weekly commit pace, fast PR/issue responses; however, the project is only 1 week old, so it is too early to tell whether this is sustained momentum or an initial burst

## Best practices
- **Scenario:** Deeply understanding the paper → **How to use:** Read GitHub + arXiv 2610.13912 first, then check `docs/benchmarks.md` for metric definitions and `docs/reproduction.en.md` for A800 hardware caveats; keep in mind upfront that `recorded` mode is sensitive to GPU architecture.
- **Scenario:** Verifying code repair results → **How to use:** Download the ~64 MB evaluation archive with `rsi assets code_repair --profile evaluate` and run `python tasks/code_repair/reproduce.py evaluate --inputs recorded`; there is no need to rerun the full training pipeline. Do not skip SHA256 verification with `--verify`.
- **Scenario:** Lightest trial (macOS/laptop) → **How to use:** Run a browser smoke run with `configs/gui/smoke.json` + Playwright Chromium; this is the easiest way to get familiar with the framework without a GPU.
- **Scenario:** Porting to a new domain (e.g., security, data analysis) → **How to use:** Follow the stage interfaces in `docs/workflow.md` and use an existing adapter (e.g., `tasks/reaction_optimization`) as a template; produce evidence in smoke/evaluate mode first, then target full-loop numbers.
- **Scenario:** Reaction/chemistry optimization → **How to use:** Map `tasks/reaction_optimization/infer.py` to your own experimental setup's condition space; design comparative experiments against Bayesian optimization under the same experiment budget.

## Alternatives
- **JEPA-Anything** — use this if you only want the predictive world model infrastructure without the full RSI loop
- **ScienceBuddy / other Gen-Verse repos** — if you are looking for a more compact self-improvement workflow focused on scientific agents
- **RLAnything / classic RL agents** — if you prefer reward-based RL over a world model for GUI tasks (compared in the paper, where RSI-Anything comes out ahead)
- **DSPy / GEPA / OpenEvolve-style tools** — if you want to improve prompts and programs through evolutionary/automated optimization without a world model
- **ReasonFlux-Coder / Qwen2.5-Coder + test-driven best-of-n** — if you only need code repair, the full framework is unnecessary overhead

## Verdict summary
- ✅ **Use:** You are researching RSI, world models, and prediction-guided agents; want to reproduce the paper; want to write a domain adapter to test the same loop in your own field; or are designing scientific optimization loops with expensive feedback (chemistry, laboratory workflows).
- ❌ **Skip:** You want to embed it directly into a production system (1-week-old project, no external validation); plan to run full experiments (code repair training) without A800-class GPUs; are simply looking for a mature, battle-tested agent framework (such as LangGraph); or are an evaluator waiting for independent proof of the "RSI claim".
