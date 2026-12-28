# ZeroKit — A Swift library for drawing macOS and iOS interfaces directly with Metal

**Repo:** https://github.com/OskarGroth/ZeroKit · **Language:** Swift · **License:** MIT

## What does it do?
ZeroKit draws the interface on the GPU inside one NSView or UIView. It separates the shared core from platform-specific hosting and input.

## Use cases
- Display large log files.
- Overlay controls on photos.
- Design custom sliders.
- Build rapidly updating dashboards.

## Pros
- Control draw order.
- Adapt sample components.
- Rendering can pause when idle.
- Tests cover accessibility and text input.

## Cons
- Requires macOS 14 or iOS 17 or later.
- Custom effects call for Metal expertise.
- Teams maintain copied components.
- Published benchmarks cover specific demos.

## Repo health
- **Data as of 2026-12-28:** Stars: **350** · Forks: **11** · Open issues/PRs: **0** · Last commit: [2026-12-28](https://github.com/OskarGroth/ZeroKit/commit/5b611422f98e7ff0a13a5cc1202842df504ac5f4) · Latest release: [v1.3.0](https://github.com/OskarGroth/ZeroKit/releases/tag/v1.3.0) (2026-12-27) · Last push: 2026-12-28 · Archived: no · [GitHub](https://github.com/OskarGroth/ZeroKit)
- Assessment (2026-12-28): active. The Showcase app helps evaluate the release.

## Best practices
- **Scenario:** Log viewer → **How to use:** Measure scrolling and resizing on the same file.
- **Scenario:** Custom button → **How to use:** Test labels and focus order with VoiceOver.
- **Scenario:** Battery → **How to use:** Monitor GPU use with a static screen.

## Alternatives
- **SwiftUI** — for standard settings forms.
- **MTKView** — when you only need a Metal canvas.

## Verdict summary
- ✅ **Use:** If you need control over frame time in a dense custom Apple interface.
- ❌ **Skip:** If you primarily build forms quickly with system controls.
