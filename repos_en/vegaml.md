# vegaml — Python library that produces pre-typed decisions using a frozen language model + a small physics engine

**Repo:** https://github.com/NandhaKishorM/vegaml · **Language:** Python · **License:** Apache-2.0

## What does it do?
You pass Vega a text (state) and a question whose answer type is fixed in advance; without generating free-form text, it returns a directly usable answer: a choice, a 0-1 score, or the probability that a proposition is true. Every answer comes with a calibrated probability, a conformal answer set, and an explicit "abstain" flag. Under the hood, a Qwen3.5-0.8B/4B base acts as a frozen sensor; what actually produces the answer is a small 14-31M parameter "decision engine" (a particle rolls across basins formed by candidate answers and settles into the deepest basin).

## Use cases
- Email / support ticket triage: choice and yes/no questions such as which team it should go to or whether there is churn risk
- Spam and phishing screening: threshold selection over calibrated probabilities (the README highlights 63% recall on phishing)
- Prompt injection / jailbreak detection: boolean or choice question as a guardrail layer
- Multi-question answering over very long documents (up to 73k tokens, contracts, etc.) in a single read (prefix caching)
- Intent classification via few-shot head training (`fit`) on low-label questions (20+ examples)
- Visual triage: invoice / receipt / form classification (`decide_image`)

## Pros
- Runs completely locally: 0.8B model runs at ~74-85 ms/decision on a T4; data never leaves the machine
- Serious uncertainty handling: calibrated probabilities + conformal sets + abstain/unbound flags; 2-7x better on NLL and KL metrics than the main competing API in benchmarks
- Virtually zero hallucination risk since it does not generate free text, and type-safe output (choice / score / boolean)
- Fast thanks to the small engine (57-124 MB); switching 0.8B → 4B is a one-liner with the same interface
- Strong engineering discipline: version-pinned benchmark notebook, safetensors, CI ban on pickle/eval/exec, allow-list downloads, CUDA/MPS/CPU support
- Unusually honest documentation: explicitly calls out weak benchmark rows ("thin gains", "indicative only")

## Cons
- Very new: repo was created on October 9, 2026, ~6 days old; 15 PyPI releases in 5 days. Defaults change across minor versions (`boolean` was renamed, `mode="auto"` became the default) — low API stability guarantee for production
- Nearly a solo-developer project: 47 of 60 commits belong to the repo owner (bus factor ≈ 1)
- Trails in raw accuracy: across a 43-task average, local models score 0.556 / 0.717 vs. 0.836 for the competing hosted API; per-task gains are 1-3 row differences on 60-row samples — statistically thin
- Resource requirements: 0.8B base is 1.77 GB, 4B is 9.34 GB + PyTorch; long context and 4B require substantial RAM/VRAM. MPS (Apple) support is "experimental"
- Output types are fixed: unsuitable for text generation, free-form extraction, or creative tasks
- Visual path works but is outside benchmark coverage; it was completely broken in pre-0.8.0 installed versions (fixed in 0.8.0)
- Weights come from a separate Hugging Face repository; the code is Apache-2.0, but checkpoint license terms must be checked separately

## Repo health
- **Live (2026-12-03):** Stars: **324** · Forks: **41** · Open issues/PRs: **10** · Last push: 2026-12-02 · Latest release: **v0.20.8** (2026-12-02)
- Last commit: 2026-10-14 · Stars: 211 · Open issues: 0 (1 open PR) · Latest release: v0.9.0 (2026-10-14)
- 26 forks · 6 contributors · 60 commits · repo ~2.7 MB (weights not in repo) · 15 releases on PyPI
- Assessment: **active** — daily commits and releases; however, accompanied by "new repo + single-maintainer-heavy" risk

## Best practices
- **Scenario:** Support ticket triage → **How to use:** Define a `team`-type choice question, keep `criteria` descriptions short and distinct; route records returning `abstain` to a human, calibrate thresholds on your own data
- **Scenario:** Spam/phishing filter → **How to use:** Ask a boolean question, choose the decision threshold over `probs` ("if probability ≥ x then spam"); do not assume a fixed 0/1 has been learned
- **Scenario:** Intent classification (signal in the question text) → **How to use:** Pass ~20+ labeled examples to `fit()` and pass each example its own question; otherwise the head fits to noise
- **Scenario:** 73k-token contract analysis → **How to use:** Load the state once and ask 10+ questions together in the same call (single read); if the input does not fit, the model errors instead of truncating — split the text yourself
- **Scenario:** Before going to production → **How to use:** Measure calibration and abstain rate on a validation set from your own data; pin the version such as `vegaml==0.9.0` (minor versions can change behavior)

## Alternatives
- **Laya** (same author, ModernBERT-based ~421M non-autoregressive decision engine) — choose this over Vega if you do not want an LLM base and accept fine-tuning upfront
- **Jev / hosted API (api.typesafe.ai)** — if raw accuracy is critical and data can leave the premises, the hosted reference delivers higher accuracy
- **SetFit / sentence-transformers + logistic regression** — much lighter, mature, and proven path for simple low-label classification
- **ModernBERT / DeBERTa fine-tune** — if you target maximum accuracy per task and can afford the training cost
- **LLM + structured output (Instructor / Outlines / Pydantic)** — if schema flexibility and general capability are needed (at the cost of calibration and speed)
- **GLiNER etc. zero-shot extraction models** — if you want to extract entities/information from text rather than make decisions

## Verdict summary
- ✅ **Use:** If data privacy / on-prem execution is mandatory; if calibrated probabilities + abstain are needed (guardrails, triage); if fast local decisions on long documents are required; if GPU is constrained (0.8B, ~80 ms); if you are building a few-shot head with few labels
- ❌ **Skip:** If maximum raw accuracy is the sole priority; if you expect long-term API stability / LTS in production (repo is ~1 week old, solo developer); if you are on a non-Python stack; if text generation or free-form extraction is required; if strict supply-chain audits disallow third-party weights
