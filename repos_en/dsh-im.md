# dsh-im — Plugin that bridges DSH sessions across 13 chat channels, enabling agent control from your phone

**Repo:** https://github.com/xmanrui/dsh-im · **Language:** JavaScript · **License:** MIT

## What does it do?
Builds a messaging bridge to DSH: connect Feishu, WeChat, DingTalk, WeCom (bot and app), QQ, Slack, Telegram, Discord, WhatsApp, iMessage, Matrix, and email via QR code, App Manifest, or existing bot credentials. Multiple bots run per channel; connection, workspace, model, Agent Preset, and session mapping are isolated per bot. Meanwhile, "AI Office Connector" pulls jobs from an external Office service. A single settings page (`Settings → IM机器人`) manages all channels.

## Use cases
- **Using the agent from your phone:** Open a DSH session from a Telegram/WhatsApp/Feishu DM; control it remotely with `/new`, `/model`, `/reasoning`, `/steer`, `/stop`, and `/compact`.
- **Team channel:** Reply via @mention in Slack, Feishu, Discord, and QQ; auto-create a thread after the first mention in Discord, or open a topic in Feishu.
- **Long-running task tracking:** Send results back to the same chat after a timeout, mirror Web/CLI sessions to DM, and forward scheduled task outputs.
- **In-chat approval:** Respond to tool approvals and `ask_user_question` prompts directly from chat.
- **Group memory:** Retain group messages and attachments for 14 days by default across six channels so you can ask "@bot summarize this topic".
- **AI Office:** Pull external jobs with a 90-second lease and 30-second heartbeat to run in a local session (outbound SSE connection; no public IP, port forwarding, or tunnel required).

## Pros
- **Channel breadth and isolation:** 12 IM channels + email + AI Office in one package; each bot carries its own identity, workspace, model, and Preset, so if one breaks, others are unaffected. Also includes streaming cards, file/image return, and optional voice in Feishu.
- **Official SDKs:** Uses the platforms' own libraries for Feishu, DingTalk, WeCom, and QQ; operates over persistent connections (WebSocket / long-poll).
- **Secret storage and access:** Tokens and secrets are written only to the local Host's credential store; RPC responses never return App Secrets, bot tokens, or Matrix passwords—only QR codes, Manifests, and masked state reach the browser. The management UI can be restricted via `rpcAuthority` to `trusted-host` (default) or `loopback`.
- **Testing and documentation:** Ubuntu and Windows CI, `npm run check`, `verify-*.mjs` scripts running against a real host, a detailed `THIRD_PARTY_NOTICES.md`, and a bilingual README.

## Cons
- **Complex setup.** Each channel requires separate permissions: `im:message.group_at_msg.include_bot:readonly` and `im:resource` in Feishu; file and reaction permissions in Slack with re-installation when scopes change; Message Content Intent + thread permissions in Discord. Behind a proxy, `HTTPS_PROXY` is needed—plus `NODE_USE_ENV_PROXY=1` and Node ≥ 22.21 for Telegram; behind a reverse proxy, `dsh web --trusted-host` with matching Host/Origin is required.
- **Security model means "bot = host".** Every chat opened through the bot is a full DSH session on the machine; anyone with access to the chat also gains access to file and shell tools. Defaults are permissive: QR-created Feishu and QQ bots grant chat and built-in command permissions to **all users**; Telegram's default "Compatible" mode replies to DMs from anyone. PR #532, which closes this, is still open.
- **Narrow and unchecked DSH version compatibility.** There are no `peerDependencies` in `package.json`; compatibility is declared only in the `dsh.compatibility` block as `0.2.0-rc.2` and `0.2.1-rc.2`, and only `web` is listed as a profile. Although the README claims it "tracks the latest DSH", the verified baseline is `0.2.1-rc.2`; `0.2.2-rc.1` is not listed. Moreover, since better-sidebar requires `0.2.2-rc.1+`, running both on the same host means compromising on a version.
- **Unofficial bridges.** WhatsApp runs via Baileys 7.0.0-rc14 as a WhatsApp Web "linked device"; the project's own note states this is unofficial and recommends a separate phone number. Matrix encryption is experimental (no device verification, key backup, or SSSS, and unverified against a real homeserver). The QQ connector `@tencent-connect/qqbot-connector` reports `UNLICENSED` on npm—enterprise legal review may be required.
- **Single maintainer and high pace.** 727 commits by a single author (xmanrui), 80 open issues, and 26 open PRs; 116 releases shipped in three months (v5.10.0).
- **Large footprint.** The repo is ~240 MB; `lib/index.js` alone is a 10 MB bundled file (including Baileys, Lark SDK, and protobufjs). Group history is **on** by default and kept on disk for 14 days; images are saved into the workspace; bidirectional sync mirrors Web messages into DMs.

## Repo health
- **Live (2026-12-03):** Stars: **3,964** · Forks: **429** · Open issues/PRs: **179** · Last push: 2026-12-02 · Latest release: **v5.11.0** (2026-12-02)
- Last commit: **November 3, 2026** · Stars: **3,250** · Open issues: **80** · Latest release: **v5.10.0**
- Assessment: **active** — 116 releases and dual-platform CI, though the pace is very fast and access defaults are questionable.

## Best practices
- **Scenario:** Initial setup → **How to use:** `dsh plugin --profile web add -w @xmanrui/dsh-im` (`--profile desktop` on Desktop); restart `dsh web` and refresh the browser, then open `Settings → IM机器人`.
- **Scenario:** Exposing Telegram/WhatsApp safely → **How to use:** Switch Telegram to **Safe mode** from the bot card and allowlist numeric user IDs; leave WhatsApp on the default **Only me**, using **Selected contacts** if needed.
- **Scenario:** Closing the management UI to the internet → **How to use:** Add `config: { rpcAuthority: loopback }` under `- id: xmanrui-dsh-im` in `~/.dsh/profiles/web/cordis.patch.yml`; if remote access is needed, register the domain with DSH using `dsh web --trusted-host dsh.example.com` (Host and Origin must match behind a reverse proxy).
- **Scenario:** Telegram/Feishu behind a proxy → **How to use:** Before `dsh web`, set `HTTPS_PROXY=http://proxy:8080` (sufficient for Feishu), and for Telegram add `NODE_USE_ENV_PROXY=1` + `NO_PROXY=localhost,127.0.0.1` with Node ≥ 22.21.
- **Scenario:** DSH upgrade → **How to use:** Check `dsh.compatibility.dshReleases` in `package.json` before upgrading; if moving to 0.2.2-rc.1, open a test profile because the declared baseline is 0.2.1-rc.2.

## Alternatives
- **DSH web/CLI + SSH/tmux** — if you only want a remote terminal without bot/token management.
- **dsh-TUI** — if you want a full-screen terminal interface and won't be messaging from a phone.
- **grammY / Bolt / discord.js + DSH API** — write your own bot if you want full control over a single channel.
- **AI Office Connector only** — if your need is solely triggering jobs externally.

## Verdict summary
- ✅ **Use:** You want to use the agent from your phone with a small number of trusted users on your own machine; you want a single multi-channel setup; and your DSH is on the 0.2.1-rc.2 line.
- ❌ **Skip:** You plan to add the bot to a public group or run it on a multi-user server; you have upgraded to DSH 0.2.2-rc.1 (compatibility not declared); or you require license review (UNLICENSED QQ connector, unofficial WhatsApp bridge).
