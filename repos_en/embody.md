# embody — TestMu tools for giving agents cloud machines and real phones

**Repo:** https://github.com/LambdaTest/embody · **Language:** TypeScript · **License:** Apache-2.0

## What does it do?
Embody rents an AI agent a phone, computer or Chrome in the cloud. The agent sees the screen, taps, types and installs apps; the device is wiped at the end. The repo contains the MCP connection, skills and SDK. The actual device service runs in the TestMu AI cloud.

## Use cases
- Test a mobile app on a real phone.
- Check a website in cloud Chrome.
- See differences between iOS Simulator and iPhone.
- Run a GitHub job on a separate machine.

## Pros
- **Many devices:** iPhone, Android, macOS, Linux and Chrome are in one service.
- **Connects to many agents:** settings exist for Claude Code, Codex, Cursor, VS Code and Gemini CLI.
- **You can watch it:** live screens, device logs and recordings help find faults.
- **Start without an account:** with approval, a trial gives 60 minutes and 100 credits.

## Cons
- **Free phones are changing:** the README lists real phones, but open [PR #54](https://github.com/LambdaTest/embody/pull/54) says free plans no longer include them; check `lease_get` for the current list.
- **Your app goes to the cloud:** private builds, accounts and test data are processed by an outside service.
- **Live view may not open:** WebRTC gets stuck on some networks ([#42](https://github.com/LambdaTest/embody/issues/42)).
- **Credits are shared:** Chrome and devices use one balance, and running work may stop when it ends.
- **Records can disappear:** the machine is wiped on release, so download files first.

## Repo health
- **Data as of 2026-12-30:** Stars: **133** · Forks: **6** · Open issues/PRs: **7** · Last commit: [2026-12-30](https://github.com/LambdaTest/embody/commit/65aef0954b63f1ace0547203ecf220c109aab163) · Latest release: [cli-v0.1.6](https://github.com/LambdaTest/embody/releases/tag/cli-v0.1.6) (2026-12-23) · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/LambdaTest/embody)
- Assessment (2026-12-30): **active** — cli-v0.1.6 is available, last changed on December 30, 2026. The documentation and items were reviewed; no device was leased.

## Best practices
- **Scenario:** First trial → **How to use:** Learn your allowance with `lease_get` and take one screenshot on a free Android emulator.
- **Scenario:** Real phone → **How to use:** Find the fault on an emulator first and lease a phone only for hardware differences.
- **Scenario:** End of work → **How to use:** Download logs and recordings, then confirm that `lease_release` was called.

## Alternatives
- **Maestro** — If you want written mobile tests on your phone or emulator.
- **Appium** — If you will build broad automation around your own devices.
- **BrowserStack** — If you want a common cloud device service not centered on agents.

## Verdict summary
- ✅ **Use:** If your agent must test devices you do not own and cloud use is acceptable.
- ❌ **Skip:** If builds cannot leave your company or you count on free real phones.
