# UiUi — A C++20 framework that brings UIKit’s programming model to four platforms

**Repo:** https://github.com/ktiays/UiUi · **Language:** C++ · **License:** MIT

## What does it do?
UiUi lets you share a C++ interface across iOS, macOS, Android and the web. You organize views and controllers using a UIKit-style hierarchy. IPR renders the layers on the GPU.

The IPR fetcher checks for a full revision identifier. Text tests separate stringLayout and naturalAlignment. Pinning the dependency revision helps isolate a layout change. Relevant files — [script/fetch_ipr.py](https://github.com/ktiays/UiUi/blob/02fb4205e49ebdb05eb595f1b6b293a667ec7e55/script/fetch_ipr.py) and [Tests/Text/TextTests.cpp](https://github.com/ktiays/UiUi/blob/02fb4205e49ebdb05eb595f1b6b293a667ec7e55/Tests/Text/TextTests.cpp).

**Repository layout.** Of 709 files in the [inspected Git tree](https://github.com/ktiays/UiUi/tree/02fb4205e49ebdb05eb595f1b6b293a667ec7e55), 6 sit at the root. Leading directories by file count include `Source/` (360), `include/` (147) and `KitGallery/` (77). The most frequent extensions under `Source/` account for 229 `.cpp` and 131 `.h` files. 38 source files match test naming patterns, including [Tests/Text/TextTests.cpp](https://github.com/ktiays/UiUi/blob/02fb4205e49ebdb05eb595f1b6b293a667ec7e55/Tests/Text/TextTests.cpp) and [script/web/test_build.py](https://github.com/ktiays/UiUi/blob/02fb4205e49ebdb05eb595f1b6b293a667ec7e55/script/web/test_build.py). This counts files, not test cases or coverage.

UiUi carries the UIKit relationship between views and controllers into C++. Gesture ownership matters in nested scrolling. Put horizontal cards in a vertical page. Start a diagonal drag and observe whether both directions respond. Repeat on the Web and Android hosts. Releasing over a button at the end of scrolling should not accidentally activate it. Include a simple tap as a control so a broken button cannot masquerade as successful gesture handling.

Measure scrolling when a virtual keyboard opens. A correctly positioned control in the hierarchy can still end up behind it.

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

**Development history.** The [5 commits examined on the default branch](https://github.com/ktiays/UiUi/commits/02fb4205e49ebdb05eb595f1b6b293a667ec7e55/) span 2 distinct dates from 2026-12-22 through 2026-12-23. Of these, 0 have multiple parents. These dates describe Git history. Check your release tag to determine which changes made it into a distributed build.

- [2026-12-23 · 02fb420](https://github.com/ktiays/UiUi/commit/02fb4205e49ebdb05eb595f1b6b293a667ec7e55) — 33 additions and 12 deletions across 3 files. The largest line changes were in `Source/Application/Internal/GlobalState.cpp` and `Source/Application/Internal/GlobalState.h`.

- [2026-12-23 · 9775b37](https://github.com/ktiays/UiUi/commit/9775b37fefff0d103768cfb9b181ce1c17464622) — 1423 additions and 2241 deletions across 66 files. The largest line changes were in `Tests/Animation/SpringReference.h` and `Tests/Animation/SpringTests.cpp`.

- [2026-12-23 · 0d6e17d](https://github.com/ktiays/UiUi/commit/0d6e17d21353b301bd9fb8d13cea90792be851e0) — 1306 additions and 84 deletions across 22 files. The largest line changes were in `Tests/Glass/GlassTintAmountTests.cpp` and `Source/Views/VisualEffectView/VisualEffectView.cpp`.

## Best practices

**Checking interface behavior across environments**

Compare one UiUi gallery component on a touch host and a desktop browser. Capture a baseline at default scale. Adjust only one setting at a time. Zoom, width and input method can interact. Note automatic scale changes when switching displays and distinguish physical pixels from logical width in screenshots.

Open a detail controller from a list. On return, check scroll offset, selection and focus. Compare browser history with phone back gestures. Define what state a user should retain before imposing navigation conventions from one host on another.

- **Scenario:** First screen → **How to use:** Run a KitGallery switch on two targets.
- **Scenario:** Touch → **How to use:** Test drag precedence inside a scrolling list.
- **Scenario:** Web → **How to use:** Measure the same blur effect with WebGPU and WebGL 2.

**Worked example.** Try a two-line Turkish button label in a narrow view. Increase text size, resize the window and test the hit area. Similar first frames provide weak evidence of shared behavior. Measure text layout, event delivery and redraw separately. When the last letter clips on one platform, compare the font and line height first.

**Scope.** We inspected [README.md](https://github.com/ktiays/UiUi/blob/02fb4205e49ebdb05eb595f1b6b293a667ec7e55/README.md) and the corresponding source tree on December 30, 2026. The worked example is a proposed evaluation. We did not run the project or measure performance.

## Alternatives

- **[rune](https://star-signal.winternai.workers.dev/en/repos/rune/)** — Anomaly's GPU-based native Rust UI framework with its own renderer, text stack, and springs.
- **[ZeroKit](https://star-signal.winternai.workers.dev/en/repos/ZeroKit/)** — A Swift library for drawing macOS and iOS interfaces directly with Metal.

## Verdict summary
- ✅ **Use:** If your C++ team wants to share UIKit-style interactions with Android and the web.
- ❌ **Skip:** If you need a versioned SDK or a ready-made Windows target.
