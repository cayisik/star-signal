# dsh-lark-link — Bidirectional bridge bringing the DSH agent to Feishu/Lark with message-loss recovery

**Repo:** https://github.com/amlyczz/dsh-lark-link · **Language:** TypeScript · **License:** MIT

## What does it do?
A bridge for interacting with DSH sessions via a Feishu/Lark bot. Running `/lark setup` lets you scan a QR code to automatically provision a Feishu app, forwards incoming messages to the DSH agent, and returns responses as cards. Messages are persisted to disk via an Outbox and inbound WAL and retried if the process dies. Model, mode, permission, and goal settings are managed from cards; image/file exchange and a `/doctor` diagnostic bundle are included.

**Setup.** See [package.json](https://github.com/amlyczz/dsh-lark-link/blob/855418ace55073d5ffbd154e1659aa5c44b9c26f/package.json) for the declared environment. Version constraint — `node >=24.0.0`. The dependency list includes `@larksuiteoapi/node-sdk`, `axios`, `fflate`, `qrcode` and `qrcode-terminal`. Package scripts include `dev:link`, `build`, `check` and `test`. Inspect what these names invoke before testing a local change.

**Repository layout.** Of 101 files in the [inspected Git tree](https://github.com/amlyczz/dsh-lark-link/tree/855418ace55073d5ffbd154e1659aa5c44b9c26f), 12 sit at the root. Leading directories by file count include `src/` (42), `test/` (36) and `assets/` (4). The most frequent extensions under `src/` account for 42 `.ts` files. 36 source files match test naming patterns, including [test/integration/smoke.test.ts](https://github.com/amlyczz/dsh-lark-link/blob/855418ace55073d5ffbd154e1659aa5c44b9c26f/test/integration/smoke.test.ts) and [test/integration/replay.test.ts](https://github.com/amlyczz/dsh-lark-link/blob/855418ace55073d5ffbd154e1659aa5c44b9c26f/test/integration/replay.test.ts). This counts files, not test cases or coverage. There are 2 GitHub Actions definitions. See [.github/workflows/ci.yml](https://github.com/amlyczz/dsh-lark-link/blob/855418ace55073d5ffbd154e1659aa5c44b9c26f/.github/workflows/ci.yml) and [.github/workflows/publish.yml](https://github.com/amlyczz/dsh-lark-link/blob/855418ace55073d5ffbd154e1659aa5c44b9c26f/.github/workflows/publish.yml) for triggers and runner environments.

## Use cases
- Assign tasks to the DSH agent from your phone via Feishu without being tied to a terminal.
- Start long-running tasks with `/goal <goal>` and manage them with `/goal pause` and `/goal resume`.
- Send images for a vision model to read; extract text files into prompts.
- Switch model, agent preset, and permission level from `/model`, `/mode`, and `/permission` cards.
- Share the bot in a team group; enforce mention/keyword boundaries with `groupPolicy`.
- Return to a past session or switch to another workspace with `/resume` and `/workspace`.

## Pros
- **Fast setup:** Provisions a Feishu app via QR in about 30 seconds; no public IP, callback URL, or open port required.
- **Recovery layer:** Persistent Outbox (JSONL, idempotency, retries) and Inbound WAL; after a crash or restart, interrupted requests can be retriggered with `/lark replay`.
- **Thorough testing and CI:** README cites 264 tests and the v0.6.2 release notes report 295 passing tests; GitHub Actions runs type checking, tests, and builds.
- **Fast bug fixes:** 12 releases and critical bugs closed quickly (#15 duplicate replies, #16 session collision, #18 silent non-responses).
- **Rich UI:** CardKit markdown, single-select cards, intent confirmation cards, media input/output, `/status`, and `/doctor`.
- **MIT and community:** 4 contributors, 1.6 MB, published on npm; no heavy framework beyond the Feishu-specific SDK.

## Cons
- **Dangerous defaults:** `permissionMode` is `danger-full-access`, approval policy is `never`, `allowlist` is empty, and `groupPolicy` is `open`. Anyone able to talk to the bot can run shell and file tools without an @mention; locking down these three settings should be step one.
- **Data egress:** All messages and responses pass through Feishu servers. Additionally, `/doctor` zips the full DSH session log, masked config, and ISSUE.md and sends it into the chat; inspect it before sharing.
- **Replay side effects:** Enabled by default; when an interrupted request is re-executed, tools like `git push` or file writes can run twice.
- **Version and install friction:** Requires Node.js >=24; DSH peer dependencies are `*`, so no compatible version range is declared. `--ignore-scripts` is needed due to `protobufjs`'s postinstall script.
- **Single developer:** 91 of 93 commits belong to `amlyczz`. Closed among the 13 issues are serious bugs (#15, #16, #18); 0 open issues alone does not prove maturity.
- **Docs lagging behind:** The test count in the README is stuck at 264; additionally, ~1.6 MB and a large number of modules make debugging harder.

## Repo health
- **Data as of 2026-12-22:** Stars: **47** · Forks: **12** · Open issues/PRs: **0** · Last commit: **2026-12-03** · Latest release: **v0.6.3** (2026-12-03) · Last push: 2026-12-03 · Archived: no
- Assessment (2026-12-22): **active** — last commit and v0.6.3 release came out on 3 December 2026 (2026-12-03); no open issues/PRs.

## Best practices
- **Scenario:** Setup → **How to use:** `dsh plugin --profile web add dsh-lark-link@0.6.2 --ignore-scripts`, `dsh web`, `/lark setup`, `/lark start`. Pin the version; as the README warns, do not rely on the `@latest` mirror tag.
- **Scenario:** Initial hardening → **How to use:** Set `/lark-config permissionMode=workspace-write` and `groupPolicy=mention`; add your own `open_id` to `allowlist`; block unwanted command prefixes with `denyList`.
- **Scenario:** Separate identity → **How to use:** Use a dedicated Feishu app and a separate DSH profile instead of a personal Feishu account; keep the working area tight with `workspaceRoot`.
- **Scenario:** Diagnostics → **How to use:** Open the `/doctor` ZIP before sharing to check the session log for secrets or customer data; lower `attachments.retentionHours`.
- **Scenario:** Reliability → **How to use:** Monitor Outbox/WAL counts with `/status`; disable automatic replay (`replay.auto=false`) and run `/lark replay` manually when needed.

**Worked example.** Interrupt connectivity between numbered messages in a test chat. Count lost and duplicate deliveries separately. Check that replaying a reply does not repeat an external action.

Related source — [CHANGELOG.md](https://github.com/amlyczz/dsh-lark-link/blob/855418ace55073d5ffbd154e1659aa5c44b9c26f/CHANGELOG.md).

## Alternatives
- **DSH Web GUI + Tailscale/Cloudflare Tunnel** — if you want data to stay on your own infrastructure.
- **Feishu custom bot webhook** — if one-way notifications are all you need.
- **Another DSH IM bridge** — if your organization uses Slack or Teams.
- **SSH/tmux** — bot setup is unnecessary if terminal access suffices.

## Verdict summary
- ✅ **Use:** You are on a team using Feishu and want mobile agent access with a dedicated bot and restricted permissions.
- ❌ **Skip:** You deploy with default `full access` + open group + empty allowlist; you are connecting a sensitive workspace; or you do not want session logs exported.
