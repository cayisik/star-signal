# ZeroKit — A Swift library for drawing macOS and iOS interfaces directly with Metal

**Repo:** https://github.com/OskarGroth/ZeroKit · **Language:** Swift · **License:** MIT

## What does it do?
ZeroKit is Swift and Metal code that draws macOS and iOS interfaces directly on the graphics card instead of SwiftUI. It creates buttons, lists, glass effects and custom canvases inside one window view. You copy components and change them for your project. It connects to system features such as text input, VoiceOver, menus and file pickers.

ZeroKit has two layers. A small core joins a window to Metal and decides when to draw. Buttons, glass, lists and full screens are source code to copy and own. Looks do not change silently with a package update, but bug fixes also will not arrive unless you merge them.

You need not move a full app. Put one ZeroKit surface inside SwiftUI or AppKit. macOS or iOS still handles text input, file windows and sharing.

## Use cases
- Build a very fast scrolling log or data screen.
- Draw a custom canvas for photo or video editing.
- Try interface motion that is difficult in SwiftUI.
- Learn application interfaces with Metal.
- Study stutter while scrolling hundreds of thousands of records.
- Build a glass look macOS 14 does not provide.
- Let an agent test click areas without screenshots.

## Pros
- **You control drawing:** color, motion and layout are not hidden in a closed component.
- **It can rest:** it aims not to draw constantly when the screen is unchanged.
- **Inspection tools:** an agent can inspect the interface headlessly and accessibility can be tested.
- **A dependency-free core** and the MIT license.
- **You can try it without Xcode:** a notarized showcase lets you check movement, text and accessibility before adding code.
- **Live inspection is included:** `⌥⌘I` tools can show what receives a click and what is drawn.
- **Image differences are testable:** Retina comparison and accessibility checks can find an invisible layer blocking a button.
- **Mixed use is possible:** keep standard settings while drawing only a timeline or large canvas in Metal.

## Cons
- **Maintenance becomes yours:** you merge fixes into copied buttons and lists.
- **More work than SwiftUI:** test language, text size, keyboard and VoiceOver separately.
- **Metal bugs are hard:** Swift alone may not be enough for custom visual problems.
- **It requires macOS 14 / iOS 17** and does not run on other platforms.
- **Speed claims concern examples:** measure your real list on the target device.
- **Agent-written code still needs care:** the project argues costs are falling, but you must accept text layout and screen reader behavior.
- **It may drift from system style:** changes in macOS type, buttons or contrast do not arrive automatically in a custom interface.
- **There are many small behaviors:** scrolling, right-to-left text, selection, copying and window sizes each need checks.
- **No open issues may reflect youth:** version 2.0.0 does not mean years of use; the repo opened in mid-December.

## Repo health
- **Data as of 2026-12-30:** Stars: **382** · Forks: **11** · Open issues/PRs: **0** · Last commit: [2026-12-30](https://github.com/OskarGroth/ZeroKit/commit/d655663ab513943758fde83080a44662dbd38025) · Latest release: [v2.0.0](https://github.com/OskarGroth/ZeroKit/releases/tag/v2.0.0) (2026-12-29) · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/OskarGroth/ZeroKit)
- Assessment (2026-12-30): **active, very young** — opened on December 18, 2026 and already at 2.0.0. The documentation was reviewed; the sample app was not run.

## Best practices
- **Scenario:** Suitability → **How to use:** Try the showcase with VoiceOver, large text and a keyboard first.
- **Scenario:** Gradual use → **How to use:** Replace one heavy list in a SwiftUI app, not the whole screen.
- **Scenario:** Battery → **How to use:** Leave a still screen open for five minutes and confirm that graphics use falls.
- **Scenario:** Prove the need → **How to use:** Measure the existing SwiftUI list with Instruments. Changing the drawing layer will not fix slow network, image decoding or sorting.
- **Scenario:** Small pilot → **How to use:** Build the same 10,000 rows both ways. Record scrolling, first open, memory and code size together.
- **Scenario:** Text input → **How to use:** Test Turkish keyboard, Japanese input, emoji, undo and selection. Typing only English letters does not validate an editor.
- **Scenario:** Accessibility → **How to use:** Finish a full task with VoiceOver, large text and reduced transparency. Finding an item does not prove it is reached in a useful order.
- **Scenario:** Managing copies → **How to use:** Record a component's commit in its file. Keep local changes separate so later fixes can be compared.
- **Scenario:** Going back → **How to use:** Keep the standard screen for a month. Do not leave users waiting if a system update breaks the Metal surface.

## Alternatives
- **SwiftUI** — If standard forms and settings must be built quickly.
- **AppKit / UIKit** — If detailed control of mature system components is enough.
- **MTKView** — If only part of the app needs custom drawing.
- **Nuke** — If stutter mainly comes from loading and caching large images.
- **Texture** — If UIKit needs heavy lists with background layout.

## Verdict summary
- ✅ **Use:** If you are building a dense custom Apple interface and can maintain Metal code for a long time.
- ❌ **Skip:** If you want ordinary screens fast, support for old systems, or accessibility handled entirely by the system.
