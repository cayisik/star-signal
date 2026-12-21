# laya — open-source decision engine that outputs typed decisions (choice, score, yes/no) in a single pass without generating text

**Repo:** https://github.com/NandhaKishorM/laya · **Language:** Python (TS/Go/Rust/Java/C#/C++ SDKs also available) · **License:** Apache-2.0

## What does it do?
Laya does not generate text like a language model; it reads the text you pass in (ticket, email, listing, JSON) along with typed questions you define and returns a label + probability. There are three question types: `choice` (one of several options), `score` (ordinal scale), and `noul` (yes/no probability). It adds a decision head onto a small ModernBERT/mmBERT-based encoder and routes between an English and a multilingual checkpoint via script detection. Released in September 2026 by ConvAI Innovations, the project aims to be an open, self-hosted alternative to TypeSafe's closed "Jev" product: no token fees, output is always schema-bound, and every answer comes with a calibrated probability, uncertainty, and a "send to human" flag.

## Use cases
- Support ticket triage: department selection + urgency score + "will they churn?" question in a single call
- Pre-LLM gate: spam/phishing/jailbreak checks, filtering out unnecessary expensive calls
- Multilingual form/application routing (measured across 51 languages, 48/51 above 3× random baseline; claims "100+ languages")
- Flagging records for human review: `abstain`, `prediction_set`, `route=review`
- High-volume batch labeling/pre-labeling, followed by fine-tuning on your own data
- Structured decisions on long documents (multilingual checkpoint supports 8,192 tokens; 73k tokens with `vega`)

## Pros
- **No hallucinations, guaranteed schema:** output is not free text; it returns `choice`, `score`, `noul`, and a probability distribution. Malformed JSON is structurally impossible.
- **Genuinely fast on GPU:** on a T4, 32.8 ms for a single question and 72.3 ms for 10 questions batched; ~7.8× faster than Jev's published 236–276 ms. Zero per-token cost, air-gapped deployment possible.
- **Calibration taken seriously:** post-temperature-fit ECE of 0.081 (vs. Jev's 0.246); conformal prediction sets, `abstain`, and `unbound` fields make threshold selection straightforward.
- **Router prevents silent failures:** the English checkpoint gives 95.2% confidence at 0.000% accuracy on Khmer text; the router switches to the right model in under 0.5 ms via script detection.
- **Open and reproducible:** Apache-2.0 weights, training notebooks (Kaggle 2xT4), benchmark harnesses; BENCHMARKS.md explicitly documents its own limitations and non-reproducible columns.
- **Broad integrations + active maintenance:** Python + TS/Go/Rust/Java/C#/C++ SDKs, Jev-compatible HTTP server, MCP, LangChain/LlamaIndex/CrewAI, Docker/Nix/ONNX; 175 contributors, 13 CI workflows, 114 test files, ~272k PyPI downloads/month.

## Cons
- **Weak out of the box:** scores 0.362 on the typed-decision benchmark (below the 0.461 majority-class baseline). The headline 0.766 belongs to a checkpoint fine-tuned on the training split of the same benchmark. An independent evaluation measured 0.686 with the English base checkpoint vs. Jev's 0.907 (#555; router and multilingual model were not tested); value comes from labeling + fine-tuning.
- **Degrades on large option sets:** breaks down above 20 options; scores 0.425 on Banking77 (vs. Jev's 0.870). `score` is the weakest type (0.372 on SST-5), and the multilingual model never picks the first score option (#131, 0/290 in English).
- **Confidence isn't always reliable:** raw ECE is 0.466; the word "positive" returns 0.000 with 1.0 confidence on a `noul` question (#1244); misses prompt injection embedded inside documents at 0.18–0.30 (#781). Should not be used alone as a security gate.
- **Latency claim requires GPU + short text:** 49 s warm inference was measured on a weak 4 vCPU VPS; cost scales with question count (1 question 39.5 ms → 10 questions 158.6 ms in English). 808 MB checkpoint, torch 2.14 + transformers 5.x; since 0.4.23, the `vega` option downloads a 0.8B LLM, so the "33 ms" claim does not apply to that mode.
- **Release churn and doc drift:** 68 PyPI releases in 52 days; behavior changes rapidly, and in an independent review the quickstart output did not match the docs. Pinning both package version and model revision is mandatory.
- **Mixed attention/maturity signals:** 122 watchers against 35k stars (0.35%) and near-zero Hacker News discussion; among 50 open issues are correctness bugs open for weeks. "100+ languages" is only measured across 51 languages; the cited paper is a preprint, not in a peer-reviewed journal.

## Repo health
- **Live (2026-12-03):** Stars: **36,151** · Forks: **3,233** · Open issues/PRs: **119** · Last push: 2026-12-02 · Latest release: **v0.5.12** (2026-12-02)
- Last commit: **November 9, 2026** (today) · Stars: **35,265** · Open issues: **50** (+51 open PRs) · Latest release: **v0.4.30** (November 8, 2026)
- Created September 18, 2026: 2,910 commits in 52 days, 175 contributors, 3,160 forks, 1,011 merged PRs, 169 closed issues, ~272k PyPI downloads/month, 13 CI workflows.
- Assessment: **very active** — though the pace and contribution distribution (top 3 contributors account for ~66% of commits) make it too early to call it "stable and self-sustaining"; pin versions in production.

## Best practices
- **Scenario:** Support triage → Keep both checkpoints in memory with `Router(preload=True)`; ask department + urgency + churn in a single `predict` call; make decisions via `route`/`abstain`/`prediction_set` rather than thresholding raw confidence. If there are more than 20 options, narrow to a shortlist first (BANKING77 improved 54.3% → 60.8% in issue #102).
- **Scenario:** Adapting to your domain → Collect 2–4k labeled decisions; fine-tune with the Kaggle 2xT4 notebook; fit temperature per question type; measure ECE and "accuracy at coverage." Run in shadow mode first before shifting traffic, as in the Kitsuno example.
- **Scenario:** Guardrail in front of an LLM → Combine the `guard` preset with deterministic rules; do not rely on it as the sole gate due to #781 on in-document instructions. For texts exceeding the English 512-token limit, use the multilingual checkpoint with `max_len=8192`.
- **Scenario:** Production deployment → Pin package version and model revision; on CUDA set `LAYA_CUDA_AMP=fp16` (the bf16 default shows drift up to 0.073 in #443); benchmark p50/p99 on your own hardware. On CPU-only setups, use in batch jobs rather than the request path.
- **Scenario:** Multilingual traffic → Rely on the Router's script detection, but write smoke tests for your own languages; per-language regressions such as Portuguese routing breakage can be introduced across releases.

## Alternatives
- **Jev (TypeSafe)** — better out of the box and on large option sets (0.907 vs. 0.686 in independent testing); closed-source API, data stays in the US.
- **Small LLM + constrained decoding (Qwen2.5-1.5B PCD 0.605)** — when multi-step reasoning and flexibility are needed; slow, hallucination risk in production, no calibration.
- **Custom ModernBERT/DeBERTa + classification head** — full control and best cost/performance; ML engineering and maintenance fall on you.
- **SetFit / embeddings + kNN** — fast classification with few labels; no typed multi-question support, probability calibration, or router.
- **LLM-as-judge API (GPT/Claude)** — zero setup and broad coverage; slow, expensive, non-deterministic, and may give different answers to the same question.
- **Hugging Face pipeline / GLiNER** — task-based classification/extraction; no decision schema, conformal sets, or language routing.

## Verdict summary
- ✅ **Use:** You have labeled data and at least one T4-class GPU, and you want high-volume, narrow, structured decisions (triage, routing, scoring, spam/phishing) on your own infrastructure with zero token fees plus probability and uncertainty outputs—and can spare a few engineering days for fine-tuning and calibration.
- ❌ **Skip:** You're looking for a zero-setup, general-purpose classifier; you need a wide label space with 20+ options, standalone use as a security gate, low-latency CPU-only inference, multi-step reasoning, or text generation; or you don't want a fast-changing dependency without version pinning.
