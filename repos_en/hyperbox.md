# hyperbox — local-first hyper-fast email client in Rust and Qt Quick that draws mail on the GPU with no browser inside

**Repo:** https://github.com/daedlock/hyperbox · **Language:** Rust · **License:** GPL-3.0

## What does it do?
Hyperbox is a free, open-source email client for Linux, macOS and Windows, written in Rust: every account in one calm window, with a calendar and booking links beside your mail. HTML mail is laid out with litehtml and drawn on the GPU itself rather than in a browser engine (Chromium/WebKit/Gecko), claiming 17 ms from a click to an open mail, and it works offline — your mail stays on your computer. Every action changes your computer first and the server after, and Z undoes it.

## Use cases
- One inbox for every account: Gmail, Outlook, Fastmail, iCloud, Proton and any IMAP or JMAP server, each with its own color in a Unified Inbox
- Local full-text search: search over all your mail on your computer as you type; read, write and search offline, even on a train
- Calendar and booking links: Google, Microsoft 365 and CalDAV calendars in one week view, plus one link where people book your free time
- Keyboard-driven flow: Ctrl+K command palette and ? shows every shortcut; J/K navigation, E archive, C compose — every action has a key
- Controlled agent access: a built-in MCP server for Claude Code, Codex and Cursor with per-account access and Undo
- At home on your desktop: your desktop's accent color, light and dark mode, 10 themes and three layouts, native on Wayland, tray icon on Linux and Windows, menu-bar item on macOS

## Pros
- Browserless native speed: HTML mail drawn on the GPU, 17 ms from click to open mail; a Superhuman-style every-action-has-a-key flow with a command palette, free under GPL
- Local-first and undoable: every action changes your computer first and the server after, with one-key Z undo — your mail stays on your computer
- Privacy by design: no scripts in mail, remote images blocked until you allow them, tokens in the system keyring; even the anonymous usage data never sends addresses, subjects or mail text, and `DO_NOT_TRACK=1` turns it off entirely
- Platform and theme breadth: a native app on Linux, macOS and Windows; light/dark following your desktop accent color, 10 themes, native Wayland
- Wide provider support: type your address and servers are found, custom domains read from DNS records, and JMAP when offered replaces IMAP/SMTP with one connection for read, send and push — no polling
- Self-updating with documentation discipline: per-step install paths for every OS, architecture decision records (ADRs), and a comparison table kept current

## Cons
- Very young and single-handed: created November 29, 2026 and already at v0.1.84; the author says he builds it alone with Claude Code agents — despite 19 contributors the tempo rests on one person, with 147 open issues piling up
- Gmail sign-in awaits audit: Google's CASA security audit is in progress; until it passes, Gmail and Google Workspace accounts connect with an app password to stay under the 100-person limit, and Google sign-in is on hold
- Unsigned-distribution friction: on macOS it is signed but not notarized ("Open Anyway" is required), and on Windows there is no known-publisher code-signing certificate yet ("More info" → "Run anyway") — first launch grates on both sides
- Partial platform maturity: Linux aarch64 and Windows ARM64 are "beta, not yet tested on a real device"; pre-1903 Windows 10, old glibc and off-path installs can stumble
- GPL-3.0 copyleft: anyone distributing a modified version must open the source, which blocks embedding it in a closed product
- Usage-data default is a live debate: anonymous usage data (version, OS, feature counts, crash types) is sent by default; finding the off switch takes a trip to settings — the DO_NOT_TRACK path is documented, but the default is on

## Repo health
- **Data as of 2026-12-27:** Stars: **2462** · Forks: **121** · Open issues: **147** · Last commit: [2026-12-27](https://github.com/daedlock/hyperbox/commit/bc1cdcfae06dee475197ee38f46a7f4b2ab4809a) · Latest release: [v0.1.84](https://github.com/daedlock/hyperbox/releases/tag/v0.1.84) (2026-12-27) · Last push: 2026-12-27 · Archived: no · [GitHub](https://github.com/daedlock/hyperbox)
- Assessment (2026-12-27): **active but very young** — v0.1.84 and 19 contributors in one month; the single-developer tempo and 147 open issues are the two signals to watch for maturity.

## Best practices
- **Scenario:** First install and account setup → **How to use:** Type your address and let Hyperbox find the servers; for Gmail use an app password until the CASA audit finishes, and the Bridge password for Proton; get past the one-time OS warning on first launch (macOS: Settings › Privacy & Security › Open Anyway)
- **Scenario:** Learning the keyboard flow → **How to use:** Press ? to see every shortcut and start from the Ctrl+K command palette; pick a Superhuman, Gmail or Thunderbird preset, add your own keys over time, and learn Z undo
- **Scenario:** Privacy settings → **How to use:** Turn off Settings › General › Send anonymous usage data on day one, or launch with `DO_NOT_TRACK=1`; allow remote images only from senders you trust, and keep tokens in the system keyring
- **Scenario:** Scoping agent access → **How to use:** Open the MCP server only for the accounts an agent actually needs and scope access per account; keep the undo path ready for agent actions
- **Scenario:** The undo reflex → **How to use:** Press Z immediately to bring back a thread you archived by mistake; in the "local first, server after" model most mistakes are fixed before they ever reach the server

## Alternatives
- **Thunderbird** — if you want a mature, multi-platform client with a wide add-on ecosystem; it is Gecko-based, without Hyperbox's browserless speed or built-in booking links
- **Mailspring** — if you want the familiar Electron experience across three platforms; it runs inside Chromium and its offline local-first model is not Hyperbox's
- **Flectar Mail** — if you want another browserless native option; Blitz/Slint-based, without Hyperbox's calendar-plus-booking wholeness
- **Superhuman** — if paid speed and shortcut polish are mandatory; it is closed, expensive and server-backed — Hyperbox is free, GPL and your mail stays on your device

## Verdict summary
- ✅ **Use:** If you want browserless speed, local-first mail and a one-key flow across Linux/macOS/Windows with several accounts in one window, a calendar and booking links — and you will invest in learning the shortcuts.
- ❌ **Skip:** If you cannot accept unsigned/not-unnotarized distribution warnings; if Gmail needs Google sign-in before the CASA audit finishes; if you expect real-device ARM64 testing; or if you would put this single-developer v0.1.x into a critical mail flow.
