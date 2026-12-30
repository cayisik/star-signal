# embody — TestMu tools for giving agents cloud machines and real phones

**Repo:** https://github.com/LambdaTest/embody · **Language:** TypeScript · **License:** Apache-2.0

## What does it do?
Embody rents an AI agent a phone, computer or Chrome in the cloud. The agent sees the screen, taps, types and installs apps; the device is wiped at the end. The repo contains the MCP connection, skills and SDK. The actual device service runs in the TestMu AI cloud.

There are two paths. MCP controls phones, Linux and Mac machines. For websites alone, `embody-browser` connects Playwright or Puppeteer directly to cloud Chrome. Both share credits and a limit on work at one time, so a phone may wait while browser tests are open.

A lease reserves one device for your work. An agent should release it afterward or time and credits may continue. A good request names more than the screen to test; it also says to close the device if the check fails.

People with an account sign in through OAuth in a browser. CI without one uses a username and access key. A trial without an account still needs your permission, and its terms may not continue afterward. See price and limits for work at one time before building a lasting setup.

## Use cases
- Test a mobile app on a real phone.
- Check a website in cloud Chrome.
- See differences between iOS Simulator and iPhone.
- Run a GitHub job on a separate machine.
- Repeat a customer's fault on the same phone model.
- Run a GitHub Actions job on a cloud machine.
- Watch an agent's mobile test live.

## Pros
- **Many devices:** iPhone, Android, macOS, Linux and Chrome are in one service.
- **Connects to many agents:** settings exist for Claude Code, Codex, Cursor, VS Code and Gemini CLI.
- **You can watch it:** live screens, device logs and recordings help find faults.
- **Start without an account:** with approval, a trial gives 60 minutes and 100 credits.
- **Setup can be limited:** `npx @testmuai/embody` adds a connection and skills, while `--no-mcp` keeps only skills.
- **Your code can call it:** a TypeScript SDK opens and closes devices in a test program without a chat agent.
- **Websites have a shorter path:** cloud Chrome can check a page without leasing a full phone.
- **Local code is open:** inspect the skill, SDK and installer under Apache-2.0, although the cloud service itself does not run from this repo.

## Cons
- **Free phones are changing:** the README lists real phones, but open [PR #54](https://github.com/LambdaTest/embody/pull/54) says free plans no longer include them; check `lease_get` for the current list.
- **Your app goes to the cloud:** private builds, accounts and test data are processed by an outside service.
- **Live view may not open:** WebRTC gets stuck on some networks ([#42](https://github.com/LambdaTest/embody/issues/42)).
- **Credits are shared:** Chrome and devices use one balance, and running work may stop when it ends.
- **Records can disappear:** the machine is wiped on release, so download files first.
- **You depend on a service:** changes to a TestMu account, price or device list require work to move tests.
- **An agent may vary:** reading a screen and choosing steps is less repeatable than a fixed written test.
- **CI keys need care:** put username and access key in GitHub secrets, not a repo file.

## Repo health
- **Data as of 2026-12-30:** Stars: **133** · Forks: **6** · Open issues/PRs: **7** · Last commit: [2026-12-30](https://github.com/LambdaTest/embody/commit/65aef0954b63f1ace0547203ecf220c109aab163) · Latest release: [cli-v0.1.6](https://github.com/LambdaTest/embody/releases/tag/cli-v0.1.6) (2026-12-23) · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/LambdaTest/embody)
- Assessment (2026-12-30): **active** — cli-v0.1.6 is available, last changed on December 30, 2026. The documentation and items were reviewed; no device was leased.

## Best practices
- **Scenario:** First trial → **How to use:** Learn your allowance with `lease_get` and take one screenshot on a free Android emulator.
- **Scenario:** Real phone → **How to use:** Find the fault on an emulator first and lease a phone only for hardware differences.
- **Scenario:** End of work → **How to use:** Download logs and recordings, then confirm that `lease_release` was called.
- **Scenario:** Task text → **How to use:** Give app version, first screen, expected result and time limit. "Test my app" may waste credits.
- **Scenario:** Separate accounts → **How to use:** Use a test account rather than a customer. Say where an agent stops for SMS or two-step sign-in.
- **Scenario:** Evidence → **How to use:** Keep screenshot, device model, system version and log line together. "It worked" is not enough.
- **Scenario:** Repeating → **How to use:** Try a found fault twice more. Turn a lasting one into a fixed test with Appium or your own tool.
- **Scenario:** Spending → **How to use:** Note lease time and remaining credits during the first week. The dashboard can reveal a disconnected session holding a device.
- **Scenario:** Private app → **How to use:** Check company permission and provider deletion terms before uploading an unreleased build.
- **Scenario:** Device choice → **How to use:** Begin with an emulator for text or button faults. Move to a phone for camera, notices, fingerprint and real speed, and label where each result came from.
- **Scenario:** Recording privacy → **How to use:** Check video for email, notices and customer names before adding it to a public bug report.

## Alternatives
- **Maestro** — If you want written mobile tests on your phone or emulator.
- **Appium** — If you will build broad automation around your own devices.
- **BrowserStack** — If you want a common cloud device service not centered on agents.
- **Firebase Test Lab** — If you want Android and iOS test packages on devices hosted by Google.
- **AWS Device Farm** — If device tests should join an existing AWS setup.

## Verdict summary
- ✅ **Use:** If your agent must test devices you do not own and cloud use is acceptable.
- ❌ **Skip:** If builds cannot leave your company or you count on free real phones.
