# blood-native — an early-alpha framework that draws iOS and Android apps written in the Blood language with real native views through React Native's Fabric renderer, run with Expo

**Repo:** https://github.com/erkamyaman/blood-native · **Language:** TypeScript · **License:** MIT

## What does it do?
Blood Native draws phone apps written in the new compiled Blood language straight onto React Native's Fabric renderer (render — drawing to the screen), so your screen is made of real iOS and Android views and React is never in the render path. Screens, logic, motion and tests are all Blood; you create, run and hot-reload the app with Expo — in development your code compiles to JavaScript, in a release build to machine code. The project is independent (not affiliated with Anomaly, Expo, Coralogix or Meta) and an early alpha.

## Use cases
- Building a phone app in Blood: `npx blood-native new my-app`, then `npx expo start` — scan with Expo Go or run in a simulator; iOS builds need a Mac
- Native views: text, images, scroll views, long lists, fields, switches, pull-to-refresh and spinners — a step sends only what changed
- Native navigation: stacks, headers, modals and sheets with the system's own back gesture, tabs with the phone's own tab bar
- Motion and physics: springs in Blood run frame by frame and follow "Reduce motion," with a live finger drag; see the Tour examples
- Calling Expo modules by name: `v.call("power", "ExpoBattery", ...)`-style calls, and `v.native` to draw another library's native view for maps, video and web pages
- Phone-free tests: `native.Test` to tap, type, answer a request, let time pass and read the screen; a browser preview via `npm run web`

## Pros
- Measured speed claims: on the same native renderer, selecting among 10,000 rows takes 2.1 ms and typing a letter among 50,000 names 7.2 ms — the difference is the code itself (machine code in release vs a JavaScript engine in React Native)
- Real native views: screens are the phone's own controls; Flexbox layout, gradients, shadows and dark mode are values, and a misspelled style is a compile error
- No React: no hooks, JSX or JavaScript to write — a `State`/`Msg`/`draw`/`on` loop keeps screen and logic in one file, and new apps ship an `AGENTS.md` for coding agents
- Fast hot reload: 0.9 to 1.5 seconds from save to screen on an Android emulator, and a compile error shows file, line and message on the phone
- Clean lifecycle: requests and timers live as long as they are drawn — a row that scrolls away stops its request — and springs honor Reduce Motion
- Community and tempo: 30 contributors and v0.2.2 on 27 December — markedly more multi-contributor and active than most young repos

## Cons
- Early alpha that can break fast: started 24 December 2026 and Blood itself is pre-alpha; names can change with no API guarantee — the README says plainly not to build anything that has to be safe on it yet
- Never tried on a real phone: everything was tested on one Mac in simulators/emulators (iOS 27.2 simulator, Android 16 emulator); startup time and memory on a real device are unmeasured
- Platform requirements: iOS builds need a Mac (Windows gets browser/Android only), compiled Android code needs a 64-bit ARM phone with others falling back to the slower JavaScript copy; iOS 17+, Android 9+
- Development is slower: while developing, code runs as JavaScript and updates take two to three-and-a-half times as long as React Native with `memo` — the speed win is in release builds
- Known gaps: dragging does not work inside a scroll view, and over-the-air updates were tried by swapping the bundle by hand rather than EAS Update; 19 open issues stand
- A sensitive dependency chain: Blood 0.0.23, Expo SDK 58, and a clang that can write WebAssembly (llvm/lld or the Android NDK) are required; Blood Native is independent and implies no Anomaly/Expo support

## Repo health
- **Data as of 2026-12-27:** Stars: **397** · Forks: **45** · Open issues: **19** · Last commit: [2026-12-27](https://github.com/erkamyaman/blood-native/commit/f4c54dd0e4dcb33de18c9f94d2c23915e788f392) · Latest release: [v0.2.2](https://github.com/erkamyaman/blood-native/releases/tag/v0.2.2) (2026-12-27) · Last push: 2026-12-27 · Archived: no · [GitHub](https://github.com/erkamyaman/blood-native)
- Assessment (2026-12-27): **active** — created 24 December with v0.2.2 and a same-day commit on 27 December; 30 contributors support the tempo, but alpha/pre-alpha dependencies remain.

## Best practices
- **Scenario:** Setting up the environment → **How to use:** Run `npx blood-native doctor` to see what is missing, then `npx blood-native new my-app` — a different Blood version downloads 0.0.23 on first build, so pin the version from the guide
- **Scenario:** A first app → **How to use:** Start from the 34-line `counter` or the 160-line `news` example; copy the `State { taps }`, `Msg { Tap }`, `draw` and `on` pattern — no React knowledge needed
- **Scenario:** Tests without a phone → **How to use:** Write tap/type/request-answer steps with `native.Test.open<State, Msg>(...)` and read the screen with `assert t.text(...)`
- **Scenario:** Checking the speed numbers → **How to use:** Reproduce them in a release build with `examples/bench`; expect the development JavaScript path to be slower by design
- **Scenario:** Release builds → **How to use:** On a Mac run `npx expo run:ios`, on Android `npx expo run:android`; do not ship before trying a real phone

## Alternatives
- **React Native (Expo)** — if you want the mature ecosystem, thousands of libraries and real-device support; the trade-off is a JS engine and React render path setting the speed ceiling
- **Flutter** — if you want one codebase for iOS/Android/web with a mature tool chain; it draws with its own engine, so the native-view feel is less direct than Blood Native's
- **SwiftUI / Jetpack Compose** — if writing each platform natively is acceptable; you maintain two codebases
- **ng-native (Coralogix)** — if you want Angular drawing native views through Fabric in TypeScript; no Blood to learn, but also none of Blood's speed

## Verdict summary
- ✅ **Use:** If you want to learn Blood and try a React-free phone app with real native views and a slim release build via Expo — starting in a simulator and accepting alpha risk.
- ❌ **Skip:** If you need a production-safe, real-device-proven framework with OTA updates; cannot build iOS (no Mac); or cannot live with the Blood/Expo SDK version pin.
