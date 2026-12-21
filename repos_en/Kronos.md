# Kronos — An open-source foundation model for financial candlestick (K-line) data: tokenizes OHLCV to generate price trajectories

**Repo:** https://github.com/shiyu-coder/Kronos · **Language:** Python · **License:** MIT

## What does it do?
Unlike general-purpose time-series models, Kronos is a decoder-only foundation model family trained directly on financial candlestick data (OHLCV). It operates in two stages: first, a tokenizer quantizes continuous K-line data into hierarchical discrete tokens; then an autoregressive Transformer is trained on those tokens and used as a single model across different quantitative tasks. Weights are open on Hugging Face; three models from 4.1M to 102.3M parameters are available, while the 499M "large" version has not been released. Accepted at AAAI 2026.

## Use cases
- Price/volume path forecasting: generating forward-looking candles from an OHLCV series in a few lines with `KronosPredictor`.
- Fine-tuning on your own data: adapting the model to your own instruments via `finetune/` and `finetune_csv/` scripts.
- Backtest scaffolding: generating an equity curve with a top-K strategy after fine-tuning (example script included in README).
- Signal/feature generation: feeding the predicted trajectory as an input into another strategy.
- Research and reproduction: studying the tokenizer + autoregressive model architecture and building your own financial foundation model.
- Quick visual experimentation via WebUI (BTC/USDT demo and local webui folder).

## Pros
- **Category-defining:** One of the first open foundation models trained specifically on K-line data, claiming pretraining across 45+ exchanges.
- **Open and lightweight weights:** 4.1M / 24.7M / 102.3M parameters — light enough to try on a single GPU or even CPU. Loads directly from Hugging Face.
- **End-to-end workflow:** Tokenizer, model, predictor, fine-tuning scripts, and a backtest example all in one repo — "a working pipeline rather than a library."
- **Academic validation:** Accepted at AAAI 2026 with paper arXiv:2508.02739; architecture and training details are documented.
- **MIT license:** Open for commercial use and modification.
- **Live demo and WebUI:** Lets you inspect results without writing code.
- Strong community interest: 45.5K stars, 7.5K forks — plenty of shared bugs and user experiences.

## Cons
- **Repo dormant for 6+ months:** Last commit **April 13, 2026**; no pushes since, and no releases ever. Meanwhile, **295 open issues** have piled up with no visible maintainer responses.
- **Underwhelming community results:** In the most active issue (#299, 27 comments), one user concluded after a month of testing that "this algorithm is for looking at the past, not forecasting; for forecasting it's worse than a coin flip." A fine-tuned backtest chart shared in the same thread shows performance dropping sharply from the second half of 2025 onward.
- **Serious methodological objection open (#422):** Reports that on daily bars, predictions revert toward the mean of the input window, and on a random walk with a known upward drift, the model forecasts an average **-10.4%** after 20 bars (vs. theoretical expectation +2.1%). The report raises suspicions of look-ahead leakage in normalization statistics (the #84/#227/#228/#307 thread chain). Essential reading before trusting the model's "directional" output.
- **Strongest model is closed:** The 499.2M Kronos-large is not open; access requests (#416, #426) remain unanswered. Benchmarks mostly rely on base.
- **Accumulated production bugs:** `predict()` hangs after 20–40 calls in a loop (#403), with `huggingface_hub < 2.0` the model stays in training mode with dropout enabled (#415), and `decode_s2` rotary positions collapse to zero (#423).
- **Dependency and environment fragility:** Python 3.10+, torch, HF hub; sensitive to version conflicts. Known issues on Windows.
- **Backtest ≠ live trading:** Even the README notes that the top-K strategy is a simple baseline and that transaction costs, slippage, and market impact are not modeled.
- **Not financial advice:** The model produces probability distributions, not guarantees; it should not be used standalone as a buy/sell signal.

## Repo health
- **Live (2026-12-03):** Stars: **48,428** · Forks: **8,021** · Open issues/PRs: **302** · Last push: 2026-04-13 · Latest release: none
- Last commit: **April 13, 2026** (`67b630e`) · Stars: **45,522** · Forks: 7,515 · Open issues: **295** · Latest release: **none**
- Created: July 1, 2025 · 92 files, ~16 MB (mostly `figures`) · AAAI 2026 acceptance (November 10, 2025)
- Assessment: **dormant** — code and weights are open, but no updates for 6 months and 295 unanswered issues

## Best practices
- **Scenario:** First trial → **How to use:** Install via `requirements.txt`, run `examples/prediction_example.py` first, then generate a forecast on your own BTC/ETH data in the WebUI. Keep `lookback` below 512.
- **Scenario:** Adapting the model to your own instrument → **How to use:** Use the `finetune_csv/` path (less code), make your train/validation/test split strictly **chronological**, and compute normalization statistics solely from the past window — test the leakage suspicion in #422 on your own data.
- **Scenario:** "Is there actually an edge?" → **How to use:** Run the model on a random walk with drift and on a shuffled price series. If forecasts still produce a "trend," the output may be a normalization artifact rather than signal.
- **Scenario:** Backtesting → **How to use:** Treat the README's top-K example only as a starting point; add commissions, slippage, and position limits, and measure separately across regimes (2024 / H1 2025 / H2 2025) — community reports show performance collapsing across regime shifts.
- **Scenario:** Production decisions → **How to use:** Never use the output as a standalone signal; feed it as an input into another feature/signal layer and cap position sizing with independent risk rules.

## Alternatives
- **Microsoft Qlib** — not an LLM/foundation model, but mature quant research and backtesting infrastructure; if you want a "system rather than a model."
- **TimesFM / Chronos (Google, Amazon)** — general-purpose time-series foundation models; not specialized for financial K-lines, but better validated and actively maintained.
- **PatchTST / iTransformer / TFT** — classic deep-learning forecasting models; smaller and more interpretable, without pretraining benefits.
- **TradingAgents / Vibe-Trading** — not forecasting models, but LLM-agent research/backtesting platforms; if you want to build the decision workflow instead of the model.
- **freqtrade / backtrader** — execution and backtesting infrastructure rather than signals; if you want to bring your own signal.
- **FinGPT / FinBERT** — text (news, sentiment) side; if you're looking for NLP signals rather than price trajectories.

## Verdict summary
- ✅ **Use:** You want to research a financial K-line foundation model, learn the tokenizer + autoregressive architecture, experiment with fine-tuning on your own data, or build a quick prototype with a small model (24.7M)—and you'll use the output with strict validation and backtesting discipline.
- ❌ **Skip:** You expect ready-made buy/sell signals, guaranteed forecasts, or production capital management; you want active maintenance/updates and issue support; or you have no intention of testing the normalization/mean-reversion claim in #422 against your own data.
