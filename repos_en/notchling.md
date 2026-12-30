# notchling — Mac desktop assistant that tracks coding sessions above your workspace

**Repo:** https://github.com/Souravdey777/notchling · **Language:** TypeScript · **License:** MIT

## What does it do?
Notchling is a small assistant named Bob who lives in the notch at the top of a Mac screen. He watches coding sessions such as Claude Code, Codex and Cursor and tells you when one needs an answer. You can talk to him, dictate where the cursor is or have him do simple Mac jobs. He uses Claude, Gemini or a local model.

## Use cases
- Notice that an agent is waiting for you.
- Dictate an email draft.
- See alerts for open PRs and failed tests.
- Watch music, a focus timer and meetings from the notch.

## Pros
- **State at a glance:** finished work stays on a card until seen.
- **Simple jobs need no model:** locking, dark mode and music use no API.
- **Speech becomes text locally;** cleanup can also use a local model.
- **It asks before risky work;** the license is MIT.

## Cons
- **Approval gaps are reported:** an old "Allow" may affect a later action and some open actions are not asked about ([#45](https://github.com/Souravdey777/notchling/issues/45)).
- **Only macOS is ready on main;** Windows and Linux work is in PRs.
- **Agents do not give equal detail:** Claude Code uses hooks, others are found by scanning processes.
- **Not notarized by Apple:** expect a warning at first launch. It needs broad screen and accessibility permissions.
- **Text and screen context may reach a cloud provider;** an API key is needed instead of a Claude subscription.

## Repo health
- **Data as of 2026-12-30:** Stars: **350** · Forks: **49** · Open issues/PRs: **14** · Last commit: [2026-12-28](https://github.com/Souravdey777/notchling/commit/a06e9d722bd05a4d155b530b2b438a853e1d133b) · Latest release: [v0.0.5](https://github.com/Souravdey777/notchling/releases/tag/v0.0.5) (2026-12-23) · Last push: 2026-12-28 · Archived: no · [GitHub](https://github.com/Souravdey777/notchling)
- Assessment (2026-12-30): **active** — opened on December 16, 2026, with 0.0.5 released and last changed December 28. The documentation and items were reviewed; it was not installed.

## Best practices
- **Scenario:** Watching only → **How to use:** Enable agent cards first and do not grant "hands" permissions.
- **Scenario:** Dictation → **How to use:** Try your language with local speech and Ollama in an empty document before email.
- **Scenario:** Computer control → **How to use:** Until #45 closes, avoid deletion, sending or payment, and check the approval button twice.

## Alternatives
- **herdr** — If you want to manage agents in terminal panes.
- **benson** — If controlling a computer by voice is the main goal.
- **macOS Dictation** — If you will only turn speech into text.

## Verdict summary
- ✅ **Use:** If you want to keep several coding agents visible on a Mac and try simple voice help.
- ❌ **Skip:** If you need reliable critical approvals, another operating system or a company-signed app.
