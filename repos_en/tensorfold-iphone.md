# tensorfold-iphone — offline voice and text chat on iPhone

**Repo:** https://github.com/ThinkOffApp/tensorfold-iphone · **Language:** Swift · **License:** AGPL-3.0

## What does it do?
LocalFrontier runs one of five downloadable models on the phone. For the large Qwen4 model, TensorFold reads the expert weights needed at each step from storage into memory.

## Use cases
- Draft email on a flight.
- Compare small and large models on the same question.

## Pros
- Apple voices can read replies aloud.
- ENGINE_PINS.json records the engine revisions for reproducible builds.

## Cons
- Even LFM3 needs 3.5 GB. Qwen4 takes about 47 GB.
- The app uses AGPL-3.0 and the separate engine uses Apache-2.0.

## Repo health
- **Data as of 2026-12-28:** Stars: **463** · Forks: **62** · Open issues/PRs: **10** · Last commit: [2026-12-27](https://github.com/ThinkOffApp/tensorfold-iphone/commit/ba561e7313b825dcc068be009c990cd4804c73ef) · Latest release: [v0.7](https://github.com/ThinkOffApp/tensorfold-iphone/releases/tag/v0.7) (2026-12-22) · Last push: 2026-12-27 · Archived: no · [GitHub](https://github.com/ThinkOffApp/tensorfold-iphone)
- Assessment (2026-12-28): Active preview. Check which README features from 0.7.2 are present in the v0.7 package.

## Best practices
- **Scenario:** Storage → **How to use:** Draft five short messages with LFM3 first and record omissions.
- **Scenario:** Travel → **How to use:** Test spoken replies in airplane mode after downloading the model.

## Alternatives
- **PocketPal AI** — for testing GGUF models.
- **MLX Swift** — for embedding inference in your own app.

## Verdict summary
- ✅ **Use:** If you can store a model on your phone for offline chats.
- ❌ **Skip:** If you have little free space or require uniform speed across devices.
