# native-kit — Deterministic Rust rendering engine for macOS that opens, clicks, inspects and screenshots web pages and turns HTML animations into MP4 (now named Dormer)

**Repo:** https://github.com/danielwh2/dormer · **Language:** Rust · **License:** MIT

## What does it do?
Dormer (listed as native-kit; the repository was renamed and old links redirect to the new name) is a deterministic rendering engine (same input, same output) written in Rust, so Mac apps, scripts and AI agents can open web pages, click buttons, inspect layouts and take screenshots. It has two paths: WebKit (Apple's browser engine) by default for live sites and sign-in flows, and an experimental Scene engine for trusted local HTML whose clock you control by hand. It can also turn a local HTML animation into an MP4 video, optionally with audio.

## Use cases
- Checking built pages: `dormer check` walks every width from 320 to 1440 px, tries controls in fresh documents, and reports which element broke and how to reproduce it
- Comparing versions: `dormer compare ./before ./after` catches layout differences between two built versions
- Debugging interactions: `dormer debug` rewinds a timeline, replays saved findings, and forks a copy to try a change (time-travel — going back and branching)
- Rendering animation to video: `dormer render index.html demo.mp4 --audio voice.wav`
- Agent work: calling `preview_check` over MCP (Model Context Protocol — how agents connect to tools) and reading `--json` output
- Embedding in a Mac app: opening a view from Swift, using the C or Rust library, or keeping a Node/TypeScript session open

## Pros
- Two engines in one tool: WebKit is the default for live sites and sign-in flows, while Scene lets you pause the clock and step a timer forward; the same page can be shown going from "Waiting" to "Ready" by hand
- Audit-oriented commands: check, compare and debug report what broke and how to reproduce it, and `--save proof` lets you replay the evidence after a fix
- Background clicking: the WebKit path clicks and scrolls without moving your cursor, on a logged-in Mac desktop
- Agent-friendly surface: an MCP server (`dormer mcp`), `--json` output, Node and Python bridges, and a long tool list, so scripts and agents call the same engine
- MIT license, 464 stars and 4 contributors — comparatively mature for this list, with the last commit today (December 27)
- It takes measurement seriously: BENCHMARKS.md shows separately where Dormer, Chromium and FFmpeg each do best

## Cons
- Early alpha: the README plainly says APIs may change, so a script written today can break in tomorrow's release
- Narrow platform: the full SDK needs an Apple silicon Mac with macOS 14+, and the WebKit path needs a logged-in desktop; Linux is an experimental WebKitGTK backend with 24 tools, and check, debug, render, Scene and Swift embedding are macOS-only
- Heavy dependency list: Blood 0.0.19, Command Line Tools, Rust and Cargo, plus Swift 5.9+, Python 3.9+, Node.js 24 and FFmpeg for full verification; on Linux, bubblewrap and a Wayland/X11 display are required
- No releases: created December 23, 2026, with no GitHub release as of December 27 — installing means building from source with `make`
- Scene covers only a subset of browser APIs and CSS for trusted local HTML; live sites, complex APIs and uncertain CSS may not run there
- The rename confuses: the old native-kit link redirects to Dormer, but scripts using the old name need updating, and with 0 open issues there is no track record of where questions land

## Repo health
- **Data as of 2026-12-27:** Stars: **464** · Forks: **23** · Open issues: **0** · Last commit: [2026-12-27](https://github.com/danielwh2/dormer/commit/80eaf578e307ba855b63df783806b451e48680c3) · Latest release: none · Last push: 2026-12-27 · Archived: no · [GitHub](https://github.com/danielwh2/dormer)
- Assessment (2026-12-27): **active** — created December 23 with the last commit and push on December 27; but early-alpha status and zero releases yet mark the maturity ceiling.

## Best practices
- **Scenario:** Seeing whether a new site breaks at any width → **How to use:** Run `dormer check ./dist` in the built folder (it scans 320-1440 px); if something breaks, save proof with `--save proof` before fixing
- **Scenario:** Proving a fix actually worked → **How to use:** Replay the same page with `dormer debug ./dist --replay proof/report.json`; step back with `timeline` and `back`, and fork a copy to try the change on a branch
- **Scenario:** Seeing what an animation shows at a given moment → **How to use:** Pause the clock in Scene and advance it with `clock_step` (for example 50 ms); prove the title or timer changes at the right instant
- **Scenario:** Delegating page work to agents → **How to use:** Connect the MCP server with `build/dormer mcp` and have the agent call `preview_check`; read the JSON output in a script instead of eyeballing screenshots
- **Scenario:** Seeing the difference between two versions → **How to use:** Run `dormer compare ./before ./after --save differences` and keep the changed layouts as visual proof instead of comparing by eye

## Alternatives
- **Playwright** — if you want the mature, cross-platform browser-testing standard; its setup is heavy but its release discipline and community are ahead of Dormer's, and it has no manual clock
- **Puppeteer / headless Chromium** — if opening pages and screenshots in the Node ecosystem is enough; it downloads Chromium along the way and has neither Dormer's WebKit/Scene split nor its check command
- **Tauri / WKWebView** — if embedding a WebKit view in a Mac app is the real job; they lack Dormer's audit and video commands, but if you only need a view opened you take on no extra baggage
- **FFmpeg + Chromium screen recording** — if turning HTML into MP4 is the only goal; you lose Dormer's audio rendering and time control, but you get a chain everyone knows

## Verdict summary
- ✅ **Use:** If you are on an Apple silicon Mac and want to audit a built site at every width automatically, replay breakages with their proof, and let agents drive the same engine over MCP — accepting early-alpha risk.
- ❌ **Skip:** If you expect a packaged release and a stable API; if Windows or full Linux support is mandatory; if you would open untrusted live pages in Scene; or if you do not want to wrestle build dependencies.
