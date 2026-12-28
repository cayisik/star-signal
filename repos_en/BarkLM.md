# BarkLM — Prototype that estimates canine intent from barks and facial images

**Repo:** https://github.com/GudevPatrik/BarkLM · **Language:** Jupyter Notebook · **License:** MIT

## What does it do?
BarkLM detects barks on a Raspberry Pi. It assigns probabilities to eight possible intents such as play or alert using audio and a facial image. The displayed sentence summarizes a prediction.

## Use cases
- Study a system that combines audio and vision.
- Explore events from several devices in the demo dashboard.

## Pros
- BarkNet-Edge can provide local predictions offline.
- The demo provides six rigs and 400 events to explore without hardware.

## Cons
- The reported experiment covers only the local model on 800 synthetic clips. Accuracy on real dogs is unknown.
- Cloud inference sends audio and imagery to OpenAI. A pain label cannot replace veterinary assessment.

## Repo health
- **Data as of 2026-12-28:** Stars: **221** · Forks: **14** · Open issues/PRs: **0** · Last commit: [2026-12-15](https://github.com/GudevPatrik/BarkLM/commit/2b1b0fd655a0493cfc540cdc66c43a4d8f29985f) · Latest release: none · Last push: 2026-12-19 · Archived: no · [GitHub](https://github.com/GudevPatrik/BarkLM)
- Assessment (2026-12-28): No release yet. Synthetic tests demonstrate pipeline behavior.

## Best practices
- **Scenario:** Dashboard trial → **How to use:** Group demo events by device ID and compare timestamps.
- **Scenario:** Model evaluation → **How to use:** Keep each dog’s recordings in a single split to avoid leakage.

## Alternatives
- **YAMNet** — for general audio event classification.
- **ELAN** — for manual behavior annotation on video.

## Verdict summary
- ✅ **Use:** If you want to explore a multimodal research prototype.
- ❌ **Skip:** If you need a reliable translation or a health decision.
