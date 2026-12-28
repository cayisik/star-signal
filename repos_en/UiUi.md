# UiUi — A C++20 framework that brings UIKit’s programming model to four platforms

**Repo:** https://github.com/ktiays/UiUi · **Language:** C++ · **License:** MIT

## What does it do?
UiUi lets you share a C++ interface across iOS, macOS, Android and the web. You organize views and controllers using a UIKit-style hierarchy. IPR renders the layers on the GPU.

## Use cases
- Build a shared settings screen.
- Test scrolling and dragging behavior.
- Design split-view navigation.
- Compare glass effects across devices.

## Pros
- KitGallery demonstrates the same UI on four targets.
- Gesture recognizers support precedence rules.
- Spring animations and rubber-band scrolling are built in.
- Dynamic Type supports text size changes.

## Cons
- Requires a C++20 toolchain.
- Initial configuration fetches IPR by default.
- Each target needs its own build setup.
- There are no packaged GitHub releases.

## Repo health
- **Data as of 2026-12-28:** Stars: **528** · Forks: **30** · Open issues/PRs: **1** · Last commit: [2026-12-23](https://github.com/ktiays/UiUi/commit/02fb4205e49ebdb05eb595f1b6b293a667ec7e55) · Latest release: none · Last push: 2026-12-23 · Archived: no · [GitHub](https://github.com/ktiays/UiUi)
- Assessment (2026-12-27): active. Pin a commit validated with KitGallery.

## Best practices
- **Scenario:** First screen → **How to use:** Run a KitGallery switch on two targets.
- **Scenario:** Touch → **How to use:** Test drag precedence inside a scrolling list.
- **Scenario:** Web → **How to use:** Measure the same blur effect with WebGPU and WebGL 2.

## Alternatives
- **Qt Quick** — for QML desktop interfaces.
- **SwiftUI** — for Swift development on Apple platforms alone.

## Verdict summary
- ✅ **Use:** If your C++ team wants to share UIKit-style interactions with Android and the web.
- ❌ **Skip:** If you need a versioned SDK or a ready-made Windows target.
