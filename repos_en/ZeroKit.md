# ZeroKit — A Swift library for drawing macOS and iOS interfaces directly with Metal

**Repo:** https://github.com/OskarGroth/ZeroKit · **Language:** Swift · **License:** MIT

## What does it do?
ZeroKit is Swift and Metal code that draws macOS and iOS interfaces directly on the graphics card instead of SwiftUI. It creates buttons, lists, glass effects and custom canvases inside one window view. You copy components and change them for your project. It connects to system features such as text input, VoiceOver, menus and file pickers.

## Use cases
- Build a very fast scrolling log or data screen.
- Draw a custom canvas for photo or video editing.
- Try interface motion that is difficult in SwiftUI.
- Learn application interfaces with Metal.

## Pros
- **You control drawing:** color, motion and layout are not hidden in a closed component.
- **It can rest:** it aims not to draw constantly when the screen is unchanged.
- **Inspection tools:** an agent can inspect the interface headlessly and accessibility can be tested.
- **A dependency-free core** and the MIT license.

## Cons
- **Maintenance becomes yours:** you merge fixes into copied buttons and lists.
- **More work than SwiftUI:** test language, text size, keyboard and VoiceOver separately.
- **Metal bugs are hard:** Swift alone may not be enough for custom visual problems.
- **It requires macOS 14 / iOS 17** and does not run on other platforms.
- **Speed claims concern examples:** measure your real list on the target device.

## Repo health
- **Data as of 2026-12-30:** Stars: **382** · Forks: **11** · Open issues/PRs: **0** · Last commit: [2026-12-30](https://github.com/OskarGroth/ZeroKit/commit/d655663ab513943758fde83080a44662dbd38025) · Latest release: [v2.0.0](https://github.com/OskarGroth/ZeroKit/releases/tag/v2.0.0) (2026-12-29) · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/OskarGroth/ZeroKit)
- Assessment (2026-12-30): **active, very young** — opened on December 18, 2026 and already at 2.0.0. The documentation was reviewed; the sample app was not run.

## Best practices
- **Scenario:** Suitability → **How to use:** Try the showcase with VoiceOver, large text and a keyboard first.
- **Scenario:** Gradual use → **How to use:** Replace one heavy list in a SwiftUI app, not the whole screen.
- **Scenario:** Battery → **How to use:** Leave a still screen open for five minutes and confirm that graphics use falls.

## Alternatives
- **SwiftUI** — If standard forms and settings must be built quickly.
- **AppKit / UIKit** — If detailed control of mature system components is enough.
- **MTKView** — If only part of the app needs custom drawing.

## Verdict summary
- ✅ **Use:** If you are building a dense custom Apple interface and can maintain Metal code for a long time.
- ❌ **Skip:** If you want ordinary screens fast, support for old systems, or accessibility handled entirely by the system.
