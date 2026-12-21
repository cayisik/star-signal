# kev — Qwen-based open-source decision model family you can run and fine-tune locally

**Repo:** https://github.com/jaredpalmer/kev · **Language:** Python · **License:** Apache-2.0

## What does it do?
Kev is a small family of "decision models" that reads a piece of text (support ticket, contract, email, GitHub issue) and typed questions about it (yes/no `noul`, multiple-choice `choice`, scoring `score`) in a single pass and returns a calibrated probability for each answer; it does not generate text, only distributions over the options you supply. It comes in four sizes—0.8B, 4B, 9B, and 27B—built on a Qwen3.5/3.8 base with a LoRA adapter + a small "pointer head", and exposes a server (`/v1/systemone`) compatible with TypeSafe's Jev/System One API—you can switch existing Jev client code to Kev in a single line. Weights are Apache-2.0 on Hugging Face and run with one command on a local GPU, Apple Silicon (MLX), or Modal.

## Use cases
- Routing support tickets to departments, scoring urgency/anger, and making "escalate to human?" decisions (the README example covers this exact scenario)
- Rule-based extraction from contracts and long documents (up to 65k tokens with 27B): whether a clause is present, which party is right, what the risk level is
- Moving a Jev-dependent production pipeline to your own server: since it is API-compatible, changing `base_url` is enough and data never leaves your environment
- Fine-tuning on domain-specific labels (support categories, your own language, your own policy rules) and deploying as an endpoint
- Multi-question batch decisions: 6+ questions on the same text in a single request, packed without questions seeing each other (~18 ms model time on an H100)
- Experimental/pre-screening tasks: high-volume classification on the cheap (~$3.5–44 per 1M decisions on an H100)

## Pros
- Fully open: both code and all four weights are Apache-2.0; data and inference stay completely under your control with no API fees
- Drop-in compatible with Jev: the TypeSafe Python SDK and System One request/response schema work unchanged
- Size variety: 0.8B runs on any Apple Silicon Mac or 4 GB GPU; 4B on a 32 GB Mac; 27B on a single 80 GB GPU
- Calibrated probabilities: each checkpoint ships with a tuned temperature; you can set thresholds and automate safe decisions
- Fast and cheap: since it doesn't generate text, token costs and latency stay low; Kev-4B handles ~101 requests/sec on an H100
- Well-documented fine-tuning: end-to-end on Modal via the `kev-finetune` agent skill (question discovery → labeling → training → temperature → deploy); Kev-4B training costs ~$1
- Mature engineering signals: CI, frozen evaluation suites, `v1.0` tags across all sizes, SHA-256-verified releases

## Cons
- PyPI name collision: `pip install kev` installs an unrelated ORM package from 2016; the project is not on PyPI and must be installed from source via `uv sync` (requires Python 3.12/3.13)
- Short context: 0.8B/4B/9B were mostly trained on texts ≤384 tokens; verified context is only 8,192 tokens and degrades measurably at 32k. 65k is only available on 27B, which requires 51 GB for weights
- Lags behind Jev in some areas: on MMLU-Pro, Kev-27B scores 0.675 vs. Jev's 0.840; also weak at date arithmetic. At a 5% error budget, the automatable decision rate is 0.52–0.69 vs. Jev's 0.70
- Mixed independent benchmarks: in Opper's new 362-question test, accuracy is within 2 points, but Jev leads in calibration and paraphrasing (PAWS 87.0% vs. 74.5%); on JevBench, the older kev 0.6B scored 66.7 vs. Jev's 75.4; on Jev Decision Index 0.4.1, Kev-27B scores 59.56 vs. Jev 1.14's 60.24, while smaller Kevs (9B/4B/0.8B) trail far behind at 40.9/34.9/16.3
- Single-developer, very young project: launched September 17, 2026 (3 months old); API and weights are changing rapidly (0.5B→0.6B→0.8B, 27B v1→v2) with no long-term maintenance guarantee
- Deployment and fine-tuning recipes are tied to Modal; self-hosting on your own server requires setting up your own proxy/TLS
- Cannot generate text: not the right tool if you want free-form answers, rationales, or summaries; you have to define the questions and criteria yourself
- Primary benchmarks in the README use the author's own harness; since Jev's training data is unknown, this is not a controlled architectural comparison

## Repo health
- Last commit: December 20, 2026 · Stars: **10,932** · Forks: **771** · Open issues: **52** · Latest release: **kev-1.0** (October 1, 2026) · First release: September 17, 2026 · Archived: no
- Assessment: active — commit as of yesterday, ~10.9K stars in 3 months, 463 points on HN; however, the issue count is high relative to stars and there appears to be a single main developer.

## Best practices
- **First test (zero setup cost):** `git clone` + `uv sync --extra serve` + `uv run --extra serve python -m kev.serve --run jaredpalmer/kev-4b --port 8009`. Send the sample support ticket from the README via `curl`; compare response distributions against 20–30 of your own real examples. The HF Space is enough for browser testing.
- **Thresholding:** Don't trust raw probabilities blindly for direct decisions; derive thresholds from your own labeled set based on an error budget (e.g., 5%) and route low-confidence cases to humans. Measure calibration separately on long documents, as it can degrade on long text (even on 27B).
- **Fine-tuning:** Under 400 records, gains get lost in noise; aim for at least a few thousand labels. Use `--init_from jaredpalmer/kev-4b` (starting from the base model wipes out what Kev learned), lr ~2e-5, and keep a 10–20% held-out split. To run with an agent: `npx skills add jaredpalmer/kev@kev-finetune`.
- **Moving to production:** Deploy `kev_serve.py` on Modal (scales to zero when idle, ~35s cold start on first request); if low latency is required, keep at least one GPU warm with `KEV_FLASH=1` (increases cost). Enforce API keys with `Authorization: Bearer`.
- **Pinning versions:** Pin weights to a Hub revision like `jaredpalmer/kev-4b@v1.0`; keep comparisons reproducible with frozen eval sets (HF `jaredpalmer/kev-suites`).

## Alternatives
- **Jev (TypeSafe System One, hosted)** — if top accuracy/calibration and MMLU-Pro scores are the priority, you don't want to self-host, and your data can leave your environment
- **Plain LLM (GPT/Claude/Gemini/Qwen + structured output)** — if you need free-text rationales, summaries, or one-off, low-volume flexible reasoning; higher cost and latency
- **Small encoder classifiers like SetFit / ModernBERT** — if you have a single-label, fixed category set and ultra-fast, zero-cost CPU inference is sufficient
- **Kev-4B endpoint on OpenRouter** — if you want to test Kev's output or load-test without installing code (~$0.042 per 1M tokens)
- **qwen3.5 on llama.cpp/Ollama** — if you want a general-purpose local model and are willing to handle decision-schema calibration yourself
- **Custom rule engine / regex** — if decisions are crisp and pattern-based (e.g., keyword routing), cheaper and more explainable than a model

## Verdict summary
- ✅ **Use:** If you want to run typed, multi-question decisions like support/ticket routing on your own GPU/Mac without sending data out; if you're looking for an API-compatible open path off Jev; if you have labeled data to fine-tune for your domain; if you're targeting high volume at low cost with 0.8B/4B.
- ❌ **Skip:** If you require Jev-level performance on hard reasoning like MMLU-Pro, knowledge questions, or date arithmetic; if you expect free-form responses or rationale generation; if you need 16k+ context in a model other than 27B; if you need long-term maturity, low issue load, and a stable API; if you expect a one-step install via `pip install kev` (name collision).
