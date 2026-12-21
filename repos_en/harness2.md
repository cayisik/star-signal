# Harness² (harness2) — Google Research framework that recursively optimizes an agent harness while keeping model weights frozen

**Repo:** https://github.com/google-research/harness2 · **Language:** Python · **License:** Apache-2.0

## What does it do?
Treats the system surrounding an agent (system prompt, guardrails, memory, tool guidance, subagents, skills, scripts, plugins) as a "harness" and iteratively self-improves that harness for the task without touching model weights. It uses two-level recursion: at the task level, **Propose–Probe–Compose** tests candidate edits and composes a new harness from behavioral diffs; at the harnessing level, lessons from each task are distilled into a persistent "improvement harness." Supports three occupational benchmarks (JobBench, LAB, WorkBuddy-Bench), two executors (OpenCode by default, Codex), and parallel or sequential recursion.

## Use cases
- Measurably improving an agent harness (prompts, tool guidance, memory, skills, subagents).
- Running harness experiments on JobBench (occupational tasks), LAB (legal), and WorkBuddy (office/web/code).
- Measuring how much an existing harness gains on a new model (GLM-5, Gemini 3.5 Flash).
- Comparing OpenCode and Codex executors on identical tasks.
- Research: optimizing agent systems via comparative evidence without ground truth (an extension of the DSPy/GEPA lineage).
- Tuning an enterprise agent workspace (your own OpenCode/Codex-based workflow) with Harness².

## Pros
- **Novel methodology:** Two-level recursion; learns from behavioral contrast at the task level without requiring ground-truth feedback, while keeping model weights frozen.
- **Measurable gains:** In a single step, +11.5 points on WorkBuddy-Bench, +4.5 on JobBench, and +11.8 points in LAB partial pass rate; gains continue as `k` increases.
- **Plug-and-play:** 8 editable components, `--mode parallel|sequential`, Codex via `--substrate cx`, and per-benchmark setup.
- **Low entry barrier:** `harness2-demo` is deterministic and **requires no model credentials**, letting you verify setup risk-free.
- **Engineering polish:** 16 test files, typed CLI (`harness2`, `-judge`, `-report`, `-setup`, `-check`, `-demo`, `-bridge`), resume support, and a `SCRUB_ENV` mechanism that prevents leaking tokens to agents.
- **Transparency:** The README explicitly warns that benchmark answers may exist online and require network restrictions; backed by an arXiv paper, website, and benchmark guides.
- **Apache-2.0 + Google Research:** 22.7k stars, 2.3k forks, 11 contributors.

## Cons
- **Early research code:** v0.1.0, **21 commits** total, no tags/releases, no CI (no `.github`); 11 contributors. Too young to use as production infrastructure.
- **Community backlog:** **113 open PRs**, 38 open issues, only 17 merged PRs—review capacity falls well short of demand.
- **Linux required:** `pyproject` is POSIX-only; Windows is not officially supported (community attempts it with a flock shim).
- **Heavy setup:** Python 3.12/3.13 + uv, Node 20+, Google Cloud CLI, Docker (WorkBuddy), Pandoc + Poppler (LAB), a separate `.venv` per benchmark, and a Bun download under `dependencies/`.
- **Cost and duration:** Model-backed runs bill Vertex AI; `k` compounds at every step, and the judge runs separately. No offline/free evaluation.
- **Benchmark licenses:** WorkBuddy-Bench carries a custom Tencent license with a **regional restriction**; LAB/JobBench follow upstream licenses. Legal review is mandatory for commercial use.
- **Evaluation contamination risk:** Executor network access is unrestricted and the Codex sandbox is disabled; rubrics may be online—without configured network restrictions, scores inflate.
- **Broken quickstart:** The README's `harness2-demo --output runs/demo --k 2` command crashes with `agg: StopIteration` (issue #185, November 5, 2026); `k=1` works.
- **Not an official product:** Not an officially supported Google product, outside the vulnerability reward program, and comes with no maintenance guarantee.
- **Measurement drift:** Changing the judge model changes results; comparisons are invalid unless `--k`, `--mode`, seed, subset, and executor are held constant.

## Repo health
- **Live (2026-12-03):** Stars: **26,593** · Forks: **2,651** · Open issues/PRs: **200** · Last push: 2026-11-02 · Latest release: none
- Last commit: **November 2, 2026** · Stars: **22,716** · Forks: 2,262 · Open issues: **38** (151 including PRs) · Open PRs: **113**
- Latest release: **none (v0.1.0)** · 21 commits · 11 contributors · Created October 6, 2026, first commit October 8 · ~7.1 MB
- Assessment: **active but early research code** — regular commits, no releases or CI; PR/issue backlog exceeds maintenance capacity.

## Best practices
- **Scenario:** Verifying installation → **How to use:** Run `uv venv --python 3.12 .venv && uv pip install -e '.[render]'`, then `harness2-demo --k 1` (k=2 is currently broken due to #185); the demo needs no credentials.
- **Scenario:** Benchmark run → **How to use:** On Linux, run `harness2-setup lab` (or `jb`/`wb`), verify credentials and dependencies with `harness2-check --bench lab`; keep your first run small with `--dry-run` and `--max-tasks 1`.
- **Scenario:** Cost control → **How to use:** Pick a small domain, start with `--k 1`, and scale up as you see gains; keep benchmark, executor, subset, `--k`, `--mode`, and seed identical across run/judge/report commands; use a separate `HARNESS2_RUNS_DIR` per configuration.
- **Scenario:** Evaluation integrity → **How to use:** Restrict executor network access before running (`docs/EXPERIMENTS.md#web-access`); otherwise accessing benchmark answers will inflate scores.
- **Scenario:** WorkBuddy-Bench → **How to use:** Do not download data before reading the Tencent license and regional restriction; install a single subset with `--subset office|web|code`.
- **Scenario:** Codex executor → **How to use:** Start the `harness2-bridge` (LiteLLM + ADC) server in a separate session and pass `--substrate cx`; use an isolated machine for untrusted tasks since Codex's sandbox is disabled.
- **Scenario:** Reproducibility → **How to use:** Pin the judge model, record upstream revisions and `dependencies/ASSETS.json` hashes; if the judge returns 429, re-run `harness2-judge` later.

## Alternatives
- **DSPy** — prompt/program optimization; works with ground truth, single-layer. A narrower, feedback-dependent counterpart to Harness².
- **GEPA** — reflective prompt evolution; similar philosophy, doesn't cover the full harness.
- **TextGrad** — optimization via textual "gradients"; research-focused.
- **OpenHands / SWE-agent / mini-swe-agent** — agent execution environments; no harness optimization, tuned manually.
- **OpenAI Agents SDK / Claude Agent SDK** — for building your own harness; no built-in optimization loop.
- **LangGraph / AutoGen** — multi-agent orchestration; measurement and optimization layers are separate.
- **Inspect / Promptfoo / lm-evaluation-harness** — evaluation frameworks; don't optimize, can be paired with Harness².

## Verdict summary
- ✅ **Use it:** If you want to improve an agent harness at a research/experimental level; have Linux + Vertex AI + benchmark budget; plan to measure on JobBench/LAB/WorkBuddy; or are considering tuning your own OpenCode/Codex-based workflow.
- ❌ **Skip it:** If you expect release and maintenance guarantees (v0.1.0, 21 commits, 113 open PRs); aren't on Linux; can't absorb API costs and judge quotas; are blocked by the WorkBuddy license/regional restriction; expect quick setup and a stable demo; or need official Google support.
