# embody — TestMu tools for giving agents cloud machines and real phones

**Repo:** https://github.com/LambdaTest/embody · **Language:** TypeScript · **License:** Apache-2.0

## What does it do?
With Embody, an agent leases a device through a hosted MCP server, opens an app and inspects the screen. For web tests, Playwright or Puppeteer can connect directly to cloud Chrome.

## Use cases
- Test Android onboarding.
- Compare iOS Simulator with a real iPhone.
- Reproduce a Linux desktop bug.
- Exercise a checkout form in Chrome with test data.

## Pros
- A live dashboard groups sessions.
- Screen recordings support bug reports.
- Agents can read device logs.
- Environments are wiped after release.

## Cons
- Cloud connectivity is required.
- Browsers and devices draw from the same credits.
- Real phones lack desktop shell tools.
- Export evidence before cleanup.

## Repo health
- **Data as of 2026-12-28:** Stars: **130** · Forks: **6** · Open issues/PRs: **6** · Last commit: [2026-12-23](https://github.com/LambdaTest/embody/commit/fffa5f3365588f8ff9a0b01f4bf6d0338e29e08f) · Latest release: [cli-v0.1.6](https://github.com/LambdaTest/embody/releases/tag/cli-v0.1.6) (2026-12-23) · Last push: 2026-12-28 · Archived: no · [GitHub](https://github.com/LambdaTest/embody)
- Assessment (2026-12-28): Active. Track CLI releases and hosted capabilities separately.

## Best practices
- **Scenario:** Smoke test → **How to use:** Capture the login screen on an emulator.
- **Scenario:** Device comparison → **How to use:** Try the same build on simulator and phone.
- **Scenario:** Cost → **How to use:** Save logs and release the machine promptly.

## Alternatives
- **Appium** — For automated tests on your own devices.
- **Playwright** — For local browser tests.

## Verdict summary
- ✅ **Use:** If an agent needs to observe app behavior across devices.
- ❌ **Skip:** If builds must remain on premises.
