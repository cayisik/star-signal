# canvi — Shared documents for agents and people on Tailscale

**Repo:** https://github.com/sybil-solutions/canvi · **Language:** JavaScript · **License:** None — the repo has no license file

## What does it do?
Canvi shares agent-made reports, slides, sheets, documents and designs across a Tailscale network. An agent publishes with `canvi publish`; people comment or edit. A comment can return to the agent session that made the page. It uses Tailscale identity instead of accounts and keeps old versions.

A link appears when an agent publishes a page, but it is not open to everyone. Choose a viewer, commenter, interactor or editor. A member marks a point and leaves a note. "Send to agent" makes it the next message in the session that created the page, keeping report and conversation together.

The server is one Go program with one data folder. There is no username and password table; identity comes from Tailscale. This is easy but important: if devices and groups in your private network are wrong, Canvi's access choice is wrong too.

## Use cases
- Correct an agent's report as a team.
- Leave exact comments on slides and tables.
- Use a shared whiteboard on a private network.
- Reopen an old report version.
- Let a product team discuss three design directions on one canvas.
- Let a person repair the last sentence after an agent publishes a report.
- Review a small spreadsheet and formulas together.

## Pros
- **Comments return to the agent:** no moving screenshots and messages.
- **Private by default:** published content is not open until shared.
- **Several types:** HTML, documents, sheets, slides, designs and whiteboards.
- **Backup and versions:** verified archives can go to another machine and history can return.
- **People can start by hand:** create an empty document, sheet, slides, design or whiteboard without an agent.
- **Several exports exist:** take PNG, PDF and original HTML, so leaving the system does not leave content tied to a running server.
- **Restore is careful:** backups open in a new folder rather than replacing live data.
- **Phones were considered:** zoom a whiteboard with two fingers and review without a computer.

## Cons
- **There is no license file:** visible code does not grant reuse or distribution rights.
- **Tailscale and MagicDNS are required;** it is not a natural route for outside customers.
- **The server expects Linux and systemd.**
- **Published HTML is untrusted code:** it is sandboxed but some CDNs are allowed, so do not embed secrets.
- **History may replay after disconnection:** a reconnect bug is open ([#10](https://github.com/sybil-solutions/canvi/issues/10)).
- **Always using "latest" hinders tracking:** today's package may differ from yesterday's. Teams wanting a version must record a commit.
- **Everything depends on Tailscale:** account, MagicDNS or certificate trouble may block a healthy app.
- **An agent is not always present:** if its session ended or lives on another machine, users must see "sent" and "handled" separately.
- **Scope moves quickly:** 3D, data and programmable pages are open work, so today's simple setup may change.

## Repo health
- **Data as of 2026-12-30:** Stars: **272** · Forks: **25** · Open issues/PRs: **16** · Last commit: [2026-12-29](https://github.com/sybil-solutions/canvi/commit/69c23f2a60b9320861bee909de64b6a666a9458d) · Latest release: [latest](https://github.com/sybil-solutions/canvi/releases/tag/latest) (2026-12-29) · Last push: 2026-12-29 · Archived: no · [GitHub](https://github.com/sybil-solutions/canvi)
- Assessment (2026-12-30): **active** — opened on December 4, 2026 and distributed under a "latest" tag; performance and data PRs are waiting. The documentation was reviewed; no server was installed.

## Best practices
- **Scenario:** Team report → **How to use:** Give one person comment access and confirm messages return to the correct agent session.
- **Scenario:** Security → **How to use:** Narrow Tailscale groups and test a departed member and old sharing.
- **Scenario:** Backup → **How to use:** Restore `canvi backup` to a new folder; do not trust file creation alone.
- **Scenario:** Trial setup → **How to use:** Read the script and service in an empty Linux container. Make one page, comment and backup before using the real network.
- **Scenario:** Role plan → **How to use:** Give a new person comment access first. Open editing on one page rather than sharing with the whole tailnet by habit.
- **Scenario:** Preparing pages → **How to use:** Bundle images, data and scripts. HTML calling an internal API may not work inside isolation.
- **Scenario:** Comment wording → **How to use:** Do not write only "fix". Add wanted result, source and approver so an agent need not guess old chat.
- **Scenario:** Disconnect test → **How to use:** Cut the network while sending and reconnect. Hold critical automation and follow #10 if one message runs twice.
- **Scenario:** Clear license → **How to use:** Ask about permission even for internal use. Require a written license before giving it to a customer as a product.

## Alternatives
- **HedgeDoc** — If shared Markdown is enough.
- **Excalidraw** — If you want quick shared drawings.
- **html-canvas** — If you only leave local comments on HTML drafts.
- **AFFiNE** — If you want documents and whiteboards with user accounts on your server.
- **CryptPad** — If end-to-end encrypted shared documents matter most.

## Verdict summary
- ✅ **Use:** If a team uses Tailscale, wants to correct agent output privately and can clarify license terms.
- ❌ **Skip:** If you need an openly licensed component, public customer links or a Windows server.
