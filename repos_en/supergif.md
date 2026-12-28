# supergif — Rust GIF encoder that weighs compression cost when choosing colors

**Repo:** https://github.com/jordanful/supergif · **Language:** HTML · **License:** MIT

## What does it do?
Supergif builds a palette per scene and reuses unchanged regions of the previous frame. It writes standard GIF89a files.

## Use cases
- Shrink short screen recordings for a README.
- Compare size variants of the same clip.

## Pros
- The project's 11-clip benchmark reports 26–32% fewer bytes at similar measured quality.
- One --rate setting controls the detail and size tradeoff.

## Cons
- Savings depend on content. Aggregate scores can hide damage to small text.
- Manual installation needs Python 3.11+ and FFmpeg. GitHub’s HTML label does not describe the encoder itself.

## Repo health
- **Data as of 2026-12-28:** Stars: **231** · Forks: **7** · Open issues/PRs: **2** · Last commit: [2026-12-25](https://github.com/jordanful/supergif/commit/0ef2ad85e8d61cf0df1fc37758349c32ef53e5e6) · Latest release: [v0.1.2](https://github.com/jordanful/supergif/releases/tag/v0.1.2) (2026-12-25) · Last push: 2026-12-25 · Archived: no · [GitHub](https://github.com/jordanful/supergif)
- Assessment (2026-12-28): v0.1.2 packages are available. Benchmark your own footage.

## Best practices
- **Scenario:** Size budget → **How to use:** Fix width and frame rate and compare --rate 1 against 2.5.
- **Scenario:** UI capture → **How to use:** Try --rate 0.5 and inspect fine lines and text at actual size.

## Alternatives
- **gifski** — for a quality-focused baseline.
- **FFmpeg** — for workflows spanning multiple video formats.

## Verdict summary
- ✅ **Use:** If GIF is required and file size matters.
- ❌ **Skip:** If you require a guaranteed reduction on every clip.
