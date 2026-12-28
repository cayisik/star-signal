# ui-harness — MCP control of Chrome and native Mac apps

**Repo:** https://github.com/browser-use/ui-harness · **Language:** Go · **License:** MIT

## What does it do?
The Go server connects to Chrome tabs. A separate macOS helper exposes desktop apps to the agent through the accessibility tree and screenshots.

## Use cases
- Transfer sample text from a test page to Notes.
- Verify a window launched from the browser.
- Inspect accessibility labels on a form.

## Pros
- One MCP client can control both environments.
- Can reuse an existing Chrome session.
- Screenshots provide visual context for controls.

## Cons
- Desktop support is specific to macOS.
- The helper requires a separate build.
- Accessibility and Screen Recording permissions may expose sensitive content.
- Chrome requires remote debugging permission.

## Repo health
- **Data as of 2026-12-28:** Stars: **124** · Forks: **6** · Open issues/PRs: **5** · Last commit: [2026-12-16](https://github.com/browser-use/ui-harness/commit/fcb0b1820c876b264834bea36d5fb8b81c240ece) · Latest release: [v0.1.1](https://github.com/browser-use/ui-harness/releases/tag/v0.1.1) (2026-12-16) · Last push: 2026-12-22 · Archived: no · [GitHub](https://github.com/browser-use/ui-harness)
- Assessment (2026-12-28): Active, early release. Assess permission scope in a pilot.

## Best practices
- **Scenario:** Trial → **How to use:** Use a separate Mac account with sample data.
- **Scenario:** Form testing → **How to use:** Pause before submission and verify fields manually.
- **Scenario:** Privacy → **How to use:** Close unrelated windows before screen capture.

## Alternatives
- **Playwright** — for reproducible web tests.
- **Shortcuts** — for fixed Mac workflows.

## Verdict summary
- ✅ **Use:** If you need to cross between Chrome and desktop apps on a controlled Mac.
- ❌ **Skip:** If broad desktop permissions are unacceptable.
